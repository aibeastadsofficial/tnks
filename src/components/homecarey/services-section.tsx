"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookmarkX } from "lucide-react";
import { ServiceCard } from "./service-card";
import { ServiceDetailDialog } from "./service-detail-dialog";
import { SectionHeader, CoordReadout } from "./blueprint";
import { useSaved } from "./stores";
import type { ServiceRecord, ServiceCategory } from "@/lib/services-data";
import { cn } from "@/lib/utils";

type Filter = "all" | ServiceCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Specialties" },
  { id: "climate-energy", label: "Climate & Energy" },
  { id: "fine-craft", label: "Fine Craft" },
];

export function ServicesSection({ services }: { services: ServiceRecord[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [detail, setDetail] = useState<ServiceRecord | null>(null);
  const savedIds = useSaved((s) => s.saved);
  const filterActive = useSaved((s) => s.filterActive);
  const clearFilter = useSaved((s) => s.clearFilter);

  const visible = useMemo(() => {
    let list = services;
    if (filterActive) list = list.filter((s) => savedIds.includes(s.id));
    else if (filter !== "all") list = list.filter((s) => s.category === filter);
    return list;
  }, [services, filter, filterActive, savedIds]);

  return (
    <section id="services" aria-label="Services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header — blueprint mono strip + display heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-off-blue/70"
        >
          <SectionHeader index="SEC.01" label="CORE DISCIPLINES">
            <CoordReadout x={1131} y={1480} className="hidden sm:block" />
          </SectionHeader>
        </motion.div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.08 }}
              className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]"
            >
              Curated Estate Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.16 }}
              className="mt-4 text-base leading-relaxed text-off-blue sm:text-lg"
            >
              Every high-end residence requires tailored mastery. Explore our
              certified master trades with verifiable inspection standards.
            </motion.p>
          </div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="clay-panel flex flex-wrap items-center gap-1 rounded-full p-1.5"
            role="group"
            aria-label="Filter services by specialty"
          >
            {FILTERS.map((f) => {
              const isActive = !filterActive && filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    clearFilter();
                    setFilter(f.id);
                  }}
                  className={cn(
                    "relative z-0 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6CF7]",
                    isActive ? "text-[#4A6CF7]" : "text-[#8FA0B5] hover:text-[#5A6B82]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-filter-pill"
                      className="neu-pressed absolute inset-0 -z-10 rounded-full bg-[#E6EEF8]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Saved-only banner */}
        <AnimatePresence>
          {filterActive && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: "auto", marginBottom: "1.5rem" }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden"
            >
              <div className="clay-card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                <p className="text-sm font-semibold text-ink">
                  Showing your saved services ({savedIds.length})
                </p>
                <button
                  type="button"
                  onClick={clearFilter}
                  className="btn-bp inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <BookmarkX className="size-3.5" aria-hidden="true" />
                  Show all services
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                onExplore={setDetail}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {visible.length === 0 && (
          <div className="clay-card mt-4 flex flex-col items-center px-6 py-16 text-center">
            <span className="neu-pressed grid size-14 place-items-center rounded-2xl bg-[#E6EEF8] text-[#4A6CF7]">
              <BookmarkX className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">
              No saved services yet
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-off-blue">
              Tap the bookmark on any service card to keep it at hand for later.
            </p>
          </div>
        )}
      </div>

      <ServiceDetailDialog service={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
