import React from "react";
import { MessageCircle } from "lucide-react";
import { VISA_BRAND } from "@/data/usa-visa-data";

export function FloatingWhatsapp() {
  return (
    <a
      href={`${VISA_BRAND.whatsappUrl}?text=${encodeURIComponent(
        "Hello USA Visa Services, I need assistance with a US Visa application."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with USA Visa Services at ${VISA_BRAND.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-xl shadow-emerald-950/30 border border-emerald-300/35 transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp {VISA_BRAND.phoneRaw}</span>
    </a>
  );
}
