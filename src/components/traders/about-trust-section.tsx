"use client";

import React, { useState } from "react";
import { ShieldCheck, Copy, Check, Handshake, PhoneCall, MessageCircle } from "lucide-react";
import { BRAND } from "@/data/traders-data";

export function AboutTrustSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyGst = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.gstNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="traders-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Partnership Handshake Image */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
              <img
                src="/images/traders/trade-handshake.jpg"
                alt="International trade partners shaking hands overlooking a maritime container port"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating Gold Trust Badge */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 rounded-2xl bg-[#0B1F3A] text-white p-4 sm:p-5 border border-amber-400/50 shadow-xl flex items-center gap-4">
              <span className="w-11 h-11 rounded-full bg-amber-400 text-[#071427] flex items-center justify-center shrink-0">
                <Handshake className="w-6 h-6" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300 font-bold">
                  Our Promise
                </p>
                <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold italic">
                  {BRAND.trustBanner}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Corporate Profile & Verified Credentials */}
          <div className="lg:col-span-6 space-y-6 sm:pt-4 lg:pt-0">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D92329] mb-2.5">
                <span className="h-[2px] w-6 bg-[#D92329]" />
                <span>Leadership &amp; Verification</span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
                Built on Direct Accountability &amp; Transparent Trade
              </h2>
              <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
                Led by Proprietor <strong className="text-[#0B1F3A]">{BRAND.proprietor}</strong>,{" "}
                <strong className="text-[#0B1F3A]">{BRAND.name}</strong> delivers straightforward,
                compliant Export and Import partnerships. We bridge international buyers and
                suppliers with clear documentation, dependable shipping schedules, and direct
                communication.
              </p>
            </div>

            {/* Verified Credentials Card */}
            <div className="rounded-2xl bg-[#F4F7FB] border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <span className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] font-bold text-[#0B1F3A]">
                  <ShieldCheck className="w-5 h-5 text-[#16A34A]" />
                  Verified Business Credentials
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  GST Active
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500">
                    Registered GST No
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-[#D92329] text-sm sm:text-base">
                      {BRAND.gstNo}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyGst}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                      aria-label="Copy GST number"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500">
                    Proprietor
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-display)] font-bold text-[#0B1F3A] text-base">
                    {BRAND.proprietor}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                    "Hello Shaik Mahammad Ali, I would like to connect regarding International Traders Export/Import."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {BRAND.phoneRaw}</span>
                </a>
                <a
                  href={BRAND.telUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0B1F3A] text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
