"use client";

/**
 * HomeCarey — notebook page 2 · "Book a Service".
 * Service picker → 7-day date strip → LIVE slot grid (socket-synced) →
 * confirm panel with phone / postal / optional address + the ₹200-first /
 * ₹300-repeat tariff summary. On success: reference + price with a tasteful
 * sparkle, then the notebook auto-flips back to page 1.
 */

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  IndianRupee,
  Phone,
  RefreshCw,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";

import type { SlotView } from "@/lib/client-api";
import { FIRST_BOOKING_INR, REPEAT_BOOKING_INR, formatInr } from "@/lib/pricing";
import type { ServiceRecord } from "@/lib/services-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageFrame } from "@/components/customer/pages/page-frame";
import type { NotebookDay } from "@/components/customer/notebook-utils";

export interface BookingConfirmation {
  reference: string;
  serviceName: string;
  timeSlotLabel: string;
  price: number;
  isFirstBooking: boolean;
}

export interface BookingFormSlice {
  phone: string;
  postal: string;
  address: string;
}

export type BookingFieldErrors = Partial<Record<"phone" | "postal", string>>;

const INPUT_CLASS =
  "neu-pressed h-11 w-full rounded-2xl border border-white/65 bg-[#E6EEF8] px-4 text-sm text-[#5A6B82] placeholder:text-[#8FA0B5] focus-visible:border-[#4A6CF7]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7]";

export function BookServicePage({
  index,
  pageCount,
  services,
  selectedServiceId,
  onSelectService,
  days,
  selectedDateISO,
  onSelectDate,
  selectedPrettyDate,
  slots,
  slotsLoading,
  slotsError,
  onRetrySlots,
  selectedSlotId,
  onSelectSlot,
  flashSlotId,
  presenceClients,
  socketConnected,
  form,
  onFormChange,
  fieldErrors,
  submitError,
  submitting,
  isFirstBooking,
  confirmation,
  onRefresh,
  refreshing,
  onConfirm,
}: {
  index: number;
  pageCount: number;
  services: ServiceRecord[];
  selectedServiceId: string;
  onSelectService: (id: string) => void;
  days: NotebookDay[];
  selectedDateISO: string;
  onSelectDate: (iso: string) => void;
  selectedPrettyDate: string;
  slots: SlotView[] | null;
  slotsLoading: boolean;
  slotsError: string | null;
  onRetrySlots: () => void;
  selectedSlotId: string | null;
  onSelectSlot: (id: string) => void;
  flashSlotId: string | null;
  presenceClients: number;
  socketConnected: boolean;
  form: BookingFormSlice;
  onFormChange: (patch: Partial<BookingFormSlice>) => void;
  fieldErrors: BookingFieldErrors;
  submitError: string | null;
  submitting: boolean;
  isFirstBooking: boolean | null;
  confirmation: BookingConfirmation | null;
  onRefresh: () => void;
  refreshing: boolean;
  onConfirm: () => void;
}) {
  const selectedService =
    services.find((service) => service.id === selectedServiceId) ?? null;
  const selectedSlotLabel =
    slots?.find((slot) => slot.id === selectedSlotId)?.label ?? null;

  return (
    <PageFrame
      index={index}
      pageCount={pageCount}
      title="Book a Service"
      hint="Live calendar"
      titleIcon={<CalendarDays className="size-5 shrink-0 text-brand" aria-hidden="true" />}
      onRefresh={onRefresh}
      refreshing={refreshing}
    >
      {confirmation ? (
        <SuccessPanel confirmation={confirmation} prettyDate={selectedPrettyDate} />
      ) : (
        <div className="space-y-5">
          {/* ── Service picker ── */}
          <section aria-label="Pick a service">
            <h4 className="kicker text-off-blue">1 · Pick a service</h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {services.map((service) => {
                const selected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectService(service.id)}
                    className={cn(
                      "flex min-h-[3.75rem] items-center gap-3 rounded-2xl p-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7]",
                      selected
                        ? "neu-pressed bg-[#E6EEF8] ring-2 ring-[#4A6CF7]/60"
                        : "neu-raised bg-[#E6EEF8] hover-lift",
                    )}
                  >
                    <Image
                      src={service.image}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-xl object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold leading-tight text-ink">
                        {service.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-off-blue">
                        {service.duration}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full transition-colors",
                        selected
                          ? "bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-glow"
                          : "neu-pressed bg-[#E6EEF8] text-[#8FA0B5]",
                      )}
                      aria-hidden="true"
                    >
                      <Check className="size-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Date strip (next 7 days) ── */}
          <section aria-label="Choose a day">
            <h4 className="kicker text-off-blue">2 · Choose a day</h4>
            <div
              className="scrollbar-slim mt-2.5 flex snap-x snap-mandatory gap-1.5 overflow-x-auto pb-1"
              role="radiogroup"
              aria-label="Choose a visit date"
            >
              {days.map((day) => {
                const active = day.iso === selectedDateISO;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectDate(day.iso)}
                    className={cn(
                      "flex min-h-[3.25rem] min-w-11 snap-start flex-1 flex-col items-center justify-center rounded-xl border px-2 py-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7]",
                      active
                        ? "neu-pressed border-transparent bg-[#E6EEF8] font-semibold text-[#4A6CF7]"
                        : "neu-raised border-white/65 bg-[#E6EEF8] text-[#8FA0B5] hover:text-[#4A6CF7]",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider",
                        active ? "text-brand/70" : "text-off-blue/70",
                      )}
                    >
                      {day.isToday ? "Today" : day.weekday}
                    </span>
                    <span className="font-display text-lg font-bold leading-tight">
                      {day.dayNum}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── LIVE slot grid ── */}
          <section aria-label="Choose an arrival window">
            <div className="flex items-center justify-between gap-2">
              <h4 className="kicker text-off-blue">3 · Arrival window</h4>
              <span
                aria-live="polite"
                className={cn(
                  "glass-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]",
                  socketConnected ? "text-[#5A6B82]" : "text-[#F5A623]",
                )}
              >
                {socketConnected ? (
                  <Wifi className="size-3 text-leaf" aria-hidden="true" />
                ) : (
                  <WifiOff className="size-3" aria-hidden="true" />
                )}
                {socketConnected
                  ? `Live · ${presenceClients} ${presenceClients === 1 ? "device" : "devices"} synced`
                  : "Reconnecting…"}
              </span>
            </div>

            {slotsLoading ? (
              <div
                className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
                aria-live="polite"
                aria-busy="true"
              >
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="shimmer-bg h-14 rounded-2xl" />
                ))}
              </div>
            ) : slotsError ? (
              <div
                role="alert"
                className="neu-pressed mt-2.5 flex flex-col items-start gap-3 rounded-2xl border border-[#E84393]/35 bg-[#E6EEF8] p-4"
              >
                <p className="flex items-center gap-2 text-sm font-medium text-destructive">
                  <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                  {slotsError}
                </p>
                <Button size="sm" variant="outline" onClick={onRetrySlots} className="btn-bp">
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  Retry
                </Button>
              </div>
            ) : (
              <div
                className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
                role="radiogroup"
                aria-label="Available arrival windows"
              >
                {(slots ?? []).map((slot) => {
                  const selected = slot.id === selectedSlotId;
                  const reserved = slot.status === "reserved";
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-disabled={reserved}
                      disabled={reserved}
                      onClick={() => onSelectSlot(slot.id)}
                      className={cn(
                        "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl border py-2.5 transition-all",
                        slot.id === flashSlotId && "animate-slot-taken",
                        /* Reserved = muted glass — struck-through, faded and
                         * disabled so the live socket state stays obvious. */
                        reserved &&
                          "neu-pressed cursor-not-allowed border-transparent bg-[#DCE6F4]/70 text-[#8FA0B5]/70 line-through decoration-[#8FA0B5]/50",
                        !reserved &&
                          !selected &&
                          "neu-raised border-white/65 bg-[#E6EEF8] text-[#5A6B82] hover-lift hover:text-[#4A6CF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7]",
                        selected &&
                          "neu-pressed border-[#4A6CF7]/50 bg-[#E6EEF8] font-semibold text-[#4A6CF7]",
                      )}
                    >
                      <span className="font-display text-[15px] font-bold leading-none">
                        {slot.label}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-bold uppercase tracking-wider",
                          reserved && "text-off-blue/60",
                          !reserved && !selected && "text-leaf",
                          selected && "text-brand/75",
                        )}
                      >
                        {selected ? "Selected" : reserved ? "Reserved" : "Available"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* ── Confirm panel ── */}
          <div className="neu-raised rounded-2xl border border-white/65 bg-[#E6EEF8] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="kicker text-off-blue">4 · Confirm your visit</p>
              <p className="text-[11px] font-medium text-off-blue">
                <Clock className="mr-1 inline size-3.5 align-[-2px]" aria-hidden="true" />
                {selectedService ? selectedService.name : "Pick a service"}
                {selectedSlotLabel ? ` · ${selectedSlotLabel} arrival` : ""}
              </p>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="nb-phone" className="mb-1 block text-xs font-semibold text-off-blue">
                  Phone number
                </label>
                <input
                  id="nb-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => onFormChange({ phone: event.target.value })}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  placeholder="Your phone number"
                  className={cn(INPUT_CLASS, fieldErrors.phone && "border-destructive")}
                />
                {fieldErrors.phone ? (
                  <p className="mt-1 text-[11px] font-medium text-destructive">{fieldErrors.phone}</p>
                ) : null}
              </div>
              <div>
                <label htmlFor="nb-postal" className="mb-1 block text-xs font-semibold text-off-blue">
                  Postal code <span className="text-off-blue/50">(required)</span>
                </label>
                <input
                  id="nb-postal"
                  type="text"
                  autoComplete="postal-code"
                  value={form.postal}
                  onChange={(event) => onFormChange({ postal: event.target.value })}
                  aria-invalid={Boolean(fieldErrors.postal)}
                  placeholder="e.g. 560001"
                  className={cn(INPUT_CLASS, fieldErrors.postal && "border-destructive")}
                />
                {fieldErrors.postal ? (
                  <p className="mt-1 text-[11px] font-medium text-destructive">{fieldErrors.postal}</p>
                ) : null}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="nb-address" className="mb-1 block text-xs font-semibold text-off-blue">
                  Address <span className="text-off-blue/50">(optional)</span>
                </label>
                <input
                  id="nb-address"
                  type="text"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(event) => onFormChange({ address: event.target.value })}
                  placeholder="Flat / street / landmark"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="neu-pressed mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#E6EEF8] px-4 py-3">
              <p className="flex items-center gap-2 font-hand text-[1.55rem] leading-none text-[#5A6B82]">
                <IndianRupee className="size-5 text-[#F5A623]" aria-hidden="true" />
                {isFirstBooking === null
                  ? "Checking your visits…"
                  : isFirstBooking
                    ? `Your first visit — ${formatInr(FIRST_BOOKING_INR)}`
                    : `Repeat visit — ${formatInr(REPEAT_BOOKING_INR)}`}
              </p>
              <Button
                onClick={onConfirm}
                disabled={!selectedSlotId || submitting || !selectedService}
                className="btn-bp-solid h-11 rounded-full px-6"
                aria-label={
                  selectedSlotId
                    ? `Confirm booking for ${selectedPrettyDate}`
                    : "Select an arrival window to confirm"
                }
              >
                {submitting ? "Reserving…" : "Confirm Booking"}
              </Button>
            </div>

            {submitError ? (
              <p
                role="alert"
                className="neu-pressed mt-3 flex items-start gap-2 rounded-2xl border border-[#E84393]/35 bg-[#F8E0EC]/75 px-3.5 py-2.5 text-[13px] font-medium text-[#E84393]"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {submitError}
              </p>
            ) : null}
          </div>
        </div>
      )}
    </PageFrame>
  );
}

/* ── Success state — reference + price + a tasteful sparkle ── */

function SuccessPanel({
  confirmation,
  prettyDate,
}: {
  confirmation: BookingConfirmation;
  prettyDate: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const sparkle = (className: string, delay: number) => (
    <motion.span
      aria-hidden="true"
      className={className}
      initial={false}
      animate={
        reduced
          ? { opacity: 1 }
          : { scale: [0.5, 1.15, 0.95], opacity: [0, 1, 0.85], rotate: [0, 14, 0] }
      }
      transition={
        reduced
          ? { duration: 0.2 }
          : { duration: 1.1, repeat: Infinity, repeatDelay: 0.35, delay, ease: "easeOut" }
      }
    >
      <Sparkles className="size-5 text-brand" />
    </motion.span>
  );

  return (
    <div className="glass-panel relative flex min-h-full flex-col items-center justify-center rounded-[1.75rem] px-4 py-8 text-center">
      {sparkle("absolute left-[12%] top-[14%]", 0)}
      {sparkle("absolute right-[14%] top-[30%]", 0.35)}
      {sparkle("absolute left-[20%] bottom-[18%]", 0.7)}

      <motion.span
        initial={false}
        animate={reduced ? { scale: 1 } : { scale: [0.6, 1.06, 1] }}
        transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
        className="neu-raised grid size-16 place-items-center rounded-full bg-[#E6EEF8] text-[#00A8E8]"
      >
        <CheckCircle2 className="size-8" aria-hidden="true" />
      </motion.span>

      <h4 className="mt-4 font-hand text-[2rem] leading-none text-ink">
        Arrival window reserved!
      </h4>
      <p className="mt-2 text-sm text-off-blue">
        {confirmation.serviceName} · {prettyDate}
        <br />
        {confirmation.timeSlotLabel} arrival
      </p>

      <p className="glass-chip mt-4 rounded-full px-4 py-2 font-mono-hc text-sm font-semibold tracking-wider text-ink">
        {confirmation.reference}
      </p>

      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink">
        <span className="inr-tag px-3 py-1 text-base font-bold font-mono-hc">
          {formatInr(confirmation.price)}
        </span>
        <span className="text-off-blue">
          {confirmation.isFirstBooking ? "First visit" : "Repeat visit"}
        </span>
      </p>

      <p className="mt-5 flex items-center gap-1.5 text-[11px] text-off-blue/80">
        <Phone className="size-3.5" aria-hidden="true" />
        Turning back to your bookings…
      </p>
    </div>
  );
}
