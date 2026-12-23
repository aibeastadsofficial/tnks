"use client";

import React from "react";
import { CheckCircle2, MessageCircle, ArrowUpRight, Ship, Plane } from "lucide-react";
import { BRAND, FIVE_PILLARS, type ServicePillar } from "@/data/traders-data";
import { PillarIcon } from "./pillar-icon";

interface ServicesSectionProps {
  activePillarId: ServicePillar["id"];
  onSelectPillar: (id: ServicePillar["id"]) => void;
}

export function ServicesSection({
  activePillarId,
  onSelectPillar,
}: ServicesSectionProps) {
  const activePillar =
    FIVE_PILLARS.find((item) => item.id === activePillarId) ?? FIVE_PILLARS[0];

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F4F7FB]">
      <div className="traders-container">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D92329] mb-2.5">
            <span className="h-[2px] w-6 bg-[#D92329]" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
            Five Pillars of Global Export &amp; Import
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Every capability highlighted on our trade charter — built to move cargo across ports,
            customs checkpoints, and international markets with clarity.
          </p>
        </div>

        {/* Interactive 5-Pillar Selector + Detailed Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: 5 Service Selector Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {FIVE_PILLARS.map((pillar, index) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-center gap-4 ${
                    isSelected
                      ? "bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-xl shadow-slate-900/10"
                      : "bg-white text-[#0B1F3A] border-slate-200 hover:border-sky-400 hover:shadow-md"
                  }`}
                >
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-2 ${
                      isSelected
                        ? "bg-white text-[#0B1F3A] border-amber-400"
                        : "bg-[#F4F7FB] text-[#0B1F3A] border-slate-200"
                    }`}
                  >
                    <PillarIcon id={pillar.id} className="w-5 h-5" />
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-display)] font-bold text-base sm:text-lg">
                        {pillar.title}
                      </span>
                      <span
                        className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-white/15 text-amber-300"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-0.5 truncate ${
                        isSelected ? "text-sky-200" : "text-slate-500"
                      }`}
                    >
                      {pillar.modeTag}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Pillar Deep Dive + Sea & Air Freight Visual */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#0B1F3A] text-xs font-bold uppercase tracking-wider">
                  <PillarIcon id={activePillar.id} className="w-4 h-4 text-[#D92329]" />
                  {activePillar.title}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {activePillar.modeTag}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] leading-tight">
                {activePillar.headline}
              </h3>

              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                {activePillar.description}
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 gap-3.5">
                {activePillar.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-sm text-slate-700 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                    activePillar.whatsappText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire About {activePillar.title}</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#12335E] text-white font-semibold text-sm transition-colors"
                >
                  <span>Build Custom Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Multimodal Sea & Air Freight Image Card */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-[#0B1F3A] group">
              <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
                <img
                  src="/images/traders/air-sea-freight.jpg"
                  alt="Container cargo ship at sea with commercial freight aircraft overhead"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div
                className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,20,39,0.05) 10%, rgba(7,20,39,0.88) 100%)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                      Multimodal Execution
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-white mt-0.5">
                      Coordinated Ocean Liners &amp; Priority Air Cargo
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                      <Ship className="w-3.5 h-3.5 text-sky-300" />
                      FCL / LCL Sea
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20">
                      <Plane className="w-3.5 h-3.5 text-amber-300" />
                      Express Air
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
