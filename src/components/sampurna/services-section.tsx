"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Droplets,
  Home,
  Phone,
  ShieldCheck,
  Wind,
} from "lucide-react";
import {
  BRAND,
  SERVICES_LIST,
  type Language,
  type ServiceItem,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceTitle: string) => void;
  sfxEnabled: boolean;
}

const iconMap: Record<ServiceItem["icon"], typeof Home> = {
  home: Home,
  clock: Clock,
  wind: Wind,
  building: Building2,
  droplets: Droplets,
  shield: ShieldCheck,
};

export function ServicesSection({
  lang,
  onSelectService,
  sfxEnabled,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-22 relative">
      <div className="sampurna-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#0b0f19] text-[#facc15] px-3 py-1.5 rounded-md border-2 border-[#0b0f19] shadow-[3px_3px_0_#dc2626]">
              <span>[01]</span>
              <span>
                {lang === "en" ? "Our Cleaning Services" : "మా ప్రధాన సేవలు"}
              </span>
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.1] tracking-tight text-[var(--sp-ink)]">
              {lang === "en"
                ? "Complete Septic Tank Solutions for Homes & Commercial Sites"
                : "ఇంటి మరియు కమర్షియల్ సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవలు"}
            </h2>
            <p className="mt-3 text-base font-medium text-[var(--sp-muted)]">
              {lang === "en"
                ? "Modern vacuum suction machines, trained gloved technicians, and rapid dispatch across Mansoorabad, Press Colony & Hyderabad."
                : "హైటెక్ వాక్యూమ్ మిషన్లు, శిక్షణ పొందిన సిబ్బంది మరియు మన్సూరాబాద్, ప్రెస్ కాలనీ, హైదరాబాద్‌లో వేగవంతమైన అత్యవసర సేవలు."}
            </p>
          </div>

          <a
            href={`tel:${BRAND.primaryPhone}`}
            onClick={() => sfxEnabled && playTactileClick("relay")}
            className="sp-btn inline-flex items-center gap-2 self-start md:self-auto bg-[#facc15] text-[#0b0f19] px-5 py-3 text-sm font-black shrink-0"
          >
            <Phone className="h-4 w-4 text-[#dc2626]" />
            <span>
              {lang === "en" ? "Instant Phone Quote" : "ఫోన్ ద్వారా తక్షణ ధర"}
            </span>
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = iconMap[service.icon];
            const isFeatured = Boolean(service.featured);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.42,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col overflow-hidden ${
                  isFeatured
                    ? "sp-steel-panel text-white"
                    : "sp-card sp-card-hover text-[var(--sp-ink)]"
                }`}
              >
                <span
                  className="sp-rivet !absolute top-2.5 left-2.5 z-20"
                  aria-hidden="true"
                />
                <span
                  className="sp-rivet !absolute top-2.5 right-2.5 z-20"
                  aria-hidden="true"
                />

                {service.image ? (
                  <div className="relative h-48 w-full overflow-hidden border-b-2 border-[#0b0f19] bg-[#0b1929]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt?.[lang] ?? service.title[lang]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/65 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#facc15] text-[#0b0f19] border-2 border-[#0b0f19] shadow-[3px_3px_0_#0b0f19]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="absolute top-3 right-8 font-mono text-[10px] font-black bg-[#0b0f19]/90 text-[#facc15] px-2 py-0.5 rounded border border-[#facc15]/50">
                      SVC-0{idx + 1}
                    </span>
                  </div>
                ) : isFeatured ? (
                  <div className="relative flex h-48 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#dc2626] via-[#b91c1c] to-[#0b0f19] p-6 text-center border-b-2 border-[#facc15]/50">
                    {service.badge && (
                      <span className="absolute right-8 top-3 rounded bg-[#facc15] border-2 border-[#0b0f19] px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-[#0b0f19] shadow-[2px_2px_0_#0b0f19]">
                        {service.badge[lang]}
                      </span>
                    )}
                    {/* Skeuomorphic physical stopwatch bezel */}
                    <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-[5px] border-[#facc15] bg-gradient-to-b from-white to-slate-200 text-[#0b0f19] shadow-[0_12px_28px_rgba(0,0,0,0.5),inset_0_2px_4px_rgba(255,255,255,0.9)]">
                      <span className="text-3xl font-black leading-none text-[#dc2626] font-mono tabular-nums">
                        10
                      </span>
                      <span className="mt-0.5 text-[10px] font-black uppercase tracking-wider text-[#0b0f19]">
                        {lang === "en" ? "MINUTES" : "నిమిషాలు"}
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#fef08a]">
                      {lang === "en"
                        ? "RAPID VACUUM GUARANTEE"
                        : "అత్యవసర స్థలంలో తక్షణ సేవ"}
                    </p>
                  </div>
                ) : (
                  <div className="px-6 pt-6 flex items-center justify-between gap-3">
                    <span className="sp-well inline-flex h-12 w-12 items-center justify-center text-[#0284c7]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] font-black px-2.5 py-1 rounded bg-[#0b0f19]/8 text-[var(--sp-muted)] border border-[#0b0f19]/15">
                      SVC-0{idx + 1}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p
                    className={`font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                      isFeatured ? "text-[#facc15]" : "text-[#0284c7]"
                    }`}
                  >
                    {service.subtitle[lang]}
                  </p>
                  <h3
                    className={`mt-1.5 font-display text-xl font-black leading-snug ${
                      isFeatured ? "text-white" : "text-[var(--sp-ink)]"
                    }`}
                  >
                    {service.title[lang]}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isFeatured ? "text-slate-200" : "text-[var(--sp-muted)]"
                    }`}
                  >
                    {service.description[lang]}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 rounded-xl p-3.5 ${
                      isFeatured
                        ? "bg-white/6 border border-white/12"
                        : "sp-well"
                    }`}
                  >
                    {service.points[lang].map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className={`flex items-start gap-2.5 text-[13px] font-semibold ${
                          isFeatured ? "text-sky-50" : "text-[var(--sp-ink)]"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? "text-[#4ade80]" : "text-[#15803d]"
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playTactileClick("switch");
                        onSelectService(service.title[lang]);
                      }}
                      className={`sp-btn w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-black uppercase tracking-wide ${
                        isFeatured
                          ? "bg-[#facc15] text-[#0b0f19]"
                          : "bg-[var(--sp-surface-elevated)] hover:bg-[#0b0f19] text-[var(--sp-ink)] hover:text-[#facc15]"
                      }`}
                    >
                      <span>
                        {lang === "en"
                          ? "Book This Service"
                          : "ఈ సేవను బుక్ చేయండి"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
