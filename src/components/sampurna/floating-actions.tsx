"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND, buildWhatsAppUrl, type Language } from "@/data/sampurna-data";

interface FloatingActionsProps {
  lang: Language;
}

export function FloatingActions({ lang }: FloatingActionsProps) {
  const [showDesktopDock, setShowDesktopDock] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowDesktopDock(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    lang === "en"
      ? "Hello Sampurna Septic Tank, I need urgent 10-minute septic tank cleaning service."
      : "నమస్కారం సంపూర్ణ సెప్టిక్ ట్యాంక్, నాకు అత్యవసర సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవ కావాలి."
  );

  return (
    <>
      {/* Desktop Floating Action Dock (appears after scrolling past hero console) */}
      <div
        className={`hidden sm:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2.5 transition-all duration-300 ${
          showDesktopDock
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!showDesktopDock}
      >
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          tabIndex={showDesktopDock ? 0 : -1}
          className="sp-btn inline-flex items-center gap-2 bg-[#16a34a] text-white px-4 py-2.5 text-xs font-black uppercase tracking-wider"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${BRAND.primaryPhone}`}
          aria-label={`Call ${BRAND.primaryPhone}`}
          tabIndex={showDesktopDock ? 0 : -1}
          className="sp-btn inline-flex items-center gap-2 bg-[#dc2626] text-white px-4 py-2.5 text-xs font-black uppercase tracking-wider pulse-emergency"
        >
          <Phone className="h-4 w-4" />
          <span className="font-mono tabular-nums">{BRAND.primaryPhone}</span>
        </a>
      </div>

      {/* Mobile Bottom Sticky Bar */}
      <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 bg-[#0b0f19] border-t-[3px] border-[#facc15] px-3 py-2 flex items-center gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
        <a
          href={`tel:${BRAND.primaryPhone}`}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#dc2626] text-white py-2.5 text-xs font-black uppercase tracking-wide border border-white/25"
        >
          <Phone className="h-4 w-4" />
          <span className="font-mono tabular-nums">{BRAND.primaryPhone}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#16a34a] text-white py-2.5 text-xs font-black uppercase tracking-wide border border-white/25"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{lang === "en" ? "WhatsApp" : "వాట్సాప్"}</span>
        </a>
      </div>
    </>
  );
}
