/**
 * HomeCarey — shared zod schemas for availability, booking and contact endpoints.
 */
import { z } from "zod";

import { TIME_SLOTS } from "@/lib/services-data";

export const DATE_WINDOW_ERROR = "Please choose a date within the next 14 days.";

const CALENDAR_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DAYS_AHEAD = 14;

/** Local-midnight day index (DST-safe) used for day-difference math. */
function dayNumber(value: Date): number {
  const midnight = new Date(value.getFullYear(), value.getMonth(), value.getDate());
  return Math.floor(midnight.getTime() / 86_400_000);
}

/** Parses YYYY-MM-DD as a local calendar date, rejecting rollovers like 2025-02-30. */
function parseCalendarDate(value: string): Date | null {
  if (!CALENDAR_DATE_PATTERN.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
}

/** Real calendar date, not in the past, at most 14 days ahead. */
export const bookingDateSchema = z
  .string()
  .trim()
  .refine((value) => parseCalendarDate(value) !== null, DATE_WINDOW_ERROR)
  .refine((value) => {
    const chosen = parseCalendarDate(value);
    if (chosen === null) return false;
    const diffDays = dayNumber(chosen) - dayNumber(new Date());
    return diffDays >= 0 && diffDays <= MAX_DAYS_AHEAD;
  }, DATE_WINDOW_ERROR);

export function isTimeSlotId(value: string): boolean {
  return TIME_SLOTS.some((slot) => slot.id === value);
}

export const bookingSchema = z.object({
  serviceId: z.string().min(1, "Please select a service."),
  date: bookingDateSchema,
  timeSlot: z.string().refine(isTimeSlotId, "Please select an arrival window."),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(60, "Name must be 60 characters or fewer."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone numbers must be 20 characters or fewer."),
  postalCode: z
    .string()
    .trim()
    .min(3, "Please enter a valid postal code.")
    .max(10, "Postal codes must be 10 characters or fewer."),
  address: z
    .string()
    .trim()
    .max(200, "Addresses must be 200 characters or fewer.")
    .optional()
    .transform((value) => (value === "" ? undefined : value)),
});

export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name.")
      .max(60, "Name must be 60 characters or fewer."),
    email: z.email("Please enter a valid email address."),
    message: z
      .string()
      .trim()
      .max(1000, "Messages must be 1000 characters or fewer."),
    kind: z.enum(["enquiry", "subscribe"]).default("enquiry"),
  })
  .superRefine((data, ctx) => {
    const min = data.kind === "subscribe" ? 4 : 10;
    if (data.message.length < min) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message: `Please enter a message of at least ${min} characters.`,
      });
    }
  });

export function firstIssueMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Invalid request.";
}

/** Auth: sign-in form. */
export const loginSchema = z.object({
  email: z.email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
});

/** Auth: registration form. Role is ALWAYS assigned by the server (CUSTOMER). */
export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(60, "Name must be 60 characters or fewer."),
  email: z.email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Passwords must be at least 8 characters.")
    .max(72, "Passwords must be 72 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone numbers must be 20 characters or fewer.")
    .optional()
    .transform((value) => (value === "" ? undefined : value)),
});

/** Staff/admin booking status update. */
export const statusPatchSchema = z.object({
  reference: z.string().trim().min(3, "Please provide a booking reference."),
  status: z.enum(["confirmed", "in_progress", "completed", "cancelled"]),
});

/** Normalises an email for lookups/storage (auth routes call this before use). */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
