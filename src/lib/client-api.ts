/**
 * HomeCarey — typed client-side fetchers for the auth + booking APIs.
 * All calls are relative (same origin) and return `{ ok, ... }` envelopes.
 */
import type {
  AdminStats,
  AdminUserRow,
  MyBooking,
  SessionUser,
  StaffBooking,
  BookingStatus,
} from "@/lib/auth-types";

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data: T;
}

async function call<T>(
  url: string,
  init?: RequestInit,
): Promise<ApiResult<T & { error?: string }>> {
  try {
    const response = await fetch(url, {
      ...init,
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    });
    const data = (await response.json().catch(() => ({}))) as T & { error?: string };
    return { ok: response.ok, status: response.status, data };
  } catch {
    return {
      ok: false,
      status: 0,
      data: { error: "Network error — please check your connection." } as T & {
        error?: string;
      },
    };
  }
}

/* ── Auth ─────────────────────────────────────────────────────── */

export function fetchMe() {
  return call<{ user: SessionUser | null }>("/api/auth/me", { method: "GET" });
}

export function loginRequest(email: string, password: string) {
  return call<{ user: SessionUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function registerRequest(
  name: string,
  email: string,
  password: string,
  phone?: string,
) {
  return call<{ user: SessionUser }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, phone }),
  });
}

export function logoutRequest() {
  return call<{ ok: true }>("/api/auth/logout", { method: "POST" });
}

/* ── Bookings ─────────────────────────────────────────────────── */

export function fetchMyBookings() {
  return call<{ bookings: MyBooking[] }>("/api/bookings/mine", { method: "GET" });
}

export function fetchStaffBookings() {
  return call<{ bookings: StaffBooking[] }>("/api/bookings/staff", { method: "GET" });
}

export function patchBookingStatus(reference: string, status: BookingStatus) {
  return call<{ booking: StaffBooking }>("/api/bookings/staff", {
    method: "PATCH",
    body: JSON.stringify({ reference, status }),
  });
}

/* ── Admin ────────────────────────────────────────────────────── */

export function fetchAdminStats() {
  return call<{ stats: AdminStats; users: AdminUserRow[] }>("/api/admin/stats", {
    method: "GET",
  });
}

/* ── Availability + create (guest-compatible, session-aware) ──── */

export interface SlotView {
  id: string;
  label: string;
  status: "available" | "reserved";
  capacity: number;
  booked: number;
}

export function fetchAvailability(date: string, serviceId?: string) {
  const query = new URLSearchParams({ date });
  if (serviceId) query.set("serviceId", serviceId);
  return call<{ date: string; serviceId: string | null; slots: SlotView[] }>(
    `/api/availability?${query.toString()}`,
    { method: "GET" },
  );
}

export interface CreateBookingPayload {
  serviceId: string;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  postalCode: string;
  address?: string;
}

export function createBookingRequest(payload: CreateBookingPayload) {
  return call<{
    booking: {
      reference: string;
      serviceName: string;
      date: string;
      timeSlotLabel: string;
      price: number;
      customerName: string;
      isFirstBooking: boolean;
    };
  }>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
