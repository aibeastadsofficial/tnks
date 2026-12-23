import { db } from "@/lib/db";
import type { AdminStats, AdminUserRow } from "@/lib/auth-types";
import { localDateKey } from "@/lib/booking-mappers";
import { getSessionUser, toSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/stats
 * Dashboard totals + the full user directory (ADMIN only).
 */
export async function GET() {
  const session = await getSessionUser();
  if (!session || session.role !== "ADMIN") {
    return Response.json({ ok: false, error: "Admin access required." }, { status: 403 });
  }

  try {
    const today = localDateKey(new Date());

    const [
      totalBookings,
      revenueAggregate,
      customers,
      staffCount,
      todayBookings,
      firstVisitBookings,
      upcomingBookings,
      userRows,
      bookingCounts,
    ] = await Promise.all([
      db.booking.count(),
      db.booking.aggregate({ _sum: { price: true }, where: { status: { not: "cancelled" } } }),
      db.user.count({ where: { role: "CUSTOMER" } }),
      db.user.count({ where: { role: "STAFF" } }),
      db.booking.count({ where: { date: today } }),
      db.booking.count({ where: { isFirstBooking: true } }),
      db.booking.count({
        where: { date: { gte: today }, status: { in: ["confirmed", "in_progress"] } },
      }),
      db.user.findMany({ orderBy: [{ role: "asc" }, { name: "asc" }] }),
      db.booking.groupBy({
        by: ["userId"],
        _count: { _all: true },
        where: { userId: { not: null } },
      }),
    ]);

    const countByUserId = new Map<string, number>();
    for (const row of bookingCounts) {
      if (row.userId) countByUserId.set(row.userId, row._count._all);
    }

    const stats: AdminStats = {
      totalBookings,
      revenueInr: revenueAggregate._sum.price ?? 0,
      customers,
      staffCount,
      todayBookings,
      firstVisitBookings,
      upcomingBookings,
    };

    const users: AdminUserRow[] = userRows.map((row) => ({
      ...toSessionUser(row),
      bookingsCount: countByUserId.get(row.id) ?? 0,
    }));

    return Response.json({ ok: true, stats, users }, { status: 200 });
  } catch (error) {
    console.warn("[api/admin/stats] DB offline, serving demo data fallback:", error);
    const { DEMO_ACCOUNTS, INITIAL_DEMO_BOOKINGS } = await import("@/lib/demo-auth");
    const stats: AdminStats = {
      totalBookings: INITIAL_DEMO_BOOKINGS.length,
      revenueInr: INITIAL_DEMO_BOOKINGS.reduce((sum, b) => sum + b.price, 0),
      customers: DEMO_ACCOUNTS.filter((a) => a.role === "CUSTOMER").length,
      staffCount: DEMO_ACCOUNTS.filter((a) => a.role === "STAFF").length,
      todayBookings: 1,
      firstVisitBookings: 1,
      upcomingBookings: 2,
    };
    const users: AdminUserRow[] = DEMO_ACCOUNTS.map((a) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      phone: a.phone,
      role: a.role,
      createdAt: new Date().toISOString(),
      bookingsCount: a.email === "rahul@homecarey.in" ? 1 : 0,
    }));
    return Response.json({ ok: true, stats, users }, { status: 200 });
  }
}
