"use client";

import { useRef, useState, type ReactNode, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { Bookmark, CheckCircle2, ChevronRight, Hourglass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBookingUI, useSaved } from "./stores";
import type { ServiceRecord } from "@/lib/services-data";
import { cn } from "@/lib/utils";

/* ── Reusable pointer-tilt wrapper (disabled for touch / reduced motion) ── */
export function TiltCard({
  children,
  className,
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const [finePointer] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches
  );
  const enabled = !reduce && finePointer;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 260,
    damping: 22,
    mass: 0.5,
  });
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(440px circle at ${glareX} ${glareY}, rgb(74 108 247 / 0.14), transparent 55%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className={cn("[perspective:1300px]", className)}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={enabled ? { y: -6 } : undefined}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="relative h-full"
      >
        {children}
        {enabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
            style={{ background: glare }}
          />
        )}
      </motion.div>
    </div>
  );
}

/* ── Service card ─────────────────────────────────────────── */
export function ServiceCard({
  service,
  index,
  onExplore,
}: {
  service: ServiceRecord;
  index: number;
  onExplore: (service: ServiceRecord) => void;
}) {
  const openBooking = useBookingUI((s) => s.openBooking);
  const saved = useSaved((s) => s.saved.includes(service.id));
  const toggleSaved = useSaved((s) => s.toggle);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.07, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <TiltCard className="h-full">
        <div className="clay-card group relative flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-lift">
          {/* Visual — photo in a soft inset frame */}
          <div className="p-3 sm:p-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-panel-2 to-panel">
              <Image
                src={service.image}
                alt={`${service.name} — HomeCarey specialist service`}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 30vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              {/* Soft scrim under the on-image chips */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#5A6B82]/35 to-transparent"
              />
              <span className="glass-chip absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                {service.eyebrow}
              </span>
              <button
                type="button"
                onClick={() => toggleSaved(service.id)}
                aria-label={
                  saved ? `Remove ${service.name} from saved` : `Save ${service.name}`
                }
                aria-pressed={saved}
                className={cn(
                  "absolute right-3 top-3 grid size-9 place-items-center rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  saved
                    ? "border-white/50 bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-glow"
                    : "neu-raised border-white/70 bg-[#E6EEF8] text-[#8FA0B5] hover:text-[#4A6CF7]"
                )}
              >
                <Bookmark className={cn("size-4", saved && "fill-current")} aria-hidden="true" />
              </button>
              <span className="glass-chip absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                <Hourglass className="size-3.5 text-brand" aria-hidden="true" />
                {service.duration}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
            <button
              type="button"
              onClick={() => onExplore(service)}
              className="text-left font-display text-lg font-semibold leading-snug text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {service.name}
            </button>
            <p className="mt-2 text-sm leading-relaxed text-off-blue">
              {service.description}
            </p>

            <ul className="mt-4 space-y-2" aria-label={`${service.name} inclusions`}>
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[13px] font-medium text-off-blue">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 sm:mt-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-off-blue">
                  Verified Intake
                </p>
                <p className="font-display text-xl font-bold text-ink">
                  {service.priceLabel}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <Button
                  size="sm"
                  onClick={() => openBooking({ serviceId: service.id })}
                  className="btn-bp-solid h-9 px-4 text-[11px] font-semibold uppercase tracking-[0.1em] focus-visible:ring-0"
                >
                  Reserve
                </Button>
                <button
                  type="button"
                  onClick={() => onExplore(service)}
                  className="link-sweep inline-flex items-center gap-0.5 text-[12px] font-semibold text-brand transition-transform hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Explore Service
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}
