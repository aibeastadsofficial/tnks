/**
 * HomeCarey — customer notebook shared helpers (dates + presence types).
 * Local-timezone safe: the booking API expects YYYY-MM-DD calendar dates.
 */

/** Format a Date as a local YYYY-MM-DD string (no UTC drift). */
export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** "Tuesday, April 8" style label for a YYYY-MM-DD string. */
export function prettyDate(iso: string): string {
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** "Apr 8" compact label for history rows. */
export function shortDate(iso: string): string {
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export interface NotebookDay {
  iso: string;
  weekday: string;
  dayNum: number;
  isToday: boolean;
}

/** The next `count` days (starting today) as a booking date strip. */
export function buildDays(count = 7): NotebookDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return {
      iso: toISODate(date),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: date.getDate(),
      isToday: index === 0,
    };
  });
}

/** Socket presence payload shape (booking-sync mini-service). */
export interface PresencePayload {
  clients: number;
}
