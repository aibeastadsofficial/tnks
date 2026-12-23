import React from "react";
import { MessageCircle, PhoneCall, ShieldCheck, UserCheck } from "lucide-react";
import { BRAND } from "@/data/traders-data";
import { BrandLogo } from "./brand-logo";

export function Footer() {
  return (
    <footer className="bg-[#071427] text-white border-t border-white/10">
      {/* Golden Trust Ribbon */}
      <div className="bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] text-[#071427] py-2.5 px-4 text-center">
        <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold italic tracking-wide">
          {BRAND.trustBanner}
        </p>
      </div>

      {/* Main Footer Columns */}
      <div className="traders-container py-12 grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-4">
          <BrandLogo variant="light" />
          <p className="text-sm text-slate-300 leading-relaxed max-w-md">
            {BRAND.topTagline} {BRAND.heroTagline} Reliable ocean &amp; air freight, customs
            documentation, and B2B global trade execution.
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <a href="#services" className="hover:text-white transition-colors">
                Export &amp; Import Services
              </a>
            </li>
            <li>
              <a href="#network" className="hover:text-white transition-colors">
                Global Trade Network
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                Leadership &amp; GST Verification
              </a>
            </li>
            <li>
              <a href="#process" className="hover:text-white transition-colors">
                Trade Execution Process
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">
                Request Quote
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
            Official Trade Credentials
          </h3>
          <div className="space-y-2.5 text-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#D92329] text-white font-mono font-semibold text-xs sm:text-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>GST No: {BRAND.gstNo}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-200">
              <UserCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                Proprietor: <strong className="text-white">{BRAND.proprietor}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                  "Hello International Traders, I would like to connect."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {BRAND.phoneRaw}</span>
              </a>
              <a
                href={BRAND.telUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#050E1C]">
        <div className="traders-container py-4 pb-20 sm:pb-4 sm:pr-52 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name} ({BRAND.subtitle}). All rights reserved.
          </span>
          <span className="font-mono text-slate-300">
            GST: {BRAND.gstNo} · Prop.: {BRAND.proprietor}
          </span>
        </div>
      </div>
    </footer>
  );
}
