"use client";

/**
 * HomeCarey — notebook page 1 · "My Bookings".
 * The customer's booking history on ruled paper: reference, service, date,
 * arrival window, ₹ price, status pill and the "First visit ₹200" tag.
 */

import { AlertCircle, CalendarCheck, NotebookPen, RefreshCw } from "lucide-react";

import type { MyBooking } from "@/lib/auth-types";
import { FIRST_BOOKING_INR, formatInr } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { PageFrame } from "@/components/customer/pages/page-frame";
import { StatusPill } from "@/components/customer/pages/status-pill";
import { prettyDate } from "@/components/customer/notebook-utils";
import {
  NeumorphicMetricBar,
  NeumorphicProgressRing,
} from "@/components/ui/neumorphic-ring";

export function BookingsPage({
  index,
  pageCount,
  bookings,
  loading,
  error,
  refreshing,
  onRefresh,
  onGoToBook,
}: {
  index: number;
  pageCount: number;
  bookings: MyBooking[] | null;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  onRefresh: () => void;
  onGoToBook: () => void;
}) {
  return (
    <PageFrame
      index={index}
      pageCount={pageCount}
      title="My Bookings"
      hint="Your visits"
      titleIcon={<CalendarCheck className="size-5 shrink-0 text-brand" aria-hidden="true" />}
      onRefresh={onRefresh}
      refreshing={refreshing}
    >
      {loading ? (
        <ul className="space-y-3" aria-live="polite" aria-busy="true">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className="shimmer-bg h-[5.25rem] rounded-2xl" />
          ))}
        </ul>
      ) : error ? (
        <div
          role="alert"
          className="neu-pressed flex flex-col items-start gap-3 rounded-2xl border border-[#E84393]/35 bg-[#E6EEF8] p-4"
        >
          <p className="flex items-center gap-2 text-sm font-medium text-destructive">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
          <Button size="sm" variant="outline" onClick={onRefresh} className="btn-bp">
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Retry
          </Button>
        </div>
      ) : !bookings || bookings.length === 0 ? (
        <div className="neu-pressed mt-2 rounded-2xl border border-white/60 bg-[#E6EEF8] p-6 text-center">
          <NotebookPen className="mx-auto size-9 text-brand" aria-hidden="true" />
          <p className="mx-auto mt-3 max-w-[26ch] font-hand text-[1.45rem] leading-snug text-ink">
            Nothing booked yet — turn the page to book your first visit for ₹200!
          </p>
          <Button onClick={onGoToBook} className="btn-bp-solid mt-4 h-11 rounded-full px-6">
            Book your first visit
          </Button>
          <p className="mt-3 text-[11px] text-off-blue">
            Scroll, swipe or press ↓ to turn to page 2
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <CustomerCareSummary bookings={bookings} />
          <ul className="space-y-3">
            {bookings.map((booking) => (
              <li
                key={booking.reference}
                className="neu-raised hover-lift flex items-stretch gap-3 rounded-2xl border border-white/70 bg-[#E6EEF8] p-3.5 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-display text-[15px] font-bold leading-snug text-ink">
                      {booking.serviceName}
                    </span>
                    {booking.isFirstBooking ? (
                      <span className="role-chip bg-[#E6EEF8] px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#F5A623]">
                        First visit · {formatInr(FIRST_BOOKING_INR)}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs text-off-blue">
                    {prettyDate(booking.date)} · {booking.timeSlotLabel} arrival
                  </p>
                  <p className="glass-chip font-mono-hc w-fit rounded-full px-2 py-0.5 text-[11px] tracking-wide text-off-blue/80">
                    {booking.reference}
                  </p>
                </div>
                <div className="flex flex-row items-center gap-2 self-center sm:flex-col sm:items-end">
                  <span className="inr-tag px-2.5 py-1 text-sm font-bold font-mono-hc">
                    {formatInr(booking.price)}
                  </span>
                  <StatusPill status={booking.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PageFrame>
  );
}

function CustomerCareSummary({ bookings }: { bookings: MyBooking[] }) {
  const total = Math.max(1, bookings.length);
  const completed = bookings.filter((b) => b.status === "completed").length;
  const confirmed = bookings.filter((b) => b.status === "confirmed").length;
  const inProgress = bookings.filter((b) => b.status === "in_progress").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;
  const pct = Math.round((completed / total) * 100);

  return (
    <div className="neu-card flex flex-col gap-3.5 rounded-2xl p-3.5 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <NeumorphicProgressRing
          value={pct}
          size={64}
          strokeWidth={6}
          label={`${pct}%`}
        />
        <div className="min-w-0">
          <p className="kicker">Care completion</p>
          <p className="font-display text-sm font-bold text-[#5A6B82]">
            {completed} of {bookings.length} completed
          </p>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        <NeumorphicMetricBar
          label="Confirmed"
          valueLabel={`${confirmed}`}
          percent={(confirmed / total) * 100}
          tone="relax"
        />
        <NeumorphicMetricBar
          label="Active"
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
    </div>
  );
}
