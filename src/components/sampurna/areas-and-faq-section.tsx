"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
} from "lucide-react";
import {
  AREA_ETA_MAP,
  BRAND,
  FAQ_ITEMS,
  SERVICE_AREAS,
  type Language,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface AreasAndFaqSectionProps {
  lang: Language;
  selectedArea: string;
  onSelectArea: (area: string) => void;
  sfxEnabled: boolean;
}

const ZONE_FILTERS = [
  { id: "ALL", label: { en: "All", te: "అన్నీ" } },
  { id: "Primary Base", label: { en: "Primary Base", te: "ప్రధాన కేంద్రం" } },
  { id: "East Zone", label: { en: "East", te: "తూర్పు" } },
  { id: "Central-East", label: { en: "Central", te: "మధ్య" } },
  { id: "South-East", label: { en: "South-East", te: "ఆగ్నేయం" } },
];

export function AreasAndFaqSection({
  lang,
  selectedArea,
  onSelectArea,
  sfxEnabled,
}: AreasAndFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);
  const [zoneFilter, setZoneFilter] = useState<string>("ALL");

  const filteredAreas =
    zoneFilter === "ALL"
      ? SERVICE_AREAS
      : SERVICE_AREAS.filter((a) => a.zone === zoneFilter);

  return (
    <section className="py-16 sm:py-22 relative">
      <div className="sampurna-container">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Service Areas Radar Deck */}
          <div id="areas" className="lg:col-span-6 scroll-mt-28">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#0284c7] text-white px-3 py-1.5 rounded-md border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {lang === "en" ? "[04] COVERAGE RADAR" : "సేవా ప్రాంతాలు"}
              </span>
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-[var(--sp-ink)] leading-[1.1]">
              {lang === "en"
                ? "Serving Mansoorabad, Press Colony & Nearby Hyderabad"
                : "మన్సూరాబాద్, ప్రెస్ కాలనీ మరియు హైదరాబాద్ పరిసరాలు"}
            </h2>
            <p className="mt-3 text-base font-medium text-[var(--sp-muted)]">
              {lang === "en"
                ? "Tap any locality below to lock it into your instant dispatch estimator."
                : "వేగవంతమైన ట్యాంకర్ రాక కోసం మీ ప్రాంతాన్ని ఎంచుకుని బుకింగ్ ఫారమ్ నింపండి."}
            </p>

            <div className="mt-6 sp-card p-5 sm:p-6">
              <span className="sp-rivet !absolute top-2.5 left-2.5" aria-hidden="true" />
              <span className="sp-rivet !absolute top-2.5 right-2.5" aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b-2 border-[#0b0f19]/12 px-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#dc2626] text-white border-2 border-[#0b0f19] shadow-[2px_2px_0_#0b0f19]">
                    <Navigation className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--sp-muted)]">
                      {lang === "en" ? "HQ DISPATCH BASE" : "ప్రధాన కేంద్రం"}
                    </p>
                    <p className="text-sm sm:text-base font-black text-[var(--sp-ink)]">
                      {BRAND.locationShort[lang]}
                    </p>
                  </div>
                </div>

                <a
                  href={BRAND.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-btn inline-flex items-center gap-1.5 bg-[#facc15] text-[#0b0f19] px-3.5 py-2 text-xs font-black"
                >
                  <span>{lang === "en" ? "Maps" : "మ్యాప్"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Zone Filter Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {ZONE_FILTERS.map((z) => {
                  const active = zoneFilter === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playTactileClick("switch");
                        setZoneFilter(z.id);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-all ${
                        active
                          ? "bg-[#0b0f19] text-[#facc15] border-2 border-[#0b0f19]"
                          : "sp-well text-[var(--sp-muted)] hover:text-[var(--sp-ink)]"
                      }`}
                    >
                      {z.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Area Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredAreas.map((area) => {
                  const displayName = lang === "en" ? area.name : area.nameTe;
                  const isActive =
                    selectedArea === area.name || selectedArea === area.nameTe;
                  const isPrimary = area.zone === "Primary Base";
                  const eta = AREA_ETA_MAP[area.name] ?? "15–30 min";

                  return (
                    <button
                      key={area.name}
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playTactileClick("switch");
                        onSelectArea(displayName);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? "bg-[#0b0f19] text-[#facc15] border-2 border-[#0b0f19] shadow-[3px_3px_0_#dc2626]"
                          : isPrimary
                          ? "sp-yellow-plate"
                          : "sp-well hover:bg-[var(--sp-surface-elevated)] text-[var(--sp-ink)]"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0 font-extrabold text-sm">
                        <MapPin
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isActive
                              ? "text-[#facc15]"
                              : isPrimary
                              ? "text-[#dc2626]"
                              : "text-[#0284c7]"
                          }`}
                        />
                        <span className="truncate">{displayName}</span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold shrink-0 px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-[#0b0f19]/10 text-[#0b0f19]"
                        }`}
                      >
                        <Clock className="h-2.5 w-2.5" />
                        {eta}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs font-semibold text-[var(--sp-muted)]">
                {lang === "en"
                  ? "Don’t see your colony listed? Call us — we cover all residential & commercial zones across Hyderabad."
                  : "మీ కాలనీ పేరు ఇందులో లేకపోతే మాకు కాల్ చేయండి — హైదరాబాద్ అంతటా మేము సేవలు అందిస్తాము."}
              </p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div id="faq" className="lg:col-span-6 scroll-mt-28">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#16a34a] text-white px-3 py-1.5 rounded-md border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
              <span>[05]</span>
              <span>
                {lang === "en" ? "FAQ & ANSWERS" : "తరచుగా అడిగే ప్రశ్నలు"}
              </span>
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight text-[var(--sp-ink)] leading-[1.1]">
              {lang === "en"
                ? "Frequently Asked Questions"
                : "మీ సందేహాలకు స్పష్టమైన సమాధానాలు"}
            </h2>
            <p className="mt-3 text-base font-medium text-[var(--sp-muted)]">
              {lang === "en"
                ? "Clear answers about odor-free suction, 10-minute dispatch speed, and narrow lane access."
                : "మా దుర్వాసన లేని హైటెక్ క్లీనింగ్, 10 నిమిషాల సేవ మరియు ధరల వివరాలు."}
            </p>

            <div className="mt-6 space-y-3.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === item.id;

                return (
                  <div
                    key={item.id}
                    className={`sp-card overflow-hidden ${
                      isOpen ? "ring-2 ring-[#facc15]" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playTactileClick("switch");
                        setOpenFaq(isOpen ? "" : item.id);
                      }}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-black px-2 py-1 rounded border border-[#0b0f19] shrink-0 ${
                            isOpen
                              ? "bg-[#facc15] text-[#0b0f19]"
                              : "bg-[#0b0f19] text-white"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-[15px] font-black text-[var(--sp-ink)] leading-snug">
                          {item.question[lang]}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#dc2626] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 text-sm font-medium leading-relaxed text-[var(--sp-muted)] border-t-2 border-[#0b0f19]/10">
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
