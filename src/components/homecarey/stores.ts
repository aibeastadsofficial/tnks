"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/** Global control for the booking flow dialog (opened from nav / hero / service cards). */
interface BookingIntent {
  serviceId?: string;
  postal?: string;
}

interface BookingUIState {
  open: boolean;
  intent: BookingIntent;
  openBooking: (intent?: BookingIntent) => void;
  closeBooking: () => void;
}

export const useBookingUI = create<BookingUIState>((set) => ({
  open: false,
  intent: {},
  openBooking: (intent = {}) => set({ open: true, intent }),
  closeBooking: () => set({ open: false, intent: {} }),
}));

/** Saved (bookmarked) services + "saved only" filter, persisted to localStorage. */
interface SavedState {
  saved: string[];
  filterActive: boolean;
  toggle: (id: string) => void;
  toggleFilter: () => void;
  clearFilter: () => void;
}

export const useSaved = create<SavedState>()(
  persist(
    (set) => ({
      saved: [],
      filterActive: false,
      toggle: (id) =>
        set((s) => ({
          saved: s.saved.includes(id)
            ? s.saved.filter((x) => x !== id)
            : [...s.saved, id],
        })),
      toggleFilter: () => set((s) => ({ filterActive: !s.filterActive })),
      clearFilter: () => set({ filterActive: false }),
    }),
    { name: "homecarey-saved" }
  )
);
