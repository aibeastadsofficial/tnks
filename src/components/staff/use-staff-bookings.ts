"use client";

/**
 * HomeCarey — booking-operations data hook (Task T7).
 *
 * Shared engine behind the staff console AND the admin command center:
 * fetch → state, silent (live-pulse) + manual (spinner) reloads, status
 * PATCHes that update the list from the server response, and a transient
 * "NEW" reference flash. The socket pulse itself is consumed by each
 * dashboard via useApp().reservedPulse so the two consoles can toast with
 * their own wording.
 */
import { useCallback, useEffect, useRef, useState } from "react";

import { useToast } from "@/hooks/use-toast";
import {
  BOOKING_STATUS_LABEL,
  type BookingStatus,
  type StaffBooking,
} from "@/lib/auth-types";
import { fetchStaffBookings, patchBookingStatus } from "@/lib/client-api";
import { formatInr } from "@/lib/pricing";

const FLASH_MS = 8000;

export interface StaffBookingsApi {
  bookings: StaffBooking[] | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  /** Reference currently being PATCHed (its controls disable + spin). */
  pendingRef: string | null;
  /** Reference that just arrived live (drives the transient NEW badge). */
  flashRef: string | null;
  /** Silent reload — used for live pulses, no spinners. */
  reload: () => Promise<void>;
  /** Manual reload — spins the refresh button. */
  refresh: () => Promise<void>;
  /** PATCH a booking's status and splice the server response into the list. */
  patchStatus: (booking: StaffBooking, status: BookingStatus) => Promise<void>;
  /** Flag a reference as freshly-arrived (NEW badge) for a few seconds. */
  flash: (reference: string) => void;
}

export function useStaffBookings(options?: {
  /** Fetch immediately on mount (admin drives its own combined load). */
  immediate?: boolean;
}): StaffBookingsApi {
  const immediate = options?.immediate !== false;
  const { toast } = useToast();

  const [bookings, setBookings] = useState<StaffBooking[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingRef, setPendingRef] = useState<string | null>(null);
  const [flashRef, setFlashRef] = useState<string | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async (manual: boolean) => {
    /* try/finally guarantees the loading flags always clear, even if a
     * fetch helper ever throws (call() already swallows network errors). */
    try {
      if (manual) setRefreshing(true);
      const result = await fetchStaffBookings();
      if (result.ok) {
        setBookings(result.data.bookings ?? []);
        setError(null);
      } else {
        setError(result.data.error ?? "Could not load bookings.");
      }
    } finally {
      if (manual) setRefreshing(false);
      else setLoading(false);
    }
  }, []);

  const reload = useCallback(() => load(false), [load]);
  const refresh = useCallback(() => load(true), [load]);

  useEffect(() => {
    if (immediate) void reload();
  }, [immediate, reload]);

  /* Flash timer cleanup on unmount. */
  useEffect(() => {
    return () => {
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, []);

  const flash = useCallback((reference: string) => {
    setFlashRef(reference);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlashRef(null), FLASH_MS);
  }, []);

  const patchStatus = useCallback(
    async (booking: StaffBooking, status: BookingStatus) => {
      if (booking.status === status) return;
      setPendingRef(booking.reference);
      const result = await patchBookingStatus(booking.reference, status);
      setPendingRef(null);
      if (result.ok && result.data.booking) {
        const updated = result.data.booking;
        setBookings((prev) =>
          prev
            ? prev.map((b) => (b.reference === updated.reference ? updated : b))
            : prev,
        );
        toast({
          title: `${updated.reference} — ${BOOKING_STATUS_LABEL[updated.status]}`,
          description: `${updated.serviceName} · ${updated.customerName} · ${formatInr(updated.price)}`,
        });
      } else {
        toast({
          title: "Status update failed",
          description:
            result.data.error ?? "Please try again in a moment.",
          variant: "destructive",
        });
        void reload(); // resync — the list may have drifted
      }
    },
    [toast, reload],
  );

  return {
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
  };
}
