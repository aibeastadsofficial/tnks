"use client";

/**
 * HomeCarey — customer notebook dashboard (Task T6 · restyled W2-c).
 *
 * A LEATHER-BOUND, spiral-bound notebook whose four pages TURN as you scroll /
 * swipe / press arrow keys (see notebook-pager.tsx):
 *   1 · My Bookings      — the customer's live booking history
 *   2 · Book a Service   — service picker + date strip + LIVE slot grid
 *   3 · Billing & Prices — the ₹200 / ₹300 tariff + payment history
 *   4 · Profile & Support— profile card, 24/7 desk, sign-out
 *
 * The database is the source of truth: availability + bookings refetch on every
 * `slot:reserved` broadcast (via useApp().reservedPulse), selections held on a
 * slot that just got taken are released with a friendly toast, and each page
 * has its own refresh button that refetches ONLY that page's data (never a
 * site reload, never the preloader).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useApp } from "@/components/app/app-context";
import { DashboardShell } from "@/components/app/dashboard-shell";
import { NotebookPager } from "@/components/customer/notebook-pager";
import {
  buildDays,
  prettyDate,
  toISODate,
  type PresencePayload,
} from "@/components/customer/notebook-utils";
import { BookingsPage } from "@/components/customer/pages/bookings-page";
import {
  BookServicePage,
  type BookingConfirmation,
  type BookingFieldErrors,
  type BookingFormSlice,
} from "@/components/customer/pages/book-service-page";
import { BillingPage } from "@/components/customer/pages/billing-page";
import { ProfilePage } from "@/components/customer/pages/profile-page";
import { useToast } from "@/hooks/use-toast";
import {
  createBookingRequest,
  fetchAvailability,
  fetchMyBookings,
  type SlotView,
} from "@/lib/client-api";
import type { MyBooking } from "@/lib/auth-types";
import type { ServiceRecord } from "@/lib/services-data";
import { getBookingSocket } from "@/lib/socket";
import { cn } from "@/lib/utils";

const PAGE_LABELS = ["My bookings", "Book a service", "Billing & prices", "Profile & support"];
const PAGE_COUNT = 4;

/** Module-level dedupe so we never toast about our own booking. */
const seenReservations = new Set<string>();

const EMPTY_FORM: BookingFormSlice = { phone: "", postal: "", address: "" };

export function CustomerDashboard({ services }: { services: ServiceRecord[] }) {
  const { user, logout, reservedPulse, refreshUser } = useApp();
  const { toast } = useToast();

  /* ── Notebook page + data state ── */
  const [page, setPage] = useState(0);
  const [bookings, setBookings] = useState<MyBooking[] | null>(null);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [bookingsError, setBookingsError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState({
    bookings: false,
    availability: false,
    profile: false,
  });

  const days = useMemo(() => buildDays(7), []);
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id ?? "");
  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()));

  const [slots, setSlots] = useState<SlotView[] | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [flashSlotId, setFlashSlotId] = useState<string | null>(null);

  const [form, setForm] = useState<BookingFormSlice>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<BookingFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const [presenceClients, setPresenceClients] = useState(1);
  const [socketConnected, setSocketConnected] = useState(false);

  const flashTimerRef = useRef<number | null>(null);
  const autoFlipTimerRef = useRef<number | null>(null);

  /* Mirror the live view for socket/pulse handlers (no stale closures). */
  const viewRef = useRef({ serviceId: selectedServiceId, date: selectedDate, slotId: selectedSlotId });
  useEffect(() => {
    viewRef.current = { serviceId: selectedServiceId, date: selectedDate, slotId: selectedSlotId };
  }, [selectedServiceId, selectedDate, selectedSlotId]);

  /* ── Prefill the phone input once the session user arrives ── */
  useEffect(() => {
    const phone = user?.phone;
    if (!phone) return;
    setForm((current) => (current.phone ? current : { ...current, phone }));
  }, [user?.phone]);

  /* ── Data loaders ── */
  const loadBookings = useCallback(async (silent = false) => {
    if (!silent) setBookingsLoading(true);
    setBookingsError(null);
    try {
      const result = await fetchMyBookings();
      if (!result.ok) {
        setBookingsError(result.data.error ?? "We couldn't load your bookings.");
        return;
      }
      setBookings(result.data.bookings);
    } finally {
      if (!silent) setBookingsLoading(false);
    }
  }, []);

  const loadSlots = useCallback(
    async (iso: string, serviceId: string, options?: { silent?: boolean }) => {
      const silent = options?.silent ?? false;
      if (!silent) {
        setSlotsLoading(true);
        setSelectedSlotId(null);
      }
      setSlotsError(null);
      try {
        const result = await fetchAvailability(iso, serviceId || undefined);
        if (!result.ok) {
          setSlotsError(result.data.error ?? "We couldn't reach the live calendar.");
          if (!silent) setSlots(null);
          return;
        }
        setSlots(result.data.slots);
        // Release the selection if the held window was taken meanwhile.
        setSelectedSlotId((held) => {
          if (!held) return held;
          const fresh = result.data.slots.find((slot) => slot.id === held);
          return fresh && fresh.status === "available" ? held : null;
        });
      } finally {
        if (!silent) setSlotsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  useEffect(() => {
    void loadSlots(selectedDate, selectedServiceId);
  }, [selectedDate, selectedServiceId, loadSlots]);

  /* ── Socket presence → cover LIVE badge ── */
  useEffect(() => {
    const socket = getBookingSocket();
    const onPresence = (payload: PresencePayload) => {
      setPresenceClients(Math.max(1, payload.clients));
    };
    const onConnect = () => setSocketConnected(true);
    const onDisconnect = () => setSocketConnected(false);
    socket.on("presence", onPresence);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    setSocketConnected(socket.connected);
    return () => {
      socket.off("presence", onPresence);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  /* ── Live sync: every slot:reserved broadcast nudges a refetch ── */
  useEffect(() => {
    if (reservedPulse.n === 0) return;
    const view = viewRef.current;
    void loadBookings(true);
    void loadSlots(view.date, view.serviceId, { silent: true });

    const event = reservedPulse.event;
    if (!event || seenReservations.has(event.reference)) return;

    if (event.serviceId === view.serviceId && event.date === view.date) {
      // shake the freshly taken pill so the change is impossible to miss
      setFlashSlotId(event.timeSlot);
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      flashTimerRef.current = window.setTimeout(() => setFlashSlotId(null), 900);

      if (view.slotId === event.timeSlot) {
        setSelectedSlotId(null);
        toast({
          title: "Live update",
          description: `${event.timeSlotLabel} was just reserved on another device.`,
        });
      }
    }
  }, [reservedPulse.n, reservedPulse.event, loadBookings, loadSlots, toast]);

  /* ── Timers cleanup ── */
  useEffect(
    () => () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      if (autoFlipTimerRef.current) window.clearTimeout(autoFlipTimerRef.current);
    },
    [],
  );

  /* ── Reset the success panel shortly after the notebook flips away ── */
  useEffect(() => {
    if (page === 1 || !confirmation) return;
    const timer = window.setTimeout(() => setConfirmation(null), 1000);
    return () => window.clearTimeout(timer);
  }, [page, confirmation]);

  /* ── Per-page refresh (page-local, never a site reload) ── */
  const refreshPage = useCallback(
    async (which: "bookings" | "availability" | "profile") => {
      setRefreshing((current) => ({ ...current, [which]: true }));
      try {
        if (which === "bookings") {
          await loadBookings(true);
        } else if (which === "availability") {
          const view = viewRef.current;
          await loadSlots(view.date, view.serviceId, { silent: true });
        } else {
          await refreshUser();
        }
      } finally {
        setRefreshing((current) => ({ ...current, [which]: false }));
      }
    },
    [loadBookings, loadSlots, refreshUser],
  );

  /* ── Booking submission (DB is the source of truth; 409 = just taken) ── */
  const submitBooking = useCallback(async () => {
    const view = viewRef.current;
    if (!user || submitting || !view.slotId) return;

    const errors: BookingFieldErrors = {};
    const phone = form.phone.trim();
    const postal = form.postal.trim();
    if (phone.length < 7 || phone.length > 20) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (postal.length < 3 || postal.length > 10) {
      errors.postal = "Postal code must be 3–10 characters.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await createBookingRequest({
        serviceId: view.serviceId,
        date: view.date,
        timeSlot: view.slotId,
        name: user.name,
        email: user.email,
        phone,
        postalCode: postal,
        address: form.address.trim() || undefined,
      });

      if (result.status === 409) {
        setSubmitError(
          result.data.error ??
            "That arrival window was just reserved on another device. Please pick another.",
        );
        setFlashSlotId(view.slotId);
        if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
        flashTimerRef.current = window.setTimeout(() => setFlashSlotId(null), 900);
        setSelectedSlotId(null);
        void loadSlots(view.date, view.serviceId);
        return;
      }
      if (!result.ok || !result.data.booking) {
        setSubmitError(result.data.error ?? "Unable to confirm your booking right now.");
        return;
      }

      const booking = result.data.booking;
      seenReservations.add(booking.reference);
      // Optimistic: the booked window is gone for everyone, everywhere.
      setSlots((current) =>
        current?.map((slot) =>
          slot.id === view.slotId
            ? { ...slot, status: "reserved" as const, booked: slot.capacity }
            : slot,
        ) ?? current,
      );
      setConfirmation({
        reference: booking.reference,
        serviceName: booking.serviceName,
        timeSlotLabel: booking.timeSlotLabel,
        price: booking.price,
        isFirstBooking: booking.isFirstBooking,
      });
      setSelectedSlotId(null);
      setSubmitError(null);
      setFieldErrors({});
      void loadBookings(true);

      // Auto-flip back to "My Bookings" so the fresh booking is the hero.
      if (autoFlipTimerRef.current) window.clearTimeout(autoFlipTimerRef.current);
      autoFlipTimerRef.current = window.setTimeout(() => {
        setPage((current) => (current === 1 ? 0 : current));
      }, 2600);
    } finally {
      setSubmitting(false);
    }
  }, [user, submitting, form, loadSlots, loadBookings]);

  if (!user) return null;

  const firstName = user.name.split(/\s+/)[0] || user.name;
  const todayPretty = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const isFirstBooking = bookings === null ? null : bookings.length === 0;
  const selectedPrettyDate = prettyDate(selectedDate);

  return (
    <DashboardShell
      user={user}
      title="My HomeCarey Notebook"
      subtitle="Customer dashboard · live across every device"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* ── Notebook cover header (glass toolbar layer) ── */}
        <header className="glass-toolbar mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[2rem] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="font-hand text-3xl font-semibold leading-none text-ink sm:text-4xl">
              Namaste, {firstName} ✎
            </p>
            <p className="mt-2 text-xs font-medium text-off-blue">
              {todayPretty} · Your HomeCarey notebook
            </p>
          </div>
          <span
            aria-live="polite"
            className={cn(
              "glass-chip inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em]",
              socketConnected ? "text-[#5A6B82]" : "text-[#F5A623]",
            )}
          >
            {socketConnected ? (
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
            ) : null}
            {socketConnected
              ? `Live · ${presenceClients} ${presenceClients === 1 ? "device" : "devices"} synced`
              : "Syncing…"}
          </span>
        </header>

        {/* ── The leather-bound notebook ──
           Purely presentational folio: a stitched saddle-tan cover (inline
           border-radius beats .leather-surface's own) framing the ruled paper.
           The pager's positioning system is untouched — sheets still stack
           against the .nb-perspective root INSIDE NotebookPager (see the T6
           handoff notes), so this wrapper never becomes their containing
           block. Top band (pt-9) hosts the decorative traffic lights and
           clears the brass rings that pierce the spine. */}
        <div
          className="leather-surface leather-stitch px-3 pb-3 pt-9 sm:px-4 sm:pb-4"
          style={{ borderRadius: "1.9rem" }}
        >
          <NotebookPager
            page={page}
            pageCount={PAGE_COUNT}
            pageLabels={PAGE_LABELS}
            onPageChange={setPage}
          >
          <BookingsPage
            index={0}
            pageCount={PAGE_COUNT}
            bookings={bookings}
            loading={bookingsLoading}
            error={bookingsError}
            refreshing={refreshing.bookings}
            onRefresh={() => void refreshPage("bookings")}
            onGoToBook={() => setPage(1)}
          />
          <BookServicePage
            index={1}
            pageCount={PAGE_COUNT}
            services={services}
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            days={days}
            selectedDateISO={selectedDate}
            onSelectDate={setSelectedDate}
            selectedPrettyDate={selectedPrettyDate}
            slots={slots}
            slotsLoading={slotsLoading}
            slotsError={slotsError}
            onRetrySlots={() => void loadSlots(selectedDate, selectedServiceId)}
            selectedSlotId={selectedSlotId}
            onSelectSlot={setSelectedSlotId}
            flashSlotId={flashSlotId}
            presenceClients={presenceClients}
            socketConnected={socketConnected}
            form={form}
            onFormChange={(patch) => setForm((current) => ({ ...current, ...patch }))}
            fieldErrors={fieldErrors}
            submitError={submitError}
            submitting={submitting}
            isFirstBooking={isFirstBooking}
            confirmation={confirmation}
            onRefresh={() => void refreshPage("availability")}
            refreshing={refreshing.availability}
            onConfirm={() => void submitBooking()}
          />
          <BillingPage
            index={2}
            pageCount={PAGE_COUNT}
            bookings={bookings}
            loading={bookingsLoading}
            error={bookingsError}
            refreshing={refreshing.bookings}
            onRefresh={() => void refreshPage("bookings")}
          />
          <ProfilePage
            index={3}
            pageCount={PAGE_COUNT}
            user={user}
            refreshing={refreshing.profile}
            onRefresh={() => void refreshPage("profile")}
            onSignOut={() => void logout()}
          />
          </NotebookPager>
        </div>

        <p className="mt-4 text-center font-hand text-lg text-off-blue/70">
          Scroll, swipe, or press ↑ / ↓ to turn the pages
        </p>
      </div>
    </DashboardShell>
  );
}
