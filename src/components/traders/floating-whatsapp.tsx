import React from "react";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/traders-data";

export function FloatingWhatsapp() {
  return (
    <a
      href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
        "Hello International Traders, I would like to enquire about Export & Import services."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with International Traders at ${BRAND.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-xl shadow-emerald-950/30 border border-emerald-300/30 transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp {BRAND.phoneRaw}</span>
    </a>
  );
}
