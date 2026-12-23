"use client";

import { motion } from "framer-motion";
import {
  SlidersHorizontal,
  CalendarCheck,
  ShieldCheck,
  BadgeCheck,
  Zap,
} from "lucide-react";
import { SectionHeader, CoordReadout } from "./blueprint";

const STEPS = [
  {
    icon: SlidersHorizontal,
    num: "01",
    title: "Precision Selection",
    text: "Select your specialized trade or request a comprehensive whole-home digital diagnostic led by a lead building engineer.",
    chip: "Instant Quote Calculation",
    tile: "neu-raised bg-[#E6EEF8] text-[#00A8E8] border border-white/75",
    accent: "text-[#00A8E8]",
  },
  {
    icon: CalendarCheck,
    num: "02",
    title: "Tailored Scheduling",
    text: "Select an exact 30-minute verified arrival window. Monitor your technician's GPS trajectory and credential dossier in real-time.",
    chip: "Live Telemetry Alerts",
    tile: "neu-raised bg-[#E6EEF8] text-[#4A6CF7] border border-white/75",
    accent: "text-[#4A6CF7]",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "White-Glove Execution",
    text: "Uniformed master artisans arrive with anti-static shoe covers, museum drop cloths, and calibrated precision diagnostic instruments.",
    chip: "Zero Surface Impact",
    tile: "neu-raised bg-[#E6EEF8] text-[#F5A623] border border-white/75",
    accent: "text-[#F5A623]",
  },
  {
    icon: BadgeCheck,
    num: "04",
    title: "Digital Care Ledger",
    text: "Receive full diagnostic photography, component health scores, and an unconditional 365-day master craft warranty directly to your vault.",
    chip: "365-Day Guarantee",
    tile: "neu-raised bg-[#E6EEF8] text-[#E84393] border border-white/75",
    accent: "text-[#E84393]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-label="How it works"
      className="neu-card relative mx-3 overflow-hidden rounded-[2.5rem] py-24 text-ink sm:mx-6 sm:py-28"
    >
      {/* Atmosphere — pastel dot grid + aurora wash */}
      <div
        aria-hidden="true"
        className="bp-grid-tech absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_30%,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="aurora-brand absolute -top-32 left-1/2 size-[42rem] -translate-x-1/2 rounded-full opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header — clay strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <SectionHeader index="SEC.02" label="OPERATING PROTOCOL">
            <CoordReadout x={1131} y={2140} className="hidden sm:inline-flex" />
          </SectionHeader>
        </motion.div>

        <div className="mx-auto mt-10 max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.08 }}
            className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Engineered for Frictionless Precision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.16 }}
            className="mt-4 text-base leading-relaxed text-off-blue sm:text-lg"
          >
            From first inquiry to lasting warranty, every phase adheres to our
            rigorous estate protocol.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative mt-16">
          {/* Connecting line — desktop */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="absolute left-[12%] right-[12%] top-9 hidden origin-left border-t border-dashed border-off-blue/25 lg:block"
          />
          {/* Connecting line — mobile */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="absolute bottom-8 left-[2.75rem] top-8 origin-top border-l border-dashed border-off-blue/25 lg:hidden"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  delay: 0.15 + i * 0.16,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex gap-5 lg:flex-col lg:gap-0"
              >
                {/* Icon node */}
                <div className="relative z-10 shrink-0">
                  <span
                    className={`grid size-[4.5rem] place-items-center rounded-2xl ${step.tile}`}
                  >
                    <step.icon className="size-7" aria-hidden="true" />
                  </span>
                </div>
                <div className="lg:mt-7">
                  <div className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className={`font-mono-hc text-xs font-bold tracking-[0.22em] ${step.accent}`}
                    >
                      {step.num}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-off-blue">
                    {step.text}
                  </p>
                  <span className="glass-chip mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-off-blue">
                    <Zap className={`size-3 ${step.accent}`} aria-hidden="true" />
                    {step.chip}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
