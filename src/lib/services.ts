/**
 * HomeCarey — server-side service catalogue access.
 * Seeds the Service table from the shared SERVICES source of truth on first use
 * and maps rows back to ServiceRecord. Falls back to static data if the DB is
 * unavailable so pages and API routes keep working.
 */
import type { Service as ServiceRow } from "@prisma/client";

import { db } from "@/lib/db";
import { SERVICES, type ServiceCategory, type ServiceRecord } from "@/lib/services-data";

function toServiceRecord(row: ServiceRow): ServiceRecord {
  let features: string[] = [];
  try {
    const parsed: unknown = JSON.parse(row.features);
    if (Array.isArray(parsed)) {
      features = parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    features = [];
  }

  const category: ServiceCategory =
    row.category === "fine-craft" ? "fine-craft" : "climate-energy";

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    eyebrow: row.eyebrow,
    category,
    description: row.description,
    duration: row.duration,
    priceFrom: row.priceFrom,
    priceLabel: "₹200 first visit · ₹300 after",
    image: row.image,
    features,
  };
}

export async function getServices(): Promise<ServiceRecord[]> {
  try {
    const count = await db.service.count();
    if (count === 0) {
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

    const rows = await db.service.findMany({ orderBy: { sortOrder: "asc" } });
    return rows.map(toServiceRecord);
  } catch {
    // DB unavailable — fall back to the static catalogue so the page still renders.
    return SERVICES.map((service) => ({ ...service, id: `static-${service.slug}` }));
  }
}

/**
 * Resolves a service by DB id, by "static-<slug>" id, or by raw slug via the
 * shared catalogue (which itself falls back to the static SERVICES array).
 * Shared by the bookings and availability routes.
 */
export async function resolveService(serviceId: string): Promise<ServiceRecord | null> {
  const services = await getServices();
  const direct = services.find((service) => service.id === serviceId);
  if (direct) return direct;
  const slug = serviceId.startsWith("static-") ? serviceId.slice("static-".length) : serviceId;
  return services.find((service) => service.slug === slug) ?? null;
}
