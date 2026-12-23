/**
 * HomeCarey — Indian pricing rules (single source of truth).
 *
 * Every service follows the same simple tariff:
 *   • FIRST booking for a customer  → ₹200
 *   • Every booking after that      → ₹300
 *
 * The server computes the price inside the booking transaction
 * (POST /api/bookings) — the client only ever *displays* these constants.
 */
export const FIRST_BOOKING_INR = 200;
export const REPEAT_BOOKING_INR = 300;

/** ₹1,200 style formatting (Indian digit grouping). */
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** Short marketing line used across cards, dialogs and dashboards. */
export const PRICING_TAGLINE = "First booking ₹200 · every visit after ₹300";
