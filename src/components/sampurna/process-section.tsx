"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Gauge, PhoneCall, Truck, Wrench } from "lucide-react";
import { PROCESS_STEPS, type Language } from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface ProcessSectionProps {
  lang: Language;
  onStartBooking: () => void;
  sfxEnabled: boolean;
}

const STEP_ICONS = [PhoneCall, Truck, Gauge, Wrench];

export function ProcessSection({
  lang,
  onStartBooking,
  sfxEnabled,
}: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState(2); // Highlight 10-Min Cleaning by default
  const progressPct = ((activeStep + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section id="process" className="py-16 sm:py-22 relative">
      <div className="sampurna-container">
        <div className="sp-steel-panel p-6 sm:p-10 lg:p-12 overflow-hidden">
          <span className="sp-rivet !absolute top-3.5 left-3.5" aria-hidden="true" />
          <span className="sp-rivet !absolute top-3.5 right-3.5" aria-hidden="true" />
          <span className="sp-rivet !absolute bottom-3.5 left-3.5" aria-hidden="true" />
          <span className="sp-rivet !absolute bottom-3.5 right-3.5" aria-hidden="true" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest bg-[#facc15] text-[#0b0f19] px-3 py-1 rounded border-2 border-black">
                <span>[03]</span>
                <span>
                  {lang === "en" ? "10-Minute Dispatch Protocol" : "పని విధానం"}
                </span>
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black leading-tight text-white">
                {lang === "en"
                  ? "From Your Phone Call to a Clean Tank — Zero Mess"
                  : "మీ కాల్ నుండి పూర్తి శుభ్రత వరకు — 4 సులభ దశలు"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                if (sfxEnabled) playTactileClick("relay");
                onStartBooking();
              }}
              className="sp-btn inline-flex items-center gap-2 self-start lg:self-auto bg-[#facc15] text-[#0b0f19] px-6 py-3 text-sm font-black uppercase tracking-wide shrink-0"
            >
              <span>{lang === "en" ? "Start Dispatch" : "బుకింగ్ ప్రారంభించండి"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive Green Suction Hose Progress Pipe */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-sky-300 mb-2">
              <span>
                {lang === "en"
                  ? "SUCTION PIPELINE SEQUENCE"
                  : "క్లీనింగ్ పురోగతి"}
              </span>
              <span className="text-[#4ade80] font-black">
                PHASE 0{activeStep + 1} / 04 — {Math.round(progressPct)}%
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-[#060d14] border-2 border-slate-600 p-0.5 overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.9)]">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progressPct}%`,
                  background:
                    "linear-gradient(90deg, #16a34a 0%, #4ade80 55%, #facc15 100%)",
                  boxShadow: "0 0 16px rgba(74, 222, 128, 0.55)",
                }}
              />
            </div>
          </div>

          {/* 4 Clickable Phase Modules */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? CheckCircle2;
              const isSelected = activeStep === idx;
              const isCompleted = idx < activeStep;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    if (sfxEnabled) playTactileClick("switch");
                    setActiveStep(idx);
                  }}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col ${
                    isSelected
                      ? "bg-[#facc15] border-[#fef08a] text-[#0b0f19] shadow-[0_14px_30px_-10px_rgba(250,204,21,0.45)] -translate-y-1"
                      : isCompleted
                      ? "bg-white/10 border-[#4ade80]/55 text-white hover:bg-white/14"
                      : "bg-white/6 border-white/15 text-slate-200 hover:bg-white/12"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 font-mono font-black ${
                        isSelected
                          ? "bg-[#0b0f19] text-[#facc15] border-[#0b0f19]"
                          : isCompleted
                          ? "bg-[#16a34a] text-white border-[#86efac]/60"
                          : "bg-slate-800 text-sky-300 border-slate-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span
                      className={`font-mono text-xs font-black px-2 py-0.5 rounded ${
                        isSelected
                          ? "bg-[#0b0f19] text-[#facc15]"
                          : "bg-black/40 text-sky-200"
                      }`}
                    >
                      {item.time[lang]}
                    </span>
                  </div>

                  <p
                    className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                      isSelected ? "text-[#991b1b]" : "text-sky-300"
                    }`}
                  >
                    STEP {item.step}
                  </p>
                  <h3
                    className={`mt-1 font-display text-lg font-black leading-snug ${
                      isSelected ? "text-[#0b0f19]" : "text-white"
                    }`}
                  >
                    {item.title[lang]}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-[13px] leading-relaxed font-medium ${
                      isSelected ? "text-[#0b0f19]/85" : "text-slate-300"
                    }`}
                  >
                    {item.description[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
