"use client";

/**
 * HomeCarey — Staff Console · Field Operations (Task T7).
 *
 * Live dispatch board for the field team: today's jobs as clay job cards
 * with a status stepper (Confirmed → In Progress → Completed, plus a
 * confirmed Cancel), and a searchable, filterable ledger of every booking.
 * Real-time: any booking made on any device refetches this console and
 * toasts when the job lands today.
 */
import { Fragment, useEffect, useMemo, useState } from "react";
import {
  Ban,
  CalendarCheck2,
  CheckCircle2,
  Coffee,
  Inbox,
  Loader2,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Play,
  Search,
  Undo2,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { useApp } from "@/components/app/app-context";
import { DashboardShell } from "@/components/app/dashboard-shell";
import {
  ErrorCard,
  LiveChip,
  NewBadge,
  RefreshButton,
  StatusPill,
  formatDateKey,
  localTodayKey,
  sortBookingsNewest,
  telHref,
} from "@/components/staff/booking-ui";
import { useStaffBookings } from "@/components/staff/use-staff-bookings";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import {
  NeumorphicMetricBar,
  NeumorphicProgressRing,
} from "@/components/ui/neumorphic-ring";
import type { BookingStatus, StaffBooking } from "@/lib/auth-types";
import { formatInr as formatInrPrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/* ── Status action map ────────────────────────────────────────── */

const ADVANCE: Partial<
  Record<BookingStatus, { next: BookingStatus; label: string; icon: LucideIcon }>
> = {
  confirmed: { next: "in_progress", label: "Start Job", icon: Play },
  in_progress: { next: "completed", label: "Mark Completed", icon: CheckCircle2 },
};

const STEPS = ["Confirmed", "In progress", "Completed"] as const;

const STATUS_FILTERS: { key: "all" | BookingStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

function stepIndex(status: BookingStatus): number {
  if (status === "in_progress") return 1;
  if (status === "completed") return 2;
  return 0;
}

/* ═══════════════════════════════════════════════════════════════ */

export function StaffDashboard() {
  const { user, reservedPulse } = useApp();
  const { toast } = useToast();
  const {
    bookings,
    loading,
    refreshing,
    error,
    pendingRef,
    flashRef,
    reload,
    refresh,
    patchStatus,
    flash,
  } = useStaffBookings();
  const [cancelTarget, setCancelTarget] = useState<StaffBooking | null>(null);

  const sorted = useMemo(
    () => (bookings ? sortBookingsNewest(bookings) : []),
    [bookings],
  );
  const todayKey = localTodayKey();
  const todayJobs = useMemo(
    () =>
      sorted
        .filter((booking) => booking.date === todayKey)
        .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot)),
    [sorted, todayKey],
  );

  /* Live socket pulse: always refetch; when the new job is today,
   * toast it and flash a NEW badge on its card/row.                    */
  useEffect(() => {
    if (reservedPulse.n === 0) return;
    const event = reservedPulse.event;
    if (event && event.date === todayKey) {
      toast({
        title: "New booking",
        description: `${event.serviceName} · ${event.timeSlotLabel} (${event.reference})`,
      });
      flash(event.reference);
    }
    void reload();
  }, [reservedPulse, reload, todayKey, flash, toast]);

  if (!user) return null;

  return (
    <DashboardShell
      user={user}
      title="Staff Console"
      subtitle="Field operations · live dispatch"
    >
      {/* ── Toolbar ── */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <LiveChip label="Live dispatch" />
          {!loading ? (
            <p className="text-xs font-semibold text-off-blue" aria-live="polite">
              {todayJobs.length} today · {sorted.length} total
            </p>
          ) : null}
        </div>
        <RefreshButton
          spinning={refreshing}
          onClick={() => void refresh()}
          label="Refresh the staff console"
        />
      </div>

      {!loading && sorted.length > 0 ? (
        <StaffDispatchMeter todayJobs={todayJobs} allBookings={sorted} />
      ) : null}

      {error && !bookings ? (
        <ErrorCard
          title="Couldn't load your dispatch board"
          message={error}
          onRetry={() => void refresh()}
        />
      ) : (
        <Tabs defaultValue="today">
          <TabsList className="clay-panel h-auto w-full rounded-full! p-1.5 sm:w-fit">
            <TabsTrigger
              value="today"
              className="h-11 gap-2 rounded-full px-4 text-sm text-[#8FA0B5] transition-[color,box-shadow] data-[state=active]:bg-[#E6EEF8] data-[state=active]:text-[#4A6CF7] data-[state=active]:shadow-[inset_4px_4px_9px_#C8D4E6,inset_-4px_-4px_9px_#FFFFFF] sm:px-5"
            >
              <CalendarCheck2 className="size-4" aria-hidden="true" />
              Today&rsquo;s Jobs
              <span className="glass-chip rounded-full px-2 py-0.5 text-[10px] font-bold text-[#4A6CF7]">
                {todayJobs.length}
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="all"
              className="h-11 gap-2 rounded-full px-4 text-sm text-[#8FA0B5] transition-[color,box-shadow] data-[state=active]:bg-[#E6EEF8] data-[state=active]:text-[#4A6CF7] data-[state=active]:shadow-[inset_4px_4px_9px_#C8D4E6,inset_-4px_-4px_9px_#FFFFFF] sm:px-5"
            >
              <Inbox className="size-4" aria-hidden="true" />
              All Bookings
              <span className="glass-chip rounded-full px-2 py-0.5 text-[10px] font-bold text-[#4A6CF7]">
                {sorted.length}
              </span>
            </TabsTrigger>
          </TabsList>

          {/* ── Today's Jobs ── */}
          <TabsContent value="today" className="mt-5">
            {loading ? (
              <div className="grid gap-4 lg:grid-cols-2">
                <JobCardSkeleton />
                <JobCardSkeleton />
                <JobCardSkeleton />
              </div>
            ) : todayJobs.length === 0 ? (
              <EmptyToday />
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {todayJobs.map((booking) => (
                  <TodayJobCard
                    key={booking.reference}
                    booking={booking}
                    pending={pendingRef === booking.reference}
                    isNew={flashRef === booking.reference}
                    onAdvance={(b, s) => void patchStatus(b, s)}
                    onCancel={(b) => setCancelTarget(b)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* ── All Bookings ── */}
          <TabsContent value="all" className="mt-5">
            <AllBookings
              bookings={sorted}
              loading={loading}
              pendingRef={pendingRef}
              flashRef={flashRef}
              onAdvance={(b, s) => void patchStatus(b, s)}
              onCancel={(b) => setCancelTarget(b)}
            />
          </TabsContent>
        </Tabs>
      )}

      {/* ── Cancel confirmation (shared by both tabs) ── */}
      <AlertDialog
        open={cancelTarget !== null}
        onOpenChange={(open) => {
          if (!open) setCancelTarget(null);
        }}
      >
        <AlertDialogContent className="rounded-[1.75rem] p-6 sm:p-7">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-lg text-ink">
              Cancel this job?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-off-blue">
              {cancelTarget
                ? `${cancelTarget.serviceName} for ${cancelTarget.customerName} · ${formatDateKey(cancelTarget.date)} at ${cancelTarget.timeSlotLabel} (${cancelTarget.reference}). The arrival window will be released for other customers.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-2">
            <AlertDialogCancel className="btn-bp h-11 px-5 text-sm font-semibold">
              Keep job
            </AlertDialogCancel>
            <AlertDialogAction
              className="btn-bp h-11 rounded-full px-5 text-sm font-bold text-[#E84393]"
              onClick={() => {
                if (cancelTarget) void patchStatus(cancelTarget, "cancelled");
              }}
            >
              Cancel job
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardShell>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* Today's Jobs — clay job cards with a status stepper                */
/* ════════════════════════════════════════════════════════════════ */

function TodayJobCard({
  booking,
  pending,
  isNew,
  onAdvance,
  onCancel,
}: {
  booking: StaffBooking;
  pending: boolean;
  isNew: boolean;
  onAdvance: (booking: StaffBooking, status: BookingStatus) => void;
  onCancel: (booking: StaffBooking) => void;
}) {
  const advance = ADVANCE[booking.status];
  const cancellable =
    booking.status === "confirmed" || booking.status === "in_progress";

  return (
    <article
      className="clay-card hover-lift relative flex flex-col p-5 sm:p-6"
      aria-label={`Job ${booking.reference}, ${booking.serviceName}, ${booking.timeSlotLabel}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <p className="kicker text-off-blue">Arrival window · today</p>
          <p className="mt-1 font-display text-[1.7rem] font-bold leading-none text-ink">
            {booking.timeSlotLabel}
          </p>
          <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-ink">
            {booking.serviceName}
          </h3>
        </div>
        <div className="flex items-center gap-2 sm:flex-col sm:items-end">
          <StatusPill status={booking.status} />
          <span className="inr-tag px-3 py-1 font-mono-hc text-sm font-semibold text-ink">
            {formatInrPrice(booking.price)}
          </span>
          {isNew ? <NewBadge /> : null}
        </div>
      </div>

      {/* Customer contact block */}
      <div className="neu-pressed mt-4 space-y-1.5 rounded-2xl border border-white/55 bg-[#E6EEF8] p-3.5 text-sm">
        <p className="flex items-center gap-2.5 font-semibold text-ink">
          <UserRound className="size-4 shrink-0 text-brand" aria-hidden="true" />
          {booking.customerName}
        </p>
        <p className="flex items-center gap-2.5 text-off-blue">
          <Phone className="size-4 shrink-0 text-brand/70" aria-hidden="true" />
          <a
            href={telHref(booking.phone)}
            className="font-semibold text-brand hover:underline"
          >
            {booking.phone}
          </a>
        </p>
        <p className="flex items-center gap-2.5 text-off-blue">
          <Mail className="size-4 shrink-0 text-brand/70" aria-hidden="true" />
          <a
            href={`mailto:${booking.email}`}
            className="truncate hover:text-ink hover:underline"
          >
            {booking.email}
          </a>
        </p>
        <p className="flex items-center gap-2.5 text-off-blue">
          <MapPin className="size-4 shrink-0 text-brand/70" aria-hidden="true" />
          <span className="truncate">
            {booking.address ? `${booking.address} · ` : ""}
            {booking.postalCode}
          </span>
        </p>
      </div>

      {/* Stepper + actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <StatusStepper status={booking.status} />
        <div className="flex flex-wrap items-center gap-2">
          {advance ? (
            <button
              type="button"
              onClick={() => onAdvance(booking, advance.next)}
              disabled={pending}
              className="btn-bp-solid h-11 px-5 text-sm font-bold"
            >
              {pending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <advance.icon className="size-4" aria-hidden="true" />
              )}
              {pending ? "Updating…" : advance.label}
            </button>
          ) : null}

          {booking.status === "completed" ? (
            <span className="glass-chip inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-bold text-[#00A8E8]">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Job completed — nicely done
            </span>
          ) : null}

          {booking.status === "cancelled" ? (
            <button
              type="button"
              onClick={() => onAdvance(booking, "confirmed")}
              disabled={pending}
              className="btn-bp inline-flex h-11 items-center gap-2 px-4 text-xs font-bold text-[#4A6CF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60 disabled:opacity-60"
            >
              <Undo2 className="size-4" aria-hidden="true" />
              Restore booking
            </button>
          ) : null}

          {cancellable ? (
            <button
              type="button"
              onClick={() => onCancel(booking)}
              disabled={pending}
              className="btn-bp inline-flex h-11 items-center gap-2 px-4 text-xs font-bold !text-[#E84393] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60 disabled:opacity-60"
            >
              <Ban className="size-4" aria-hidden="true" />
              Cancel
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-3 font-mono-hc text-[10px] tracking-[0.18em] text-off-blue/70">
        {booking.reference}
      </p>
    </article>
  );
}

function StatusStepper({ status }: { status: BookingStatus }) {
  if (status === "cancelled") {
    return (
      <p className="flex items-center gap-2 text-xs font-bold text-[#E84393]">
        <Ban className="size-4 shrink-0" aria-hidden="true" />
        Cancelled — window released
      </p>
    );
  }
  const current = stepIndex(status);
  return (
    <ol className="flex items-center gap-1.5" aria-hidden="true">
      {STEPS.map((label, i) => (
        <Fragment key={label}>
          {i > 0 ? (
            <li
              className={cn(
                "h-1 w-3 rounded-full sm:w-5",
                i <= current
                  ? "bg-gradient-to-r from-[#8E44AD] to-[#4A6CF7]"
                  : "neu-track",
              )}
            />
          ) : null}
          <li className="flex items-center gap-1.5">
            <span
              className={cn(
                "size-2.5 shrink-0 rounded-full",
                i <= current
                  ? "bg-gradient-to-b from-[#8E44AD] to-[#4A6CF7] shadow-[0_0_8px_rgb(74_108_247/0.45)]"
                  : "neu-track",
              )}
            />
            <span
              className={cn(
                "text-[10px] font-bold uppercase tracking-wide",
                i <= current ? "text-ink" : "text-off-blue/60",
              )}
            >
              {label}
            </span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

function EmptyToday() {
  return (
    <div className="clay-card flex flex-col items-center gap-4 p-10 text-center sm:p-14">
      <span className="neu-pressed flex size-16 items-center justify-center rounded-3xl bg-[#E6EEF8] text-[#F5A623]">
        <Coffee className="size-7" aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-display text-lg font-bold text-ink">
          No jobs scheduled for today — enjoy the calm.
        </h3>
        <p className="mt-1.5 text-sm text-off-blue">
          New bookings appear here the moment a customer reserves a window.
        </p>
      </div>
    </div>
  );
}

function JobCardSkeleton() {
  return (
    <div className="clay-card flex flex-col p-5 sm:p-6" aria-hidden="true">
      <div className="flex items-start justify-between gap-4">
        <div className="w-full space-y-2.5">
          <Skeleton className="h-3 w-28 rounded-full" />
          <Skeleton className="h-8 w-32 rounded-xl" />
          <Skeleton className="h-4 w-48 rounded-full" />
        </div>
        <Skeleton className="h-7 w-24 shrink-0 rounded-full" />
      </div>
      <Skeleton className="mt-4 h-28 w-full rounded-2xl" />
      <Skeleton className="mt-4 h-11 w-full rounded-full" />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════ */
/* All Bookings — search + status chips + compact rows                */
/* ════════════════════════════════════════════════════════════════ */

function AllBookings({
  bookings,
  loading,
  pendingRef,
  flashRef,
  onAdvance,
  onCancel,
}: {
  bookings: StaffBooking[];
  loading: boolean;
  pendingRef: string | null;
  flashRef: string | null;
  onAdvance: (booking: StaffBooking, status: BookingStatus) => void;
  onCancel: (booking: StaffBooking) => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return bookings.filter((booking) => {
      if (statusFilter !== "all" && booking.status !== statusFilter) return false;
      if (!needle) return true;
      return (
        booking.reference.toLowerCase().includes(needle) ||
        booking.customerName.toLowerCase().includes(needle) ||
        booking.serviceName.toLowerCase().includes(needle)
      );
    });
  }, [bookings, query, statusFilter]);

  const countFor = (key: "all" | BookingStatus) =>
    key === "all"
      ? bookings.length
      : bookings.filter((b) => b.status === key).length;

  const filtersActive = query.trim() !== "" || statusFilter !== "all";

  return (
    <div className="space-y-4">
      {/* Search + status chips */}
      <div className="flex flex-col gap-3">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-off-blue/60"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reference, customer or service…"
            aria-label="Search bookings by reference, customer or service"
            className="h-11 pl-11 pr-4 text-sm text-ink"
          />
        </div>
        <div
          className="scrollbar-slim -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          role="group"
          aria-label="Filter bookings by status"
        >
          {STATUS_FILTERS.map((chip) => {
            const active = statusFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setStatusFilter(chip.key)}
                aria-pressed={active}
                className={cn(
                  "flex h-11 shrink-0 items-center gap-2 rounded-full bg-clay px-4 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60",
                  active
                    ? "neu-pressed text-brand"
                    : "neu-raised neu-press text-off-blue hover:text-ink",
                )}
              >
                {chip.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    active
                      ? "bg-[#DCE6F4] text-[#4A6CF7]"
                      : "bg-[#DCE6F4] text-[#8FA0B5]",
                  )}
                >
                  {countFor(chip.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rows */}
      {loading ? (
        <div className="space-y-2.5">
          {Array.from({ length: 6 }, (_, i) => (
            <RowSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="clay-card flex flex-col items-center gap-4 p-8 text-center sm:p-10">
          <span className="neu-pressed flex size-14 items-center justify-center rounded-2xl bg-[#E6EEF8] text-[#4A6CF7]">
            <Inbox className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              {bookings.length === 0
                ? "No bookings yet — the calendar is wide open."
                : "No bookings match your filters."}
            </h3>
            <p className="mt-1 text-sm text-off-blue">
              {bookings.length === 0
                ? "The moment a customer reserves a window it lands here, live."
                : "Try a different search or clear the status filter."}
            </p>
          </div>
          {filtersActive ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setStatusFilter("all");
              }}
              className="btn-bp h-11 px-6 text-sm font-semibold"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : (
        <div
          className="scrollbar-slim max-h-[560px] space-y-2.5 overflow-y-auto pb-1 pr-0.5"
          data-scrollable
          aria-label="All bookings, newest first"
        >
          {filtered.map((booking) => (
            <BookingRow
              key={booking.reference}
              booking={booking}
              pending={pendingRef === booking.reference}
              isNew={flashRef === booking.reference}
              onAdvance={onAdvance}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BookingRow({
  booking,
  pending,
  isNew,
  onAdvance,
  onCancel,
}: {
  booking: StaffBooking;
  pending: boolean;
  isNew: boolean;
  onAdvance: (booking: StaffBooking, status: BookingStatus) => void;
  onCancel: (booking: StaffBooking) => void;
}) {
  const cancellable =
    booking.status === "confirmed" || booking.status === "in_progress";

  return (
    <article className="glass-chip flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl p-4">
      <div className="min-w-0 flex-1 basis-52">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-sm font-bold text-ink">
            {booking.serviceName}
          </h3>
          {isNew ? <NewBadge /> : null}
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-off-blue">
          <span className="font-semibold text-ink">{booking.customerName}</span>
          <span aria-hidden="true">·</span>
          <span>{formatDateKey(booking.date)}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold">{booking.timeSlotLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-hc text-[10px] tracking-[0.14em]">
            {booking.reference}
          </span>
        </p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="inr-tag px-2.5 py-1 font-mono-hc text-xs font-semibold text-ink">
          {formatInrPrice(booking.price)}
        </span>
        <StatusPill status={booking.status} />
        <RowActions
          booking={booking}
          pending={pending}
          cancellable={cancellable}
          onAdvance={onAdvance}
          onCancel={onCancel}
        />
      </div>
    </article>
  );
}

function RowActions({
  booking,
  pending,
  cancellable,
  onAdvance,
  onCancel,
}: {
  booking: StaffBooking;
  pending: boolean;
  cancellable: boolean;
  onAdvance: (booking: StaffBooking, status: BookingStatus) => void;
  onCancel: (booking: StaffBooking) => void;
}) {
  const advance = ADVANCE[booking.status];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          disabled={pending}
          aria-label={`Actions for booking ${booking.reference}`}
          className="neu-press flex size-11 shrink-0 items-center justify-center rounded-full bg-clay text-off-blue transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60 disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <MoreHorizontal className="size-4" aria-hidden="true" />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 rounded-2xl border-line p-1.5"
      >
        <DropdownMenuLabel className="px-2.5 py-1.5 font-mono-hc text-[10px] tracking-[0.16em] text-off-blue">
          {booking.reference}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-line" />
        {advance ? (
          <DropdownMenuItem
            onSelect={() => onAdvance(booking, advance.next)}
            className="h-10 rounded-xl text-sm font-semibold"
          >
            <advance.icon className="size-4 text-brand" />
            {advance.next === "in_progress" ? "Start job" : "Mark completed"}
          </DropdownMenuItem>
        ) : null}
        {booking.status === "cancelled" ? (
          <DropdownMenuItem
            onSelect={() => onAdvance(booking, "confirmed")}
            className="h-10 rounded-xl text-sm font-semibold"
          >
            <Undo2 className="size-4 text-brand" />
            Restore booking
          </DropdownMenuItem>
        ) : null}
        {cancellable ? (
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => onCancel(booking)}
            className="h-10 rounded-xl text-sm font-semibold"
          >
            <Ban className="size-4" />
            Cancel booking…
          </DropdownMenuItem>
        ) : null}
        {booking.status === "completed" ? (
          <p className="px-2.5 py-2 text-xs text-off-blue">
            Job completed — no further actions.
          </p>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RowSkeleton() {
  return (
    <div className="glass-chip flex items-center gap-3 rounded-2xl p-4" aria-hidden="true">
      <Skeleton className="size-11 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3 rounded-full" />
        <Skeleton className="h-3 w-1/2 rounded-full" />
      </div>
      <Skeleton className="h-7 w-24 shrink-0 rounded-full" />
    </div>
  );
}

function StaffDispatchMeter({
  todayJobs,
  allBookings,
}: {
  todayJobs: StaffBooking[];
  allBookings: StaffBooking[];
}) {
  const scope = todayJobs.length > 0 ? todayJobs : allBookings;
  const total = Math.max(1, scope.length);
  const completed = scope.filter((b) => b.status === "completed").length;
  const confirmed = scope.filter((b) => b.status === "confirmed").length;
  const inProgress = scope.filter((b) => b.status === "in_progress").length;
  const cancelled = scope.filter((b) => b.status === "cancelled").length;
  const completionPct = Math.round((completed / total) * 100);

  return (
    <section
      aria-label="Dispatch progress overview"
      className="clay-card mb-6 flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex items-center gap-4">
        <NeumorphicProgressRing
          value={completionPct}
          size={92}
          strokeWidth={8}
          label={`${completionPct}%`}
          sublabel="Done"
        />
        <div>
          <p className="kicker">
            {todayJobs.length > 0 ? "Today's dispatch" : "Overall dispatch"}
          </p>
          <h2 className="mt-1 font-display text-lg font-bold text-[#5A6B82]">
            {completed} of {scope.length} completed
          </h2>
          <p className="mt-0.5 text-xs text-[#8FA0B5]">
            Live queue velocity across field teams
          </p>
        </div>
      </div>

      <div className="grid flex-1 gap-3 sm:grid-cols-3">
        <NeumorphicMetricBar
          label="Confirmed"
          valueLabel={`${confirmed}`}
          percent={(confirmed / total) * 100}
          tone="relax"
        />
        <NeumorphicMetricBar
          label="In Progress"
          valueLabel={`${inProgress}`}
          percent={(inProgress / total) * 100}
          tone="strength"
        />
        <NeumorphicMetricBar
          label="Cancelled"
          valueLabel={`${cancelled}`}
          percent={(cancelled / total) * 100}
          tone="stretch"
        />
      </div>
    </section>
  );
}
