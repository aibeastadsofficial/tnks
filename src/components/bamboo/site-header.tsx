"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { DEFAULT_WHATSAPP_URL, SHOP_INFO } from "@/data/bamboo-catalogue";
import { BrandMark } from "./brand-mark";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#collection", label: "Collection" },
  { href: "#craft", label: "Our craft" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-[#263e32] text-[#f4e8d3] text-center px-3 py-[7px] sm:px-5 sm:py-2 text-[11px] sm:text-[13px]">
        Handcrafted bamboo products{" "}
        <span className="px-1.5" aria-hidden="true">
          •
        </span>{" "}
        V.V. Puram, Bengaluru
        <a
          href={SHOP_INFO.phones[0].href}
          className="hidden sm:inline ml-[14px] text-[#e3b773] font-bold hover:underline underline-offset-4"
        >
          {SHOP_INFO.phones[0].display}
        </a>
      </div>

      <header className="bg-[#fffdf8] border-b border-[#ddd5c5] sticky top-0 z-20">
        <div className="bamboo-wrap h-[70px] sm:h-[84px] flex items-center justify-between gap-5 relative">
          <BrandMark variant="header" />

          <nav
            id="navigation"
            aria-label="Primary navigation"
            className="hidden min-[651px]:flex items-center gap-[17px] lg:gap-[29px] text-[14px] font-semibold text-[#2a3028]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#92642c] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-[961px]:inline-flex items-center justify-center bg-[#263e32] border border-[#263e32] rounded-[3px] text-white font-bold text-[14px] px-[18px] py-[11px] leading-[1.4] hover:bg-[#395b47] transition-colors"
          >
            WhatsApp us
          </a>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="min-[651px]:hidden border-0 bg-transparent text-[#263e32] p-1.5 -mr-1.5 rounded"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="min-[651px]:hidden absolute top-full left-0 right-0 bg-[#fffdf8] border-b border-[#ddd5c5] flex flex-col items-stretch px-5 py-3 shadow-[0_6px_12px_rgba(0,0,0,0.12)]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-[15px] font-semibold text-[#2a3028] hover:text-[#92642c] border-b border-[#eee6d8] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 mb-1 inline-flex items-center justify-center bg-[#263e32] border border-[#263e32] rounded-[3px] text-white font-bold text-[14px] px-[18px] py-[11px] hover:bg-[#395b47] transition-colors"
            >
              WhatsApp us
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
