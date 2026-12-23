"use client";

/**
 * HomeCarey — booking status pill (water-tinted pastels, used on the bookings
 * page and the payment-history list of the billing page). Colour mapping
 * mirrors the staff console's StatusPill so a status reads the same on every
 * screen: sky = confirmed, butter = in progress, mint = completed, rose =
 * cancelled.
 */

import { BOOKING_STATUS_LABEL, type BookingStatus } from "@/lib/auth-types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<BookingStatus, string> = {
  confirmed: "bg-[#E6EEF8] text-[#00A8E8]",
  in_progress: "bg-[#E6EEF8] text-[#F5A623]",
  completed: "bg-[#E6EEF8] text-[#4A6CF7]",
  cancelled: "bg-[#E6EEF8] text-[#E84393]",
};

export function StatusPill({
  status,
  className,
}: {
  status: BookingStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "role-chip shrink-0 px-2.5 py-1 text-[10px] uppercase tracking-wide",
        STATUS_STYLE[status] ?? STATUS_STYLE.confirmed,
        className,
      )}
    >
      {BOOKING_STATUS_LABEL[status]}
    </span>
  );
}
