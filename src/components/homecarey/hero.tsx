"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Star,
  Building2,
  Award,
  Radio,
  CalendarClock,
  Box,
  ShieldCheck,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBookingUI } from "./stores";
import { SectionHeader, CoordReadout } from "./blueprint";
import { NeumorphicProgressRing } from "@/components/ui/neumorphic-ring";
import type { ServiceRecord } from "@/lib/services-data";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: 0.09 * i, duration: 0.75, ease: EASE },
  }),
};

const STATS = [
  { icon: Star, value: "4.98/5", label: "Estate Rating", tile: "neu-pressed bg-[#E6EEF8] text-[#F5A623] border border-white/70" },
  { icon: Building2, value: "12,400+", label: "Residences Maintained", tile: "neu-pressed bg-[#E6EEF8] text-[#00A8E8] border border-white/70" },
  { icon: Award, value: "Certified", label: "Master Guild", tile: "neu-pressed bg-[#E6EEF8] text-[#8E44AD] border border-white/70" },
];

export function Hero({ services }: { services: ServiceRecord[] }) {
  const openBooking = useBookingUI((s) => s.openBooking);
  const [specialty, setSpecialty] = useState<string>("");
  const [postal, setPostal] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!specialty) {
      setError("Please select a specialty to continue.");
      return;
    }
    if (postal.trim().length < 3) {
      setError("Please enter a valid postal / zip code.");
      return;
    }
    setError(null);
    openBooking({ serviceId: specialty, postal: postal.trim() });
  };

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden">
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="bp-grid-tech absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_30%,black_30%,transparent_80%)]"
      />
      <div aria-hidden="true" className="aurora-lavender absolute -left-40 -top-24 size-[34rem] rounded-full" />
      <div aria-hidden="true" className="aurora-brand absolute -right-48 top-24 size-[40rem] rounded-full" />
      <div aria-hidden="true" className="aurora-cyan absolute -bottom-40 left-1/3 size-[30rem] rounded-full" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 lg:pb-28 lg:pt-40">
        {/* ── Technical mono strip (blueprint layer) ────────── */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="text-off-blue/70">
          <SectionHeader index="SEC.00" label="EST. SYSTEM — ARCHITECTURAL PRECISION">
            <CoordReadout x={24} y={128} className="hidden sm:block" />
          </SectionHeader>
        </motion.div>

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
        {/* ── Left: copy + quick booking ─────────────────────── */}
        <div className="max-w-2xl">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1}>
            <span className="glass-chip inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-4">
              <Sparkles className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
              <span className="kicker text-off-blue">
                Architectural Care · White-Glove Standard · 100% Guaranteed
              </span>
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4.15rem]"
          >
            Elevated Home Maintenance,{" "}
            <span className="text-gradient-brand">
              Engineered with Architectural Precision.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-xl text-base leading-relaxed text-off-blue sm:text-lg"
          >
            Experience bespoke residential care, premium HVAC diagnostics, custom
            electrical craftsmanship, luxury renovations, and white-glove smart
            home concierge — managed seamlessly in one immersive interface.
          </motion.p>

          {/* Quick booking */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9"
          >
            <form
              onSubmit={handleSubmit}
              aria-label="Quick service booking"
              noValidate
              className="clay-card flex flex-col gap-2 p-2 sm:flex-row"
            >
              <div className="flex-1">
                <label htmlFor="hero-specialty" className="sr-only">
                  Select specialty
                </label>
                <Select value={specialty} onValueChange={(v) => { setSpecialty(v); setError(null); }}>
                  <SelectTrigger
                    id="hero-specialty"
                    className="h-12 w-full rounded-xl border-white/65 bg-[#E6EEF8] text-sm font-medium text-[#5A6B82] data-[placeholder]:text-[#8FA0B5] focus-visible:ring-2 focus-visible:ring-[#4A6CF7]/40 sm:text-[15px]"
                  >
                    <SelectValue placeholder="Select Specialty" />
                  </SelectTrigger>
                  <SelectContent className="max-h-72">
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.id} className="text-sm">
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="relative flex-1">
                <label htmlFor="hero-postal" className="sr-only">
                  Postal / zip code
                </label>
                <MapPin
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand"
                  aria-hidden="true"
                />
                <Input
                  id="hero-postal"
                  value={postal}
                  onChange={(e) => { setPostal(e.target.value); setError(null); }}
                  placeholder="Postal / Zip"
                  autoComplete="postal-code"
                  className="h-12 rounded-xl border-white/65 bg-[#E6EEF8] pl-10 text-sm font-medium text-[#5A6B82] placeholder:text-[#8FA0B5] focus-visible:ring-2 focus-visible:ring-[#4A6CF7]/40 sm:text-[15px]"
                />
              </div>
              <Button
                type="submit"
                className="btn-bp-solid h-12 px-6 text-[13px] font-semibold tracking-wide focus-visible:ring-0"
              >
                Book White-Glove
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>
            {error && (
              <p role="alert" className="mt-2.5 pl-1 text-sm font-medium text-destructive">
                {error}
              </p>
            )}
            <p className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 pl-1 text-[13px] font-medium text-off-blue">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#00A8E8]" aria-hidden="true" />
                Verified intake
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-[#4A6CF7]" aria-hidden="true" />
                Fixed upfront pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="size-4 text-[#8E44AD]" aria-hidden="true" />
                365-day guarantee
              </span>
            </p>
          </motion.div>

          {/* Stats — clay mini panels */}
          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-4"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="clay-card flex flex-col gap-3 p-3.5 sm:p-4"
              >
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-xl",
                    stat.tile
                  )}
                >
                  <stat.icon className="size-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-lg font-bold leading-tight text-ink sm:text-xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-off-blue">
                    {stat.label}
                  </dd>
                </div>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Right: immersive 3D scene ──────────────────────── */}
        <HeroScene />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ 3D parallax scene ═══════════════════ */

function HeroScene() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const canParallax =
    !reduceMotion &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 120,
    damping: 16,
    mass: 0.6,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 16,
    mass: 0.6,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canParallax || !frameRef.current || e.pointerType !== "mouse") return;
    const r = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.9, ease: EASE }}
      className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
    >
      {/* Focal glow behind the model */}
      <div
        aria-hidden="true"
        className="absolute inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-[#8E44AD]/16 via-[#4A6CF7]/14 to-transparent blur-3xl"
      />

      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="relative"
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative"
        >
          {/* Main residence model */}
          <div className="neu-card relative aspect-[10/9] overflow-hidden rounded-[2rem] border border-white/75 bg-[#E6EEF8] p-2">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/hero-home.png"
                alt="3D architectural render of a modern luxury residence with a cutaway interior view"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
              {/* Soft light inset for depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.5rem] shadow-[inset_0_1px_2px_rgba(255,255,255,0.65)]"
              />
            </div>
          </div>

          {/* Floating chip — live telemetry with neumorphic progress ring & 3 category bars */}
          <div
            className="animate-float-slow absolute -left-3 top-6 sm:-left-8"
            style={{ transform: "translateZ(70px)" }}
          >
            <div className="neu-card flex items-center gap-3 rounded-2xl px-4 py-3">
              <NeumorphicProgressRing
                value={94}
                size={54}
                strokeWidth={5}
                label="94%"
                className="shrink-0"
              />
              <div className="min-w-[8.5rem] leading-tight">
                <p className="flex items-center gap-1.5 text-[12px] font-bold text-[#5A6B82]">
                  <Radio className="size-3.5 text-[#4A6CF7]" aria-hidden="true" />
                  Telemetry 4A
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold text-[#8FA0B5]">
                  <span className="animate-pulse-dot inline-block size-1.5 rounded-full bg-[#00A8E8]" aria-hidden="true" />
                  Optimal · Live
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
                  <span className="neu-track h-1.5 overflow-hidden p-[1px]">
                    <span className="block h-full w-[88%] rounded-full bg-[#00A8E8]" />
                  </span>
                  <span className="neu-track h-1.5 overflow-hidden p-[1px]">
                    <span className="block h-full w-[76%] rounded-full bg-[#F5A623]" />
                  </span>
                  <span className="neu-track h-1.5 overflow-hidden p-[1px]">
                    <span className="block h-full w-[92%] rounded-full bg-[#E84393]" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating chip — dispatch */}
          <div
            className="animate-float-slower absolute -bottom-6 left-6 sm:left-10"
            style={{ transform: "translateZ(90px)" }}
          >
            <div className="neu-card flex items-center gap-2.5 rounded-2xl px-4 py-3">
              <span className="neu-pressed grid size-9 place-items-center rounded-xl bg-[#E6EEF8] text-[#4A6CF7]">
                <CalendarClock className="size-4.5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#5A6B82]">Fastest Dispatch</p>
                <p className="text-[11px] font-medium text-[#8FA0B5]">
                  Today, 2:30 PM · Beverly Hills
                </p>
              </div>
            </div>
          </div>

          {/* Floating chip — 3D digital twin */}
          <div
            className="animate-float-slow absolute -right-2 bottom-16 sm:-right-6"
            style={{ transform: "translateZ(50px)", animationDelay: "0.6s" }}
          >
            <div className="neu-card flex items-center gap-2.5 rounded-2xl px-4 py-3">
              <span className="neu-pressed grid size-9 place-items-center rounded-xl bg-[#E6EEF8] text-[#E84393]">
                <Box className="size-4.5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#5A6B82]">Spatial Precision</p>
                <p className="text-[11px] font-medium text-[#8FA0B5]">3D Laser Digital Twin</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Soft neumorphic grounding shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-10 left-1/2 -z-10 h-12 w-[78%] -translate-x-1/2 rounded-[100%] bg-[#C8D4E6]/55 blur-2xl"
      />
    </motion.div>
  );
}
