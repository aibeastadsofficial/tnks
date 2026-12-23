"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BRAND,
  DESIGN_MODES,
  HERO_COPY,
  buildWhatsAppUrl,
  type DesignMode,
  type Language,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";
import { VacuumConsole } from "./vacuum-console";

interface HeroSectionProps {
  lang: Language;
  designMode: DesignMode;
  onDesignModeChange: (mode: DesignMode) => void;
  sfxEnabled: boolean;
}

export function HeroSection({
  lang,
  designMode,
  onDesignModeChange,
  sfxEnabled,
}: HeroSectionProps) {
  const waMessage =
    lang === "en"
      ? "Hello Sampurna Septic Tank, I need urgent 10-minute septic tank cleaning service in Hyderabad."
      : "నమస్కారం సంపూర్ణ సెప్టిక్ ట్యాంక్, నాకు హైదరాబాద్‌లో సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవ కావాలి.";

  const activeModeObj =
    DESIGN_MODES.find((m) => m.id === designMode) ?? DESIGN_MODES[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden py-7 sm:py-10 lg:py-11"
    >
      {/* Background photographic hero layer with crisp industrial treatment */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/sampurna/hero-truck.jpg"
          alt="Sampurna Septic Tank red-and-yellow hi-tech vacuum tanker truck"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] opacity-[0.14]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              designMode === "brutal"
                ? "linear-gradient(180deg, rgba(255,253,240,0.92) 0%, rgba(255,253,240,0.84) 100%)"
                : designMode === "neumorph"
                ? "linear-gradient(180deg, rgba(224,231,239,0.93) 0%, rgba(224,231,239,0.9) 100%)"
                : "linear-gradient(180deg, rgba(229,237,244,0.86) 0%, rgba(229,237,244,0.92) 100%)",
          }}
        />
      </div>

      <div className="sampurna-container relative z-10">
        {/* Live Design Paradigm Banner Bar (Interactive Showcase!) */}
        <div className="mb-5 sp-card p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0b0f19] text-[#facc15]">
              <Layers className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#dc2626]">
                {lang === "en"
                  ? "LIVE DESIGN ENGINE // SWITCH ANYTIME"
                  : "లైవ్ డిజైన్ ఇంజిన్ // ఎప్పుడైనా మార్చండి"}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[var(--sp-ink)] truncate">
                {activeModeObj.label[lang]} —{" "}
                <span className="font-medium text-[var(--sp-muted)]">
                  {activeModeObj.shortDesc[lang]}
                </span>
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Switch live design philosophy"
            className="flex flex-wrap items-center gap-1.5"
          >
            {DESIGN_MODES.map((mode) => {
              const isActive = mode.id === designMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playTactileClick("mode");
                    onDesignModeChange(mode.id);
                  }}
                  aria-pressed={isActive}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#facc15] text-[#0b0f19] border-2 border-[#0b0f19] shadow-[2px_2px_0_#0b0f19]"
                      : "sp-well text-[var(--sp-muted)] hover:text-[var(--sp-ink)]"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">
                    {mode.code}
                  </span>
                  <span>{mode.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* Left: Brutalist Bold Headline + Real Truck Framed Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {/* Top Yellow Riveted Plate */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="sp-yellow-plate inline-flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wide">
                <Clock className="h-4 w-4 text-[#dc2626]" />
                <span>{HERO_COPY.badge[lang]}</span>
              </span>
              <span className="sp-nm-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold uppercase text-[#15803d]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === "en" ? "100% SEALED • 0 ODOR" : "దుర్వాసన రహితం"}
              </span>
            </div>

            {/* Problem statement directly from official poster */}
            <p className="inline-block w-fit font-display text-sm sm:text-base font-extrabold text-[#b91c1c] bg-[#fee2e2] border-2 border-[#0b0f19] rounded-lg px-3 py-1 shadow-[3px_3px_0_#0b0f19]">
              {HERO_COPY.question[lang]}
            </p>

            {/* Monumental Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[60px] font-black leading-[1.06] tracking-[-0.03em] text-[var(--sp-ink)]">
              {HERO_COPY.titleLead[lang]}{" "}
              <span className="relative inline-block mt-1">
                <span className="relative z-10 px-2 py-0.5 bg-[#facc15] text-[#0b0f19] border-[3px] border-[#0b0f19] shadow-[5px_5px_0_#0b0f19] rounded-md inline-block -rotate-1">
                  {HERO_COPY.titleAccent[lang]}
                </span>
              </span>
            </h1>

            <p className="max-w-2xl text-[15px] sm:text-lg font-medium leading-relaxed text-[var(--sp-muted)]">
              {HERO_COPY.description[lang]}
            </p>

            {/* Hero Truck Showcase Strip (Skeuomorphic riveted photo bezel!) */}
            <div className="sp-card p-2.5 sm:p-3 overflow-hidden">
              <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-xl border-2 border-[#0b0f19] bg-[#0b1929]">
                <Image
                  src="/images/sampurna/hero-truck.jpg"
                  alt="Sampurna Septic Tank red-and-yellow vacuum suction truck in Hyderabad residential colony"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/85 via-transparent to-[#0b0f19]/20"
                  aria-hidden="true"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="font-mono text-[10px] font-black uppercase bg-[#0b0f19]/90 text-[#facc15] px-2.5 py-1 rounded border border-[#facc15]/60">
                    CAM-01 // HYD-500068
                  </span>
                  <span className="font-mono text-[10px] font-black uppercase bg-[#dc2626] text-white px-2.5 py-1 rounded border border-white/30">
                    PRESS COLONY BASE
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-bold text-[#facc15]">
                      {BRAND.nameTe}
                    </p>
                    <p className="text-sm sm:text-base font-black leading-tight">
                      {lang === "en"
                        ? "Heavy-Duty Sealed Vacuum Tanker • Coiled Green Hoses"
                        : "హైటెక్ సీల్డ్ వాక్యూమ్ ట్యాంకర్ • పొడవైన పైపులు"}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#16a34a] px-2.5 py-1 font-mono text-[10px] font-black uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    READY
                  </span>
                </div>
              </div>
            </div>

            {/* Tactile Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${BRAND.primaryPhone}`}
                onClick={() => sfxEnabled && playTactileClick("relay")}
                className="sp-btn inline-flex items-center justify-center gap-2.5 bg-[#dc2626] text-white px-6 py-3.5 text-sm sm:text-base font-black uppercase tracking-wide pulse-emergency"
              >
                <Phone className="h-5 w-5" />
                <span className="tabular-nums">{HERO_COPY.callCta[lang]}</span>
              </a>

              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfxEnabled && playTactileClick("switch")}
                className="sp-btn inline-flex items-center justify-center gap-2.5 bg-[#16a34a] text-white px-6 py-3.5 text-sm sm:text-base font-black"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{HERO_COPY.whatsappCta[lang]}</span>
              </a>

              <a
                href="#media"
                onClick={() => sfxEnabled && playTactileClick("switch")}
                className="sp-btn inline-flex items-center justify-center gap-2 bg-[var(--sp-surface)] text-[var(--sp-ink)] px-5 py-3.5 text-sm sm:text-base font-extrabold"
              >
                <Play className="h-4 w-4 fill-current text-[#dc2626]" />
                <span>{HERO_COPY.watchVideoCta[lang]}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Interactive Skeuomorphic Vacuum Control Console */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-4"
          >
            <VacuumConsole lang={lang} sfxEnabled={sfxEnabled} />

            {/* Brand Tagline Stamp Card */}
            <div className="sp-card w-full max-w-[430px] px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284c7] text-white border-2 border-[#0b0f19]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-black text-[var(--sp-ink)] leading-tight">
                    “{BRAND.tagline[lang]}”
                  </p>
                  <p className="text-[11px] font-semibold text-[var(--sp-muted)]">
                    {lang === "en" ? BRAND.tagline.te : BRAND.tagline.en}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] font-black uppercase bg-[#0b0f19] text-[#facc15] px-2 py-1 rounded shrink-0">
                24/7
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Column Trust Telemetry Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {HERO_COPY.trustItems.map((item, idx) => (
            <div
              key={idx}
              className="sp-card sp-card-hover p-4 sm:p-5 flex items-center gap-4"
            >
              <span className="sp-rivet !absolute top-2 right-2" aria-hidden="true" />
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#0b0f19] font-mono text-sm font-black shadow-[3px_3px_0_#0b0f19] ${
                  idx === 0
                    ? "bg-[#facc15] text-[#0b0f19]"
                    : idx === 1
                    ? "bg-[#16a34a] text-white"
                    : "bg-[#0284c7] text-white"
                }`}
              >
                0{idx + 1}
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg sm:text-xl font-black text-[var(--sp-ink)] leading-tight">
                  {item.value[lang]}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-[var(--sp-muted)] mt-0.5">
                  {item.label[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
