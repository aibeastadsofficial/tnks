"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  BRAND,
  NAV_ITEMS,
  PHONE_LINES,
  buildWhatsAppUrl,
  type Language,
} from "@/data/sampurna-data";
import { BrandMark } from "./brand-mark";

interface SiteFooterProps {
  lang: Language;
}

export function SiteFooter({ lang }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0f19] text-slate-200 pb-20 sm:pb-0 border-t-[4px] border-[#0b0f19]">
      <div className="sp-hazard-stripe w-full" aria-hidden="true" />

      <div className="sampurna-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <BrandMark className="h-12 w-12" />
              <div>
                <p className="font-display text-xl font-black text-white leading-tight">
                  {BRAND.nameEn}
                </p>
                <p className="text-sm font-bold text-[#38bdf8]">
                  {BRAND.nameTe}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {lang === "en"
                ? "Hi-tech, completely sealed, odor-free septic tank cleaning service for independent homes, villas, apartments, and commercial buildings across Mansoorabad, Press Colony & Hyderabad."
                : "మన్సూరాబాద్, ప్రెస్ కాలనీ మరియు హైదరాబాద్ అంతటా ఇండిపెండెంట్ ఇళ్లు, విల్లాలు, అపార్ట్‌మెంట్లు మరియు కమర్షియల్ బిల్డింగ్‌లకు దుర్వాసన లేని హైటెక్ సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవలు."}
            </p>

            <p className="mt-5 sp-yellow-plate inline-flex items-center gap-2 px-4 py-1.5 text-sm font-black">
              {BRAND.tagline[lang]}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-widest text-[#facc15] mb-4">
              {lang === "en" ? "Navigation" : "త్వరిత లింకులు"}
            </p>
            <ul className="space-y-2.5 text-sm font-semibold">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-slate-300 hover:text-[#facc15] transition-colors"
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-widest text-[#facc15] mb-4">
              {lang === "en" ? "24/7 Dispatch" : "సంప్రదింపు వివరాలు"}
            </p>
            <div className="space-y-2.5 text-sm">
              {PHONE_LINES.map((line) => (
                <a
                  key={line.number}
                  href={`tel:${line.number}`}
                  className="flex items-center gap-2.5 font-mono font-black text-white hover:text-[#facc15] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#ef4444]" />
                  <span>{line.display}</span>
                </a>
              ))}

              <div className="pt-2 flex items-start gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 text-[#38bdf8] shrink-0 mt-0.5" />
                <span>{BRAND.locationShort[lang]}</span>
              </div>

              <a
                href={buildWhatsAppUrl(
                  "Hello Sampurna Septic Tank, I need septic tank cleaning service."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#16a34a] hover:bg-[#15803d] border-2 border-[#86efac]/40 px-4 py-2 text-xs font-black uppercase text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === "en" ? "WhatsApp Us" : "వాట్సాప్ చేయండి"}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400 sm:pr-44">
          <p>
            © {year} {BRAND.nameEn} ({BRAND.nameTe}).{" "}
            {lang === "en" ? "All rights reserved." : "అన్ని హక్కులు రిజర్వ్ చేయబడినవి."}
          </p>
          <p className="text-[#facc15]/90">{BRAND.tagline.te}</p>
        </div>
      </div>
    </footer>
  );
}
