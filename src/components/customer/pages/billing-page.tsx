"use client";

/**
 * HomeCarey — notebook page 3 · "Billing & Prices".
 * The flat Indian tariff on big clay cards (₹200 first visit / ₹300 after,
 * every service) + the customer's payment history from their bookings.
 */

import {
  AlertCircle,
  IndianRupee,
  ReceiptText,
  RefreshCw,
  Repeat,
} from "lucide-react";

import type { MyBooking } from "@/lib/auth-types";
import { FIRST_BOOKING_INR, REPEAT_BOOKING_INR, formatInr } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { PageFrame } from "@/components/customer/pages/page-frame";
import { StatusPill } from "@/components/customer/pages/status-pill";
import { prettyDate } from "@/components/customer/notebook-utils";

export function BillingPage({
  index,
  pageCount,
  bookings,
  loading,
  error,
  refreshing,
  onRefresh,
}: {
  index: number;
  pageCount: number;
  bookings: MyBooking[] | null;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  return (
    <PageFrame
      index={index}
      pageCount={pageCount}
      title="Billing & Prices"
      hint="Tariff & payments"
      titleIcon={<ReceiptText className="size-5 shrink-0 text-brand" aria-hidden="true" />}
      onRefresh={onRefresh}
      refreshing={refreshing}
    >
      {/* ── The tariff (neumorphic totals cards) ── */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="clay-panel p-5">
          <span className="neu-pressed grid size-11 place-items-center rounded-2xl bg-[#E6EEF8] text-[#F5A623]">
            <IndianRupee className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 font-display text-4xl font-bold leading-none text-ink">
            {formatInr(FIRST_BOOKING_INR)}
          </p>
          <p className="kicker mt-1.5 text-off-blue">First booking</p>
          <p className="mt-2 text-xs leading-relaxed text-off-blue">
            Your first HomeCarey visit — any service, any day. One flat fee, fixed
            upfront.
          </p>
        </div>
        <div className="clay-panel p-5">
          <span className="neu-pressed grid size-11 place-items-center rounded-2xl bg-[#E6EEF8] text-[#00A8E8]">
            <Repeat className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 font-display text-4xl font-bold leading-none text-ink">
            {formatInr(REPEAT_BOOKING_INR)}
          </p>
          <p className="kicker mt-1.5 text-off-blue">Every visit after</p>
          <p className="mt-2 text-xs leading-relaxed text-off-blue">
            All return visits across the whole catalogue — same simple tariff, no
            hidden surcharges.
          </p>
        </div>
      </div>
      <p className="neu-pressed mt-3 rounded-2xl border border-white/60 bg-[#E6EEF8] px-4 py-3 text-center text-[11px] leading-relaxed text-[#8FA0B5]">
        Applies to every service — HVAC, electrical, plumbing, sanitization,
        millwork and aquatics. Pay after the visit; your price is locked the moment
        you book.
      </p>

      {/* ── Payment history ── */}
      <h4 className="kicker mt-6 text-off-blue">Payment history</h4>
      {loading ? (
        <ul className="mt-3 space-y-2" aria-live="polite" aria-busy="true">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className="shimmer-bg h-14 rounded-2xl" />
          ))}
        </ul>
      ) : error ? (
        <div
          role="alert"
          className="neu-pressed mt-3 flex flex-col items-start gap-3 rounded-2xl border border-[#E84393]/35 bg-[#E6EEF8] p-4"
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
        <p className="neu-pressed mt-3 rounded-2xl border border-white/60 bg-[#E6EEF8] px-4 py-6 text-center font-hand text-xl leading-snug text-[#5A6B82]">
          No payments yet — your first visit will be {formatInr(FIRST_BOOKING_INR)}.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {bookings.map((booking) => (
            <li
              key={booking.reference}
              className="glass-chip flex items-center gap-3 rounded-2xl px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-bold text-ink">
                  {booking.serviceName}
                </p>
                <p className="text-[11px] text-off-blue">
                  {prettyDate(booking.date)} · {booking.timeSlotLabel}
                </p>
              </div>
              <StatusPill status={booking.status} />
              <span className="inr-tag shrink-0 px-2.5 py-1 text-sm font-bold font-mono-hc">
                {formatInr(booking.price)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </PageFrame>
  );
}
