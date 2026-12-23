"use client";

import React, { useState } from "react";
import { Menu, X, PhoneCall, MessageCircle, ShieldCheck, UserCheck } from "lucide-react";
import { BRAND } from "@/data/traders-data";
import { BrandLogo } from "./brand-logo";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Global Network", href: "#network" },
  { label: "About & Trust", href: "#about" },
  { label: "Trade Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Credential Bar echoing the banner's bottom dark strip */}
      <div className="bg-[#071427] text-white text-xs border-b border-white/10">
        <div className="traders-container py-2 flex flex-wrap items-center justify-between gap-2">
          <p className="hidden md:block text-sky-200/90 font-medium italic tracking-wide">
            {BRAND.topTagline}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 w-full md:w-auto justify-between md:justify-end">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#D92329] text-white font-mono text-[11px] font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              GST No: {BRAND.gstNo}
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-amber-300 font-medium">
              <UserCheck className="w-3.5 h-3.5 shrink-0 text-amber-400" />
              Proprietor: <strong className="text-white font-semibold">{BRAND.proprietor}</strong>
            </span>

            <a
              href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                "Hello International Traders, I would like to discuss an Export/Import inquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{BRAND.phoneRaw}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="traders-container h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <a href="#top" aria-label="International Traders Home" className="shrink-0">
          <BrandLogo compact />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#D92329] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BRAND.telUrl}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 text-slate-800 hover:border-[#0B1F3A] hover:bg-slate-50 text-sm font-semibold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#0B1F3A]" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#D92329] hover:bg-[#B3191E] text-white text-sm font-bold shadow-sm transition-colors"
          >
            Request Quote
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-100"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-lg">
          <div className="flex flex-col gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
              <div className="font-semibold text-[#0B1F3A]">
                Proprietor: {BRAND.proprietor}
              </div>
              <div className="font-mono text-slate-600">GST No: {BRAND.gstNo}</div>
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
                href={BRAND.telUrl}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 text-[#0B1F3A] text-sm font-semibold"
              >
                <PhoneCall className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                  "Hello International Traders, I would like to request an Export/Import quote."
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
