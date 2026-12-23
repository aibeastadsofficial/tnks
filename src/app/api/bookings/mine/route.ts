import { db } from "@/lib/db";
import { toMyBooking } from "@/lib/booking-mappers";
import { getSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/bookings/mine
 * The signed-in customer's bookings (matched by user id OR email so bookings
 * made as a guest before registering still show up).
 */
export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return Response.json(
      { ok: false, error: "Please sign in to view your bookings." },
      { status: 401 },
    );
  }

  try {
    const bookings = await db.booking.findMany({
      where: { OR: [{ userId: session.id }, { email: session.email }] },
      orderBy: [{ date: "desc" }, { timeSlot: "desc" }],
    });
    return Response.json({ ok: true, bookings: bookings.map(toMyBooking) }, { status: 200 });
  } catch (error) {
    console.warn("[api/bookings/mine] DB offline, serving demo data fallback:", error);
    const { INITIAL_DEMO_BOOKINGS } = await import("@/lib/demo-auth");
    const demoBookings = INITIAL_DEMO_BOOKINGS.filter(
      (b) => b.email.toLowerCase() === session.email.toLowerCase(),
    ).map((b) => ({
      reference: b.reference,
      serviceId: b.serviceId,
      serviceName: b.serviceName,
      date: b.date,
      timeSlot: b.timeSlot,
      timeSlotLabel: b.timeSlotLabel,
      price: b.price,
      status: b.status,
      isFirstBooking: b.isFirstBooking,
      createdAt: b.createdAt,
    }));
    return Response.json({ ok: true, bookings: demoBookings }, { status: 200 });
  }
}
