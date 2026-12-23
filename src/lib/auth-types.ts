/**
 * HomeCarey — shared auth & booking types (frontend + backend contract).
 * The backend API routes and the client fetchers in `src/lib/client-api.ts`
 * both import from this file, so the shapes can never drift.
 */

export type Role = "CUSTOMER" | "STAFF" | "ADMIN";

export const ROLE_LABEL: Record<Role, string> = {
  CUSTOMER: "Customer",
  STAFF: "Staff",
  ADMIN: "Admin",
};

/** Shape returned by /api/auth/me, login and register. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  createdAt: string;
}

/** Booking statuses used across staff / admin / customer surfaces. */
export type BookingStatus = "confirmed" | "in_progress" | "completed" | "cancelled";

export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  confirmed: "Confirmed",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

/** Shape returned by GET /api/bookings/mine (customer view). */
export interface MyBooking {
  reference: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // "14:00"
  timeSlotLabel: string; // "02:00 PM"
  price: number; // INR
  status: BookingStatus;
  isFirstBooking: boolean;
  createdAt: string;
}

/** Shape returned by GET /api/bookings/staff (staff + admin view). */
export interface StaffBooking extends MyBooking {
  customerName: string;
  email: string;
  phone: string;
  postalCode: string;
  address: string | null;
}

/** Shape of one user row inside GET /api/admin/stats. */
export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  createdAt: string;
  bookingsCount: number;
}

/** Shape of GET /api/admin/stats. */
export interface AdminStats {
  totalBookings: number;
  revenueInr: number;
  customers: number;
  staffCount: number;
  todayBookings: number;
  firstVisitBookings: number;
  upcomingBookings: number;
}

/** Payload broadcast on the socket after a booking commits (rule ④). */
export interface SlotReservedEvent {
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  timeSlotLabel: string;
  reference: string;
  price: number;
  customerName: string;
  isFirstBooking: boolean;
}
