"use client";

import { useState } from "react";
import { Menu, Phone, Volume2, VolumeX, X, Zap } from "lucide-react";
import {
  BRAND,
  DESIGN_MODES,
  MARQUEE_ITEMS,
  NAV_ITEMS,
  PHONE_LINES,
  type DesignMode,
  type Language,
} from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";
import { BrandMark } from "./brand-mark";

interface SiteHeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  designMode: DesignMode;
  onDesignModeChange: (mode: DesignMode) => void;
  sfxEnabled: boolean;
  onSfxToggle: () => void;
}

export function SiteHeader({
  lang,
  onLanguageChange,
  designMode,
  onDesignModeChange,
  sfxEnabled,
  onSfxToggle,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const marqueeItems = MARQUEE_ITEMS[lang];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Brutalist Scrolling Dispatch Ticker */}
      <div className="bg-[#0b0f19] text-[#facc15] border-b-2 border-[#0b0f19] overflow-hidden select-none">
        <div className="sp-marquee-track py-1.5 font-mono text-[11px] sm:text-xs font-bold tracking-wider">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 px-4 whitespace-nowrap"
            >
              <Zap className="h-3 w-3 text-[#ef4444] fill-current shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Tactile Navigation Bar */}
      <div
        className="backdrop-blur-md transition-colors duration-200"
        style={{
          background:
            designMode === "brutal"
              ? "#FFD400"
              : designMode === "neumorph"
              ? "rgba(224,231,239,0.94)"
              : designMode === "skeuo"
              ? "linear-gradient(180deg, #f1f5f9 0%, #cbd5e1 100%)"
              : "rgba(242,246,250,0.94)",
          borderBottom:
            designMode === "neumorph"
              ? "1px solid rgba(255,255,255,0.75)"
              : "3px solid #0b0f19",
          boxShadow:
            designMode === "neumorph"
              ? "0 10px 22px -12px rgba(130,148,170,0.55)"
              : "0 4px 16px -8px rgba(11,15,25,0.28)",
        }}
      >
        <div className="sampurna-container flex h-[68px] sm:h-[74px] items-center justify-between gap-2 sm:gap-3">
          {/* Brand */}
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2 sm:gap-2.5 group shrink"
            aria-label="Sampurna Septic Tank home"
          >
            <BrandMark className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:-rotate-3" />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-[14px] sm:text-[17px] font-black tracking-tight text-[#0b0f19]">
                {lang === "en" ? BRAND.nameEn : BRAND.nameTe}
              </p>
              <p className="truncate text-[10px] sm:text-[11px] font-bold text-[#0b4f82]">
                {lang === "en" ? BRAND.nameTe : BRAND.nameEn}
              </p>
            </div>
          </a>

          {/* Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[13px] font-extrabold uppercase tracking-wide text-[#0b0f19] hover:text-[#dc2626] transition-colors whitespace-nowrap"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          {/* Controls Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Live Design Mode Switcher (desktop compact) */}
            <div
              role="group"
              aria-label="Design system mode"
              className="hidden md:inline-flex items-center sp-well p-1 gap-0.5"
            >
              {DESIGN_MODES.map((mode) => {
                const active = designMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    title={`${mode.label.en}: ${mode.shortDesc.en}`}
                    onClick={() => {
                      if (sfxEnabled) playTactileClick("mode");
                      onDesignModeChange(mode.id);
                    }}
                    aria-pressed={active}
                    className={`rounded-lg px-2 py-1 font-mono text-[10px] font-extrabold tracking-wider transition-all ${
                      active
                        ? "bg-[#0b0f19] text-[#facc15] shadow-sm"
                        : "text-[#334155] hover:text-[#0b0f19] hover:bg-white/50"
                    }`}
                  >
                    {mode.code}
                  </button>
                );
              })}
            </div>

            {/* Tactile SFX toggle */}
            <button
              type="button"
              onClick={onSfxToggle}
              aria-label={sfxEnabled ? "Mute click sound effects" : "Enable click sound effects"}
              title={sfxEnabled ? "Click SFX On" : "Click SFX Off"}
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center sp-nm-pill text-[#0b0f19] hover:text-[#0284c7]"
            >
              {sfxEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 opacity-60" />
              )}
            </button>

            {/* Language Switcher */}
            <div
              role="group"
              aria-label="Choose language"
              className="inline-flex items-center sp-well p-0.5"
            >
              <button
                type="button"
                onClick={() => {
                  if (sfxEnabled) playTactileClick("switch");
                  onLanguageChange("en");
                }}
                aria-pressed={lang === "en"}
                className={`rounded-md px-2 sm:px-2.5 py-1 text-[11px] font-extrabold transition-all ${
                  lang === "en"
                    ? "bg-[#0b0f19] text-white"
                    : "text-[#1e293b] hover:text-[#0b0f19]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => {
                  if (sfxEnabled) playTactileClick("switch");
                  onLanguageChange("te");
                }}
                aria-pressed={lang === "te"}
                className={`rounded-md px-2 sm:px-2.5 py-1 text-[11px] font-extrabold transition-all ${
                  lang === "te"
                    ? "bg-[#0b0f19] text-white"
                    : "text-[#1e293b] hover:text-[#0b0f19]"
                }`}
              >
                తె
              </button>
            </div>

            {/* Emergency Call Pill */}
            <a
              href={`tel:${BRAND.primaryPhone}`}
              className="hidden sm:inline-flex items-center gap-1.5 sp-btn bg-[#dc2626] text-white px-3.5 py-2 text-xs sm:text-[13px] font-black pulse-emergency"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums font-mono">{BRAND.primaryPhone}</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="xl:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center sp-well text-[#0b0f19]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Drawer */}
        {menuOpen && (
          <div className="xl:hidden border-t-2 border-[#0b0f19] bg-[var(--sp-surface)] px-4 pb-5 pt-3 shadow-xl">
            {/* Design Mode Switcher inside drawer for mobile */}
            <div className="md:hidden mb-4">
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--sp-muted)] mb-2">
                {lang === "en" ? "Switch Design Style" : "డిజైన్ స్టైల్ మార్చండి"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DESIGN_MODES.map((mode) => {
                  const active = designMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        if (sfxEnabled) playTactileClick("mode");
                        onDesignModeChange(mode.id);
                      }}
                      className={`rounded-xl px-3 py-2 text-left border-2 transition-all ${
                        active
                          ? "bg-[#0b0f19] border-[#0b0f19] text-[#facc15]"
                          : "bg-white/70 border-[#0b0f19]/20 text-[#0b0f19]"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-black block">
                        [{mode.code}]
                      </span>
                      <span className="text-xs font-extrabold block">
                        {mode.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-extrabold text-[var(--sp-ink)] hover:bg-[#facc15]/30"
                >
                  {item.label[lang]}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#0b0f19]/15 grid gap-2">
              {PHONE_LINES.map((line) => (
                <a
                  key={line.number}
                  href={`tel:${line.number}`}
                  className={`flex items-center justify-between sp-btn px-3.5 py-2.5 text-sm font-black ${
                    line.isPrimary
                      ? "bg-[#dc2626] text-white"
                      : "bg-white text-[#0b0f19]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-mono tabular-nums">
                    <Phone className="h-4 w-4" />
                    {line.display}
                  </span>
                  <span className="text-[11px] font-bold opacity-90">
                    {line.badge?.[lang]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subtle hazard trim under header */}
      <div className="sp-hazard-stripe-thin w-full" aria-hidden="true" />
    </header>
  );
}
