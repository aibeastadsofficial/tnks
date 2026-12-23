"use client";

import React from "react";
import { ArrowRight, MessageCircle, ShieldCheck, Anchor, Plane } from "lucide-react";
import { BRAND, FIVE_PILLARS, type ServicePillar } from "@/data/traders-data";
import { BrandEmblem } from "./brand-logo";
import { PillarIcon } from "./pillar-icon";

interface HeroSectionProps {
  activePillarId: ServicePillar["id"];
  onSelectPillar: (id: ServicePillar["id"]) => void;
}

export function HeroSection({ activePillarId, onSelectPillar }: HeroSectionProps) {
  const handlePillarClick = (id: ServicePillar["id"]) => {
    onSelectPillar(id);
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="top" className="relative overflow-hidden bg-[#071427] text-white">
      {/* Background Port + Cargo Ship + Airplane Visual */}
      <div className="absolute inset-0">
        <img
          src="/images/traders/hero-port-logistics.jpg"
          alt="Container port gantry cranes, cargo vessel, and freight aircraft representing International Traders Export and Import"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(7,20,39,0.95) 0%, rgba(11,31,58,0.86) 52%, rgba(7,20,39,0.68) 100%)",
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 traders-container pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            {/* Top Tagline Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-sky-300/25 backdrop-blur-sm text-sky-200 text-xs sm:text-sm font-medium italic">
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span>{BRAND.topTagline}</span>
            </div>

            {/* Brand Emblem + Headline & Export/Import Ribbon */}
            <div className="space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 border border-sky-300/30 backdrop-blur-sm shadow-lg shrink-0">
                  <BrandEmblem variant="light" size={64} />
                </div>
                <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.04]">
                  <span className="text-white block sm:inline">International </span>
                  <span className="text-[#FF3B41] italic sm:not-italic">Traders</span>
                </h1>
              </div>

              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-md bg-[#0F2D59] border border-sky-400/35 shadow-md">
                <span className="h-[2px] w-6 bg-white/75 rounded-full" />
                <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-white">
                  {BRAND.subtitle}
                </span>
                <span className="h-[2px] w-6 bg-white/75 rounded-full" />
              </div>
            </div>

            {/* Secondary Tagline */}
            <p className="text-xl sm:text-2xl font-semibold text-amber-300 italic tracking-wide">
              {BRAND.heroTagline}
            </p>

            <p className="max-w-2xl text-slate-200 text-base sm:text-lg leading-relaxed">
              Your dependable partner for ocean &amp; air freight forwarding, customs-compliant
              exports and imports, global supplier sourcing, and scalable B2B trade execution
              across international borders.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                  "Hello International Traders, I would like to discuss Export & Import services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/30 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp: {BRAND.phoneRaw}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D92329] hover:bg-[#B3191E] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-950/30 transition-all"
              >
                <span>Request Trade Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#network"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-colors"
              >
                <span>Explore Global Routes</span>
              </a>
            </div>
          </div>

          {/* Right-side Credential & Freight Readiness Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#0B1F3A]/85 backdrop-blur-md border border-sky-300/20 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300 font-bold">
                    Registered Trade Entity
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white mt-0.5">
                    {BRAND.name}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  <ShieldCheck className="w-5 h-5" />
                </span>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-300">GSTIN</dt>
                  <dd className="font-mono font-semibold text-white bg-[#D92329]/90 px-2.5 py-0.5 rounded text-xs sm:text-sm">
                    {BRAND.gstNo}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-300">Proprietor</dt>
                  <dd className="font-semibold text-amber-300 text-right">{BRAND.proprietor}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-300">Direct / WhatsApp</dt>
                  <dd className="font-mono font-semibold text-white">{BRAND.phoneDisplay}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <Anchor className="w-5 h-5 text-sky-300 shrink-0" />
                  <div className="text-xs leading-tight">
                    <div className="font-bold text-white">Ocean Cargo</div>
                    <div className="text-slate-300">FCL &amp; LCL</div>
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2.5">
                  <Plane className="w-5 h-5 text-amber-300 shrink-0" />
                  <div className="text-xs leading-tight">
                    <div className="font-bold text-white">Air Freight</div>
                    <div className="text-slate-300">Priority Dispatch</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Signature Circular Service Badges docked at the bottom of the Hero */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-white/15">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {FIVE_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handlePillarClick(pillar.id)}
                  className={`group text-left rounded-xl p-3.5 sm:p-4 border transition-all flex items-center gap-3.5 ${
                    isActive
                      ? "bg-white text-[#0B1F3A] border-amber-400 shadow-lg"
                      : "bg-white/10 hover:bg-white/15 text-white border-white/15 backdrop-blur-sm"
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                      isActive
                        ? "bg-[#0B1F3A] text-white border-[#D92329]"
                        : "bg-white text-[#0B1F3A] border-sky-200 group-hover:border-amber-400"
                    }`}
                  >
                    <PillarIcon id={pillar.id} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-[family-name:var(--font-display)] font-bold text-sm leading-tight truncate">
                      {pillar.title}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 truncate ${
                        isActive ? "text-slate-600 font-medium" : "text-sky-200/85"
                      }`}
                    >
                      {pillar.modeTag}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Golden Trust Ribbon echoing "Your Trusted Partner in International Trade" */}
      <div className="relative z-10 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] text-[#071427] py-2.5 px-4 text-center border-t border-amber-200/40">
        <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold italic tracking-wide">
          {BRAND.trustBanner}
        </p>
      </div>
    </section>
  );
}
