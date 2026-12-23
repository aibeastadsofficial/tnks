/**
 * HomeCarey — DB row → API contract mappers for booking surfaces.
 * Keeps /api/bookings/mine, /api/bookings/staff and /api/admin/stats in
 * lockstep with the shared shapes in src/lib/auth-types.ts.
 */
import type { Booking } from "@prisma/client";

import type { BookingStatus, MyBooking, StaffBooking } from "@/lib/auth-types";

const BOOKING_STATUSES: readonly BookingStatus[] = [
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
];

/** Safe cast with fallback — the DB stores status as a plain string. */
export function toBookingStatus(value: string): BookingStatus {
  return (BOOKING_STATUSES as readonly string[]).includes(value)
    ? (value as BookingStatus)
    : "confirmed";
}

/** Booking row → MyBooking (customer dashboard view). */
export function toMyBooking(row: Booking): MyBooking {
  return {
    reference: row.reference,
    serviceId: row.serviceId,
    serviceName: row.serviceName,
    date: row.date,
    timeSlot: row.timeSlot,
    timeSlotLabel: row.timeSlotLabel,
    price: row.price,
    status: toBookingStatus(row.status),
    isFirstBooking: row.isFirstBooking,
    createdAt: row.createdAt.toISOString(),
  };
}

/** Booking row → StaffBooking (staff / admin operations view). */
export function toStaffBooking(row: Booking): StaffBooking {
  return {
    ...toMyBooking(row),
    customerName: row.customerName,
    email: row.email,
    phone: row.phone,
    postalCode: row.postalCode,
    address: row.address,
  };
}

/** Local calendar date as YYYY-MM-DD (no UTC shifting). */
export function localDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
