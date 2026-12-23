import type { NextRequest } from "next/server";

import { db } from "@/lib/db";
import { firstIssueMessage, statusPatchSchema } from "@/lib/api-validation";
import { toStaffBooking } from "@/lib/booking-mappers";
import { getSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

const FORBIDDEN = { ok: false, error: "Staff access required." } as const;

async function requireStaff(): Promise<Response | null> {
  const session = await getSessionUser();
  if (!session || (session.role !== "STAFF" && session.role !== "ADMIN")) {
    return Response.json(FORBIDDEN, { status: 403 });
  }
  return null;
}

/**
 * GET /api/bookings/staff
 * Every booking in the system (staff + admin operations view).
 */
export async function GET() {
  const denied = await requireStaff();
  if (denied) return denied;

  try {
    const bookings = await db.booking.findMany({
      orderBy: [{ date: "desc" }, { timeSlot: "desc" }],
    });
    return Response.json({ ok: true, bookings: bookings.map(toStaffBooking) }, { status: 200 });
  } catch (error) {
    console.warn("[api/bookings/staff GET] DB offline, serving demo data fallback:", error);
    const { INITIAL_DEMO_BOOKINGS } = await import("@/lib/demo-auth");
    return Response.json({ ok: true, bookings: INITIAL_DEMO_BOOKINGS }, { status: 200 });
  }
}

/**
 * PATCH /api/bookings/staff  { reference, status }
 * Updates a booking's status and keeps the SlotState capacity counter in sync:
 *   • cancelling      → decrements bookedCount (floored at 0, freeing the window)
 *   • reviving        → increments bookedCount back, but only while there is
 *                       still capacity (same atomic updateMany guard as booking)
 */
export async function PATCH(request: NextRequest) {
  const denied = await requireStaff();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please send a valid JSON body." }, { status: 400 });
  }

  const parsed = statusPatchSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: firstIssueMessage(parsed.error) }, { status: 400 });
  }
  const { reference, status } = parsed.data;

  try {
    const booking = await db.$transaction(async (tx) => {
      const existing = await tx.booking.findUnique({ where: { reference } });
      if (!existing) return null;

      const previousStatus = existing.status;
      if (previousStatus === status) return existing;

      if (status === "cancelled") {
        // Free the arrival window — never drop the counter below zero.
        await tx.slotState.updateMany({
          where: {
            serviceId: existing.serviceId,
            date: existing.date,
            timeSlot: existing.timeSlot,
            bookedCount: { gt: 0 },
          },
          data: { bookedCount: { decrement: 1 } },
        });
      } else if (previousStatus === "cancelled") {
        // Reviving a cancelled booking — re-claim the window if there is room.
        const slot = await tx.slotState.findUnique({
          where: {
            serviceId_date_timeSlot: {
              serviceId: existing.serviceId,
              date: existing.date,
              timeSlot: existing.timeSlot,
            },
          },
        });
        if (slot) {
          await tx.slotState.updateMany({
            where: { id: slot.id, bookedCount: { lt: slot.capacity } },
            data: { bookedCount: { increment: 1 } },
          });
        } else {
          await tx.slotState.create({
            data: {
              serviceId: existing.serviceId,
              date: existing.date,
              timeSlot: existing.timeSlot,
              capacity: 1,
              bookedCount: 1,
            },
          });
        }
      }

      return tx.booking.update({ where: { reference }, data: { status } });
    });

    if (!booking) {
      return Response.json({ ok: false, error: "Booking not found." }, { status: 404 });
    }
    return Response.json({ ok: true, booking: toStaffBooking(booking) }, { status: 200 });
  } catch (error) {
    console.error("[api/bookings/staff PATCH] failed:", error);
    return Response.json(
      { ok: false, error: "Unable to update this booking right now. Please try again." },
      { status: 500 },
    );
  }
}
