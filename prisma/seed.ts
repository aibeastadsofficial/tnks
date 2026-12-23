/**
 * HomeCarey — idempotent database seed.
 *
 *   bun run db:seed
 *
 * • Upserts the demo accounts (admin / staff / two customers) with known passwords.
 * • Moves the service catalogue to Indian pricing (priceFrom 300).
 * • Converts pre-existing USD demo bookings to ₹300 repeat visits.
 * • Seeds ONE demo booking for Rahul (HC-DEMO1) so his dashboard is populated
 *   and his NEXT booking correctly costs ₹300 — while Priya keeps a pristine
 *   zero-booking history for the ₹200 first-visit demo.
 */
import { PrismaClient } from "@prisma/client";

import { hashPassword } from "@/lib/session";

const db = new PrismaClient();

const DEMO_REFERENCE = "HC-DEMO1";
const HVAC_SLUG = "hvac-climate-architecture";

interface SeedUser {
  email: string;
  password: string;
  name: string;
  role: "CUSTOMER" | "STAFF" | "ADMIN";
  phone: string | null;
}

const USERS: SeedUser[] = [
  { email: "admin@homecarey.in", password: "Admin@123", name: "Aarav Mehta", role: "ADMIN", phone: null },
  { email: "staff@homecarey.in", password: "Staff@123", name: "Sneha Kulkarni", role: "STAFF", phone: null },
  {
    email: "priya@homecarey.in",
    password: "Customer@123",
    name: "Priya Sharma",
    role: "CUSTOMER",
    phone: "+91 98765 43210", // ← ZERO bookings: pristine ₹200 first-visit demo
  },
  {
    email: "rahul@homecarey.in",
    password: "Customer@123",
    name: "Rahul Verma",
    role: "CUSTOMER",
    phone: "+91 91234 56780",
  },
];

/** Tomorrow as a local YYYY-MM-DD (DST-safe via calendar arithmetic). */
function tomorrowDateKey(): string {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function pad(value: string, width: number): string {
  return value.length >= width ? value : value + " ".repeat(width - value.length);
}

async function main(): Promise<void> {
  // 1 ─ Users (idempotent by email; refreshes name/role/phone/password).
  for (const { name, email, role, phone, password } of USERS) {
    const passwordHash = hashPassword(password);
    await db.user.upsert({
      where: { email },
      create: { name, email, role, phone, passwordHash },
      update: { name, role, phone, passwordHash },
    });
  }

  // 2 ─ Service catalogue → INR (seed from SERVICES if empty).
  const count = await db.service.count();
  if (count === 0) {
    const { SERVICES } = await import("@/lib/services-data");
    await db.service.createMany({
      data: SERVICES.map((service, index) => ({
        slug: service.slug,
        name: service.name,
        eyebrow: service.eyebrow,
        category: service.category,
        description: service.description,
        duration: service.duration,
        priceFrom: service.priceFrom,
        image: service.image,
        features: JSON.stringify(service.features),
        sortOrder: index,
      })),
    });
  }
  const servicesUpdated = await db.service.updateMany({ data: { priceFrom: 300 } });

  // 3 ─ Pre-existing bookings were USD demo rows → ₹300 repeat visits.
  //     (HC-DEMO1 is excluded so re-seeding never corrupts the ₹200 demo.)
  const legacyBookings = await db.booking.updateMany({
    where: { reference: { not: DEMO_REFERENCE } },
    data: { price: 300, isFirstBooking: false },
  });

  // 4 ─ Rahul's demo booking + its SlotState row.
  const hvac = await db.service.findUnique({ where: { slug: HVAC_SLUG } });
  if (!hvac) {
    throw new Error(`Service "${HVAC_SLUG}" not found — load the site once so the catalogue seeds, then re-run.`);
  }
  const rahul = await db.user.findUnique({ where: { email: "rahul@homecarey.in" } });
  if (!rahul) {
    throw new Error("Seeded user rahul@homecarey.in is missing.");
  }

  const tomorrow = tomorrowDateKey();
  let demoCreated = false;
  const existingDemo = await db.booking.findUnique({ where: { reference: DEMO_REFERENCE } });
  if (!existingDemo) {
    await db.booking.create({
      data: {
        reference: DEMO_REFERENCE,
        serviceId: hvac.id,
        serviceName: hvac.name,
        customerName: rahul.name,
        email: rahul.email,
        phone: rahul.phone ?? "+91 91234 56780",
        postalCode: "560001",
        date: tomorrow,
        timeSlot: "09:30",
        timeSlotLabel: "09:30 AM",
        price: 200,
        status: "confirmed",
        isFirstBooking: true,
        userId: rahul.id,
      },
    });
    demoCreated = true;
  }

  const existingSlot = await db.slotState.findUnique({
    where: { serviceId_date_timeSlot: { serviceId: hvac.id, date: tomorrow, timeSlot: "09:30" } },
  });
  let slotCreated = false;
  if (!existingSlot) {
    await db.slotState.create({
      data: { serviceId: hvac.id, date: tomorrow, timeSlot: "09:30", capacity: 1, bookedCount: 1 },
    });
    slotCreated = true;
  }

  // 5 ─ Summary.
  const [userCount, serviceCount, bookingCount, priyaCount] = await Promise.all([
    db.user.count(),
    db.service.count(),
    db.booking.count(),
    db.booking.count({ where: { email: "priya@homecarey.in" } }),
  ]);

  console.log("────────────────────────────────────────────────────────────────");
  console.log("  HomeCarey seed complete — Indian pricing + demo accounts");
  console.log("────────────────────────────────────────────────────────────────");
  console.log("  USERS");
  for (const user of USERS) {
    console.log(
      `   ${pad(user.email, 24)}${pad(user.role, 10)}${pad(user.name, 18)}${
        user.phone ?? "—"
      }`,
    );
  }
  console.log(`   total users: ${userCount} (Priya bookings: ${priyaCount} — must stay 0)`);
  console.log("  SERVICES");
  console.log(`   priceFrom → ₹300 on ${servicesUpdated.count} of ${serviceCount} services`);
  console.log("  BOOKINGS");
  console.log(`   legacy rows converted to ₹300 repeat visits: ${legacyBookings.count}`);
  console.log(
    `   demo booking ${DEMO_REFERENCE}: ${demoCreated ? "created" : "already present"} (Rahul, ${hvac.name}, ${tomorrow} 09:30 AM, ₹200, first visit)`,
  );
  console.log(
    `   demo SlotState: ${slotCreated ? "created" : "already present"} (${hvac.slug} · ${tomorrow} · 09:30 · 1/1 booked)`,
  );
  console.log(`   total bookings: ${bookingCount}`);
  console.log("────────────────────────────────────────────────────────────────");
  console.log("  Demo credentials");
  console.log("   admin@homecarey.in / Admin@123      (ADMIN)");
  console.log("   staff@homecarey.in / Staff@123      (STAFF)");
  console.log("   priya@homecarey.in / Customer@123   (CUSTOMER — first booking ₹200)");
  console.log("   rahul@homecarey.in / Customer@123   (CUSTOMER — next booking ₹300)");
  console.log("────────────────────────────────────────────────────────────────");
}

main()
  .catch((error) => {
    console.error("[seed] failed:", error);
    process.exitCode = 1;
  })
  .finally(() => {
    void db.$disconnect();
  });
