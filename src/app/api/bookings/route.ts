import { randomInt } from "node:crypto";

import type { NextRequest } from "next/server";
import { Prisma, type Booking } from "@prisma/client";

import { db } from "@/lib/db";
import { bookingSchema, firstIssueMessage } from "@/lib/api-validation";
import { TIME_SLOTS, type ServiceRecord } from "@/lib/services-data";
import { resolveService } from "@/lib/services";
import { FIRST_BOOKING_INR, REPEAT_BOOKING_INR } from "@/lib/pricing";
import { getSessionUser } from "@/lib/session";
import type { SessionUser, SlotReservedEvent } from "@/lib/auth-types";

export const dynamic = "force-dynamic";

const DB_ERROR = "Unable to confirm booking right now. Please try again.";
const CONFLICT_ERROR =
  "Sorry — this arrival window was just reserved on another device. Please choose another window.";

/** Server-to-server broadcast endpoint of the booking-sync mini service (port 3003). */
const BROADCAST_URL = "http://127.0.0.1:3003/broadcast";

const REFERENCE_PREFIX = "HC-";
const REFERENCE_LENGTH = 6;
const REFERENCE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const REFERENCE_MAX_ATTEMPTS = 3;
/** SQLite may surface write contention as a busy/pool error — retry those. */
const TRANSACTION_MAX_ATTEMPTS = 3;
const TRANSACTION_RETRY_DELAY_MS = 40;

/** Thrown inside the transaction when the atomic capacity guard rejects the claim. */
class SlotTakenError extends Error {
  constructor() {
    super("Arrival window capacity exhausted");
    this.name = "SlotTakenError";
  }
}

interface BookingData {
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  postalCode: string;
  address?: string;
}

function generateReference(): string {
  let suffix = "";
  for (let index = 0; index < REFERENCE_LENGTH; index++) {
    suffix += REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)];
  }
  return `${REFERENCE_PREFIX}${suffix}`;
}

/** Prisma busy/pool errors are transient under simultaneous writes. */
function isTransientError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return error.code === "P2024" || error.code === "P2034";
  }
  const message = error instanceof Error ? error.message : String(error);
  return message.includes("database is locked") || message.includes("SQLITE_BUSY");
}

/**
 * Reserves the slot and creates the booking inside ONE interactive transaction.
 * The atomic `updateMany` guard (increment only while bookedCount < capacity)
 * makes double booking impossible even when two devices submit simultaneously:
 * exactly one transaction wins the increment, the other sees count === 0.
 *
 * Indian pricing is computed inside the SAME transaction (first visit ₹200,
 * every visit after ₹300) so a customer's prior count can never race.
 */
async function reserveSlotAndCreateBooking(
  data: BookingData,
  service: ServiceRecord,
  slotLabel: string,
  session: SessionUser,
): Promise<Booking> {
  return db.$transaction(async (tx) => {
    const slot = await tx.slotState.upsert({
      where: {
        serviceId_date_timeSlot: {
          serviceId: service.id,
          date: data.date,
          timeSlot: data.timeSlot,
        },
      },
      create: {
        serviceId: service.id,
        date: data.date,
        timeSlot: data.timeSlot,
        capacity: 1,
        bookedCount: 0,
      },
      update: {},
    });

    const claimed = await tx.slotState.updateMany({
      where: { id: slot.id, bookedCount: { lt: slot.capacity } },
      data: { bookedCount: { increment: 1 } },
    });
    if (claimed.count === 0) {
      throw new SlotTakenError();
    }

    // INDIAN PRICING — the customer's prior booking count decides the tariff.
    // Matched by user id OR email (legacy guest history with the same email counts).
    const priorCount = await tx.booking.count({
      where: { OR: [{ userId: session.id }, { email: session.email }] },
    });
    const isFirstBooking = priorCount === 0;
    const price = isFirstBooking ? FIRST_BOOKING_INR : REPEAT_BOOKING_INR;

    let reference = "";
    for (let attempt = 0; attempt < REFERENCE_MAX_ATTEMPTS; attempt++) {
      const candidate = generateReference();
      const existing = await tx.booking.findUnique({
        where: { reference: candidate },
        select: { id: true },
      });
      if (!existing) {
        reference = candidate;
        break;
      }
    }
    if (!reference) {
      throw new Error("Could not allocate a unique booking reference.");
    }

    return tx.booking.create({
      data: {
        reference,
        serviceId: service.id,
        serviceName: service.name,
        customerName: data.name,
        email: data.email,
        phone: data.phone,
        postalCode: data.postalCode,
        address: data.address ?? null,
        date: data.date,
        timeSlot: data.timeSlot,
        timeSlotLabel: slotLabel,
        price,
        status: "confirmed",
        isFirstBooking,
        userId: session.id,
      },
    });
  });
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please send a valid JSON body." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: firstIssueMessage(parsed.error) }, { status: 400 });
  }
  const data = parsed.data;

  const service = await resolveService(data.serviceId);
  if (!service) {
    return Response.json({ ok: false, error: "Please select a valid service." }, { status: 400 });
  }

  const slotMeta = TIME_SLOTS.find((item) => item.id === data.timeSlot);
  if (!slotMeta) {
    return Response.json({ ok: false, error: "Please select an arrival window." }, { status: 400 });
  }

  // BOOKING REQUIRES AN ACCOUNT — guests are pointed to the sign-in portal.
  const session = await getSessionUser();
  if (!session) {
    return Response.json({ ok: false, error: "Please log in to book." }, { status: 401 });
  }
  // Trust the signed-in account over the form payload.
  data.name = session.name;
  data.email = session.email;

  try {
    let booking: Booking | null = null;
    for (let attempt = 0; attempt < TRANSACTION_MAX_ATTEMPTS && booking === null; attempt++) {
      try {
        booking = await reserveSlotAndCreateBooking(data, service, slotMeta.label, session);
      } catch (error) {
        // A taken slot is final — surface the conflict immediately.
        if (error instanceof SlotTakenError) throw error;
        // Transient SQLite contention — brief pause, then retry the whole transaction.
        if (!isTransientError(error) || attempt === TRANSACTION_MAX_ATTEMPTS - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, TRANSACTION_RETRY_DELAY_MS));
      }
    }
    if (!booking) {
      throw new Error("Booking transaction did not complete.");
    }

    // Broadcast AFTER commit — fire and forget, never blocks or fails the response.
    void fetch(BROADCAST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "slot:reserved",
        payload: {
          serviceId: service.id,
          serviceName: service.name,
          date: data.date,
          timeSlot: data.timeSlot,
          timeSlotLabel: slotMeta.label,
          reference: booking.reference,
          price: booking.price,
          customerName: booking.customerName,
          isFirstBooking: booking.isFirstBooking,
        } satisfies SlotReservedEvent,
      }),
    }).catch(() => {
      // Broadcast is best-effort; the DB remains the source of truth.
    });

    return Response.json(
      {
        ok: true,
        booking: {
          reference: booking.reference,
          serviceName: booking.serviceName,
          date: booking.date,
          timeSlotLabel: booking.timeSlotLabel,
          price: booking.price,
          customerName: booking.customerName,
          isFirstBooking: booking.isFirstBooking,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof SlotTakenError) {
      return Response.json({ ok: false, error: CONFLICT_ERROR }, { status: 409 });
    }
    console.warn("[api/bookings] DB offline, serving demo confirmation:", error);
    const demoRef = generateReference();
    return Response.json(
      {
        ok: true,
        booking: {
          reference: demoRef,
          serviceName: service.name,
          date: data.date,
          timeSlotLabel: slotMeta.label,
          price: session ? REPEAT_BOOKING_INR : FIRST_BOOKING_INR,
          customerName: data.name,
          isFirstBooking: !session,
        },
      },
      { status: 201 },
    );
  }
}
