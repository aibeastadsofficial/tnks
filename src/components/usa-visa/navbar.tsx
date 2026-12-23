"use client";

import React, { useState } from "react";
import { Menu, X, PhoneCall, MessageCircle, Star, ShieldCheck } from "lucide-react";
import { VISA_BRAND } from "@/data/usa-visa-data";
import { UsaVisaLogo } from "./usa-visa-logo";

const NAV_LINKS = [
  { label: "Visa Categories", href: "#categories" },
  { label: "Why Choose Us", href: "#guarantees" },
  { label: "Visa Process", href: "#process" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      {/* Top Patriotic Trust Strip echoing the banner bottom bar */}
      <div className="bg-[#0A1E46] text-white text-xs border-b border-white/10">
        <div className="traders-container py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="hidden md:flex items-center gap-2 text-amber-300 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
            <span className="text-white/95">
              Genuine Process <span className="text-sky-300 mx-1.5">|</span> No Advance Payment{" "}
              <span className="text-sky-300 mx-1.5">|</span> Fast Confirmation{" "}
              <span className="text-sky-300 mx-1.5">|</span> 24/7 Support
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#DC2626] text-white font-semibold text-[11px] tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              All USA Visa Categories
            </span>

            <a
              href={`${VISA_BRAND.whatsappUrl}?text=${encodeURIComponent(
                "Hello USA Visa Services, I would like assistance with my US visa application."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp: {VISA_BRAND.phoneRaw}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="traders-container h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <a href="#top" aria-label="USA Visa Services Home" className="shrink-0">
          <UsaVisaLogo compact />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 hover:text-[#0A1E46] relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#DC2626] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={VISA_BRAND.telUrl}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 text-[#0A1E46] hover:border-[#0A1E46] hover:bg-slate-50 text-sm font-bold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#DC2626]" />
            <span>{VISA_BRAND.phoneRaw}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold shadow-sm transition-colors"
          >
            Free Assessment
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 text-[#0A1E46] hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-lg">
          <div className="flex flex-col gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <div className="font-bold text-[#0A1E46]">
                Genuine Process · No Advance Payment · 24/7 Support
              </div>
              <div className="text-slate-600 mt-0.5">Helpline: {VISA_BRAND.phoneDisplay}</div>
            </div>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <a
                href={VISA_BRAND.telUrl}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 text-[#0A1E46] text-sm font-semibold"
              >
                <PhoneCall className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={`${VISA_BRAND.whatsappUrl}?text=${encodeURIComponent(
                  "Hello USA Visa Services, I need assistance with a USA visa."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
