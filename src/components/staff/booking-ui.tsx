"use client";

/**
 * HomeCarey — shared booking-console atoms (Task T7).
 *
 * Tiny shared surface used by BOTH the staff console (src/components/staff)
 * and the admin command center (src/components/admin). Both directories are
 * owned by T7, so this module lives here instead of a global lib — do not
 * import it from marketing-site components.
 */
import {
  AlertTriangle,
  CalendarCheck2,
  CheckCircle2,
  Hammer,
  RotateCw,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import {
  BOOKING_STATUS_LABEL,
  type BookingStatus,
  type StaffBooking,
} from "@/lib/auth-types";
import { cn } from "@/lib/utils";

/* ── Date / contact helpers (local-time safe) ─────────────────── */

/** Today's date as a local "YYYY-MM-DD" key (matches the API date format). */
export function localTodayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** "2026-10-18" → "Sat, 18 Oct" (parsed locally — no timezone drift). */
export function formatDateKey(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  if (!year || !month || !day) return dateKey;
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** ISO timestamp → "17 Oct 2026" (createdAt / joinedAt display). */
export function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Phone string → tel: href (keeps leading +, strips decorative spaces). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** Newest-first ordering by createdAt. */
export function sortBookingsNewest(
  bookings: StaffBooking[],
): StaffBooking[] {
  return [...bookings].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0,
  );
}

/* ── Status pill (pastel clay, readable dark text) ────────────── */

const BOOKING_STATUS_PILL: Record<BookingStatus, { chip: string; icon: LucideIcon }> = {
  confirmed: { chip: "bg-[#E6EEF8] text-[#00A8E8]", icon: CalendarCheck2 },
  in_progress: { chip: "bg-[#E6EEF8] text-[#F5A623]", icon: Hammer },
  completed: { chip: "bg-[#E6EEF8] text-[#4A6CF7]", icon: CheckCircle2 },
  cancelled: { chip: "bg-[#E6EEF8] text-[#E84393]", icon: XCircle },
};

export function StatusPill({
  status,
  className,
}: {
  status: BookingStatus;
  className?: string;
}) {
  const { chip, icon: Icon } = BOOKING_STATUS_PILL[status];
  return (
    <span
      className={cn(
        "role-chip inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px]",
        chip,
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {BOOKING_STATUS_LABEL[status]}
    </span>
  );
}

/* ── Live / refresh / error chrome ────────────────────────────── */

/** Water-mint pulse "live" chip — matches the booking grid's LIVE badge language. */
export function LiveChip({ label }: { label: string }) {
  return (
    <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-bold tracking-wide text-ink">
      <span
        className="animate-pulse-dot size-2 shrink-0 rounded-full bg-leaf"
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

/** Neumorphic round refresh button (44px target, icon spins while loading). */
export function RefreshButton({
  spinning,
  onClick,
  label,
}: {
  spinning: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={spinning}
      aria-label={label}
      className="neu-raised neu-press flex size-11 shrink-0 items-center justify-center rounded-full bg-clay text-off-blue transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60 disabled:opacity-60"
    >
      <RotateCw
        className={cn("size-4", spinning && "animate-spin")}
        aria-hidden="true"
      />
    </button>
  );
}

/** Frosted-glass error state with a rose water tint and a leather retry button. */
export function ErrorCard({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="neu-card relative flex flex-col items-center gap-4 overflow-hidden rounded-[1.75rem] border border-[#E84393]/25 bg-[#E6EEF8] p-8 text-center sm:p-10"
      role="alert"
    >
      <span className="neu-pressed relative flex size-14 items-center justify-center rounded-2xl bg-[#E6EEF8] text-[#E84393]">
        <AlertTriangle className="size-6" aria-hidden="true" />
      </span>
      <div className="relative max-w-md">
        <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-off-blue">{message}</p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="btn-bp relative h-11 px-7 text-sm font-semibold"
      >
        Try again
      </button>
    </div>
  );
}

/** Transient "NEW" badge shown on bookings that just arrived live. */
export function NewBadge() {
  return (
    <span className="glass-dark motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-widest">
      NEW
    </span>
  );
}
