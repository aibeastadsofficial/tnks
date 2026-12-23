"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Landmark,
  Medal,
  BadgeDollarSign,
  ScrollText,
  BadgeCheck,
  MapPin,
} from "lucide-react";
import { SectionHeader, CoordReadout, CornerPlus } from "./blueprint";

const PROTOCOLS = [
  {
    icon: Landmark,
    tile: "neu-pressed bg-[#E6EEF8] text-[#4A6CF7] border border-white/70",
    title: "100% Bonded & Insured",
    text: "Backed by a comprehensive $20M umbrella liability framework covering art, rare stone, and sensitive electronics.",
    verified: "State Board Registered",
    badge: "text-[#4A6CF7]",
  },
  {
    icon: Medal,
    tile: "neu-pressed bg-[#E6EEF8] text-[#8E44AD] border border-white/70",
    title: "Master Trade Certification",
    text: "Lead technicians maintain active NATE, EPA Universal, Master Electrician, or Certified Pool Operator credentials.",
    verified: "Guild Validated",
    badge: "text-[#8E44AD]",
  },
  {
    icon: BadgeDollarSign,
    tile: "neu-pressed bg-[#E6EEF8] text-[#F5A623] border border-white/70",
    title: "Fixed Upfront Pricing",
    text: "Every task is mapped to verified rate sheets before work commences. No surprise line items or travel surcharges.",
    verified: "Transparent Itemization",
    badge: "text-[#F5A623]",
  },
  {
    icon: ScrollText,
    tile: "neu-pressed bg-[#E6EEF8] text-[#00A8E8] border border-white/70",
    title: "365-Day Guarantee",
    text: "Full 1-year craft warranty on all repairs, component installations, and mechanical tuning. Zero dispute resolution.",
    verified: "100% Satisfaction Lock",
    badge: "text-[#00A8E8]",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function TrustSection() {
  return (
    <section
      id="about"
      aria-label="About HomeCarey"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-brand absolute -left-56 bottom-0 size-[38rem] rounded-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header — blueprint mono strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-off-blue"
        >
          <SectionHeader index="SEC.04" label="VERIFICATION & GUARANTEES">
            <CoordReadout x={1131} y={3120} className="hidden sm:block" />
          </SectionHeader>
        </motion.div>

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mx-auto w-full max-w-[30rem] lg:mx-0"
        >
          <CornerPlus />
          <div className="neu-card relative aspect-[4/3.4] overflow-hidden rounded-[2rem] border border-white/75 bg-[#E6EEF8] p-2">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/estate-interior.png"
                alt="Bespoke estate interior with floor-to-ceiling windows — an example of the residences HomeCarey stewards"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating location tag */}
          <div className="animate-float-slow absolute -bottom-5 left-6 sm:left-10">
            <div className="glass-chip flex items-center gap-2.5 rounded-2xl px-4 py-3">
              <span className="neu-pressed grid size-9 place-items-center rounded-full bg-[#E6EEF8] text-[#4A6CF7]">
                <MapPin className="size-4.5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-ink">Bespoke Estate</p>
                <p className="kicker text-off-blue/70">Bel Air, California</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.08 }}
            className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-[2.75rem]"
          >
            Not Just Maintenance.{" "}
            <span className="text-gradient-brand">
              Custodianship of Your Most Valuable Asset.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-off-blue sm:text-lg"
          >
            High-caliber properties cannot tolerate guesswork. Every HomeCarey
            lead specialist is rigorously vetted, drug-screened, and verified by
            regional trade guilds before ever stepping across your threshold.
          </motion.p>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {PROTOCOLS.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.1 + i * 0.09, duration: 0.6, ease: EASE }}
                className="clay-card group relative p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <CornerPlus />
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${p.tile}`}
                  >
                    <p.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className={`glass-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${p.badge}`}>
                    <BadgeCheck className="size-3" aria-hidden="true" />
                    {p.verified}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-off-blue">
                  {p.text}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
