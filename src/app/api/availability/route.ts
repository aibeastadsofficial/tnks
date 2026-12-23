import type { NextRequest } from "next/server";

import { db } from "@/lib/db";
import { DATE_WINDOW_ERROR, bookingDateSchema } from "@/lib/api-validation";
import { TIME_SLOTS } from "@/lib/services-data";
import { resolveService } from "@/lib/services";

export const dynamic = "force-dynamic";

const SERVICE_ERROR = "Please select a valid service.";
const DB_ERROR = "Unable to load availability right now. Please try again.";

interface SlotView {
  id: string;
  label: string;
  status: "available" | "reserved";
  capacity: number;
  booked: number;
}

/**
 * GET /api/availability?date=YYYY-MM-DD[&serviceId=<id|slug|static-<slug>>]
 *
 * REAL availability from the database — the SlotState / Booking tables are the
 * source of truth. When `serviceId` is omitted the response falls back to an
 * aggregate, any-service view (a slot is reserved if ANY confirmed booking
 * exists for that date + time slot).
 */
export async function GET(request: NextRequest) {
  const rawDate = request.nextUrl.searchParams.get("date") ?? "";
  const parsed = bookingDateSchema.safeParse(rawDate);
  if (!parsed.success) {
    return Response.json({ ok: false, error: DATE_WINDOW_ERROR }, { status: 400 });
  }
  const date = parsed.data;

  const requestedServiceId = request.nextUrl.searchParams.get("serviceId")?.trim() ?? "";
  let serviceId: string | null = null;
  if (requestedServiceId) {
    const service = await resolveService(requestedServiceId);
    if (!service) {
      return Response.json({ ok: false, error: SERVICE_ERROR }, { status: 400 });
    }
    serviceId = service.id;
  }

  try {
    const slotIds = TIME_SLOTS.map((slot) => slot.id);

    // Confirmed bookings mark their arrival window as reserved.
    const bookings = await db.booking.findMany({
      where: {
        date,
        status: "confirmed",
        timeSlot: { in: slotIds },
        ...(serviceId ? { serviceId } : {}),
      },
      select: { timeSlot: true },
    });
    const bookedSlots = new Set(bookings.map((booking) => booking.timeSlot));

    // SlotState carries the capacity / booked counters maintained by the atomic
    // booking guard. In aggregate mode (no serviceId) counters are summed across
    // services; per-service mode reads the single row for that service.
    const slotStates = await db.slotState.findMany({
      where: {
        date,
        timeSlot: { in: slotIds },
        ...(serviceId ? { serviceId } : {}),
      },
      select: { timeSlot: true, capacity: true, bookedCount: true },
    });
    const capacityBySlot = new Map<string, number>();
    const bookedBySlot = new Map<string, number>();
    for (const state of slotStates) {
      capacityBySlot.set(
        state.timeSlot,
        (capacityBySlot.get(state.timeSlot) ?? 0) + state.capacity,
      );
      bookedBySlot.set(
        state.timeSlot,
        (bookedBySlot.get(state.timeSlot) ?? 0) + state.bookedCount,
      );
    }

    const slots: SlotView[] = TIME_SLOTS.map((slot) => {
      const capacity = capacityBySlot.get(slot.id) ?? 1;
      const booked = bookedBySlot.get(slot.id) ?? 0;
      const reserved = bookedSlots.has(slot.id) || booked >= capacity;
      return {
        id: slot.id,
        label: slot.label,
        status: reserved ? ("reserved" as const) : ("available" as const),
        capacity,
        booked: Math.min(booked, capacity),
      };
    });

    return Response.json({ ok: true, date, serviceId, slots });
  } catch (error) {
    console.warn("[api/availability] DB offline, returning available default slots:", error);
    const slots = TIME_SLOTS.map((slot) => ({
      id: slot.id,
      label: slot.label,
      status: "available" as const,
      capacity: 1,
      booked: 0,
    }));
    return Response.json({ ok: true, date, serviceId, slots }, { status: 200 });
  }
}
