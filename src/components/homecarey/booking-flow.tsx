"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  Wifi,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getBookingSocket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import type { ServiceRecord } from "@/lib/services-data";

export type BookingStep = "window" | "details" | "confirmed";
export type Slot = {
  id: string;
  label: string;
  status: "available" | "reserved";
  capacity?: number;
  booked?: number;
};
export type Confirmation = {
  reference: string;
  serviceName: string;
  date: string;
  timeSlotLabel: string;
  price: number;
  customerName: string;
  isFirstBooking: boolean;
};

export interface BookingDay {
  iso: string;
  weekday: string;
  dayNum: number;
  isToday: boolean;
}

export interface BookingFormState {
  name: string;
  email: string;
  phone: string;
  address: string;
}

/** Payload broadcast by the booking-sync service after every successful booking. */
interface SlotReservedEvent {
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  timeSlotLabel: string;
  reference: string;
}

/**
 * Module-level dedupe — the section flow and the dialog flow can both be
 * mounted at once; only the first instance to see a reference toasts it.
 * Our OWN booking reference is added here on success so we never show
 * "reserved on another device" for a slot we just booked ourselves.
 */
const seenReservations = new Set<string>();

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* ═══════════════ State machine for the booking journey ═══════════════ */
export function useBookingFlow(
  services: ServiceRecord[],
  intent?: { serviceId?: string; postal?: string }
) {
  const { toast } = useToast();

  const days = useMemo<BookingDay[]>(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return {
        iso: toISODate(d),
        weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: d.getDate(),
        isToday: i === 0,
      };
    });
  }, []);

  const [serviceId, setServiceId] = useState(
    intent?.serviceId && services.some((s) => s.id === intent.serviceId)
      ? intent.serviceId
      : services[0]?.id ?? ""
  );
  const [postal, setPostal] = useState(intent?.postal ?? "");
  const [dayIndex, setDayIndex] = useState(0);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [slotId, setSlotId] = useState<string | null>(null);
  const [step, setStep] = useState<BookingStep>("window");
  const [form, setForm] = useState<BookingFormState>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof BookingFormState | "postal", string>>
  >({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  /* ── Live-sync state (socket.io) ── */
  const [clients, setClients] = useState(1);
  const [connected, setConnected] = useState(false);
  const [flashSlot, setFlashSlot] = useState<string | null>(null);

  const date = days[dayIndex]?.iso ?? toISODate(new Date());
  const service = services.find((s) => s.id === serviceId) ?? services[0];

  /* Mirror the current view for socket handlers (avoids stale closures). */
  const viewRef = useRef({ serviceId, date, slotId, step });
  useEffect(() => {
    viewRef.current = { serviceId, date, slotId, step };
  }, [serviceId, date, slotId, step]);

  const loadSlots = useCallback(async (iso: string, sid: string) => {
    setSlotsLoading(true);
    setSlotsError(null);
    setSlotId(null);
    try {
      const res = await fetch(
        `/api/availability?date=${iso}&serviceId=${encodeURIComponent(sid)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Unable to load availability.");
      }
      setSlots(data.slots as Slot[]);
    } catch {
      setSlotsError("We couldn't reach the live calendar. Please retry.");
    } finally {
      setSlotsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSlots(date, serviceId);
  }, [date, serviceId, loadSlots]);

  /* ── LIVE SYNC — availability pushed from every connected device ── */
  useEffect(() => {
    const socket = getBookingSocket();

    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onPresence = (payload: { clients: number }) =>
      setClients(Math.max(1, payload.clients));
    const onReserved = (payload: SlotReservedEvent) => {
      const view = viewRef.current;

      /* 1) refresh the visible grid when the reservation matches this view */
      if (payload.serviceId === view.serviceId && payload.date === view.date) {
        setSlots(
          (prev) =>
            prev?.map((s) =>
              s.id === payload.timeSlot
                ? { ...s, status: "reserved" as const, booked: 1 }
                : s
            ) ?? prev
        );
        setFlashSlot(payload.timeSlot);
        window.setTimeout(() => setFlashSlot(null), 800);

        /* 2) if the visitor was holding that exact window, release it */
        if (view.slotId === payload.timeSlot) {
          setSlotId(null);
          if (view.step === "details") {
            setStep("window");
            setFormError(
              `${payload.timeSlotLabel} was just reserved on another device. Please choose another window.`
            );
          }
        }
      }

      /* 3) one toast per reservation, deduped across flow instances */
      if (!seenReservations.has(payload.reference)) {
        seenReservations.add(payload.reference);
        toast({
          title: "Live update",
          description: `${payload.timeSlotLabel} was just reserved on another device.`,
        });
      }
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("presence", onPresence);
    socket.on("slot:reserved", onReserved);
    setConnected(socket.connected);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("presence", onPresence);
      socket.off("slot:reserved", onReserved);
    };
  }, [toast]);

  const confirmWindow = () => {
    const held = slots?.find((s) => s.id === slotId);
    if (slotId && held?.status === "available") setStep("details");
  };

  const validateDetails = () => {
    const errors: Partial<Record<keyof BookingFormState | "postal", string>> = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      errors.email = "Please enter a valid email address.";
    if (form.phone.trim().length < 7) errors.phone = "Please enter a valid phone number.";
    if (postal.trim().length < 3) errors.postal = "Postal / zip is required.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const submitBooking = async () => {
    if (!validateDetails() || !slotId || !service) return;
    setSubmitting(true);
    setFormError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          date,
          timeSlot: slotId,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          postalCode: postal.trim(),
          address: form.address.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (res.status === 409) {
        setFormError(data.error ?? "That window was just reserved. Please pick another.");
        setStep("window");
        loadSlots(date, serviceId);
        return;
      }
      if (res.status === 401) {
        /* Session expired mid-flow (or a guest slipped past the UI gate). */
        setFormError(data.error ?? "Please log in to book.");
        return;
      }
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Unable to confirm booking right now.");
      }
      /* success — lock the slot locally + never toast our own booking */
      seenReservations.add(data.booking.reference);
      setSlots(
        (prev) =>
          prev?.map((s) =>
            s.id === slotId ? { ...s, status: "reserved" as const, booked: 1 } : s
          ) ?? prev
      );
      setConfirmation(data.booking as Confirmation);
      setStep("confirmed");
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Unable to confirm booking right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetFlow = () => {
    setStep("window");
    setConfirmation(null);
    setFormError(null);
    setSlotId(null);
    loadSlots(date, serviceId);
  };

  const prettyDate = useMemo(
    () =>
      new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
    [date]
  );

  const selectedSlotLabel = slots?.find((s) => s.id === slotId)?.label ?? "";

  return {
    days, dayIndex, setDayIndex, date, prettyDate,
    serviceId, setServiceId, service, postal, setPostal,
    slots, slotsLoading, slotsError, slotId, setSlotId, loadSlots,
    step, setStep, form, setForm, fieldErrors, setFieldErrors,
    formError, setFormError, submitting, confirmation,
    confirmWindow, submitBooking, resetFlow, selectedSlotLabel,
    clients, connected, flashSlot,
  };
}

/* ═══════════════ Shared UI pieces (water clay · neu · glass) ═══════════════ */

export function DateStrip({
  days,
  dayIndex,
  onSelect,
  monthLabel,
}: {
  days: BookingDay[];
  dayIndex: number;
  onSelect: (i: number) => void;
  monthLabel: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-ink">
          <CalendarDays className="size-4 text-brand" aria-hidden="true" />
          Select Inspection Date
        </h4>
        <span className="text-[13px] font-semibold text-off-blue">{monthLabel}</span>
      </div>
      <div
        role="radiogroup"
        aria-label="Select inspection date"
        className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2"
      >
        {days.map((d, i) => {
          const active = i === dayIndex;
          return (
            <button
              key={d.iso}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(i)}
              className={cn(
                "flex flex-col items-center rounded-2xl border py-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7] active:scale-95",
                active
                  ? "neu-pressed border-[#4A6CF7]/50 bg-[#E6EEF8] font-semibold text-[#4A6CF7]"
                  : "neu-raised border-white/65 bg-[#E6EEF8] text-[#8FA0B5] hover:text-[#4A6CF7]"
              )}
            >
              <span
                className={cn(
                  "text-[10px] font-bold uppercase tracking-wider",
                  active ? "text-brand/75" : "text-off-blue/70"
                )}
              >
                {d.weekday}
              </span>
              <span className="font-display text-lg font-bold leading-tight">{d.dayNum}</span>
              {d.isToday && (
                <span
                  className={cn(
                    "text-[9px] font-bold uppercase",
                    active ? "text-brand/75" : "text-brand"
                  )}
                >
                  Today
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SlotGrid({
  slots,
  loading,
  error,
  slotId,
  onSelect,
  onRetry,
  clients,
  connected,
  flashSlot,
}: {
  slots: Slot[] | null;
  loading: boolean;
  error: string | null;
  slotId: string | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
  clients?: number;
  connected?: boolean;
  flashSlot?: string | null;
}) {
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-ink">
          <Clock className="size-4 text-brand" aria-hidden="true" />
          Available Arrival Windows
        </h4>
        <span
          aria-live="polite"
          className={cn(
            "glass-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
            connected ? "text-[#00A8E8]" : "text-[#F5A623]"
          )}
        >
          {connected ? (
            <Wifi className="size-3" aria-hidden="true" />
          ) : (
            <WifiOff className="size-3" aria-hidden="true" />
          )}
          {connected
            ? `Live · ${clients ?? 1} device${(clients ?? 1) === 1 ? "" : "s"} synced`
            : "Reconnecting…"}
        </span>
      </div>

      {loading ? (
        <div
          className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
          aria-live="polite"
          aria-busy="true"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="shimmer-bg h-[4.25rem] rounded-2xl" />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="neu-pressed mt-3 flex flex-col items-start gap-3 rounded-2xl border border-[#E84393]/35 bg-[#F8E0EC]/75 p-4"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-destructive">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
          <Button size="sm" variant="outline" onClick={onRetry} className="btn-bp rounded-full">
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Retry
          </Button>
        </div>
      ) : (
        <div
          className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
          role="radiogroup"
          aria-label="Available arrival windows"
        >
          {(slots ?? []).map((slot) => {
            const selected = slot.id === slotId;
            const disabled = slot.status === "reserved";
            return (
              <button
                key={slot.id}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={disabled}
                onClick={() => onSelect(slot.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl border py-3 transition-all",
                  slot.id === flashSlot && "animate-slot-taken",
                  disabled &&
                    "cursor-not-allowed border-transparent bg-panel-2/70 text-off-blue/60 line-through decoration-off-blue/50 neu-pressed",
                  !disabled &&
                    !selected &&
                    "neu-raised border-white/70 bg-[#E6EEF8] text-[#5A6B82] hover:text-[#4A6CF7] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  selected &&
                    "neu-pressed border-[#4A6CF7]/60 bg-[#E6EEF8] font-semibold text-[#4A6CF7]"
                )}
              >
                <span className="font-display text-[15px] font-bold">{slot.label}</span>
                <span
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-wider",
                    disabled && "text-off-blue/60",
                    !disabled && !selected && "text-leaf",
                    selected && "text-brand/75"
                  )}
                >
                  {selected ? "Selected" : slot.status === "reserved" ? "Reserved" : "Available"}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function StepProgress({ step }: { step: BookingStep }) {
  const steps: { id: BookingStep; label: string }[] = [
    { id: "window", label: "Select Window" },
    { id: "details", label: "Your Details" },
    { id: "confirmed", label: "Confirmed" },
  ];
  const activeIndex = steps.findIndex((s) => s.id === step);
  return (
    <ol className="flex items-center gap-2" aria-label="Booking progress">
      {steps.map((s, i) => {
        const done = i < activeIndex;
        const current = i === activeIndex;
        return (
          <li key={s.id} className="flex items-center gap-2">
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full text-[11px] font-bold transition-colors",
                done && "neu-raised bg-[#E6EEF8] text-[#00A8E8]",
                current && "bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-glow",
                !done && !current && "neu-pressed bg-[#E6EEF8] text-[#8FA0B5]"
              )}
            >
              {done ? <CheckCircle2 className="size-4" aria-hidden="true" /> : i + 1}
            </span>
            <span
              className={cn(
                "hidden text-xs font-semibold sm:block",
                current ? "text-brand" : done ? "text-ink" : "text-off-blue/50"
              )}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-4 rounded-full sm:w-7",
                  i < activeIndex ? "bg-gradient-to-r from-[#8E44AD] to-[#4A6CF7]" : "neu-track"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function SecureNote({ children }: { children?: React.ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-off-blue/70">
      <Lock className="size-3" aria-hidden="true" />
      {children ?? "Private & encrypted dispatch · Zero hidden surcharges"}
    </p>
  );
}
