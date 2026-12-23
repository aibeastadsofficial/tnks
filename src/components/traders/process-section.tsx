import React from "react";
import { FileText, CheckCircle2 } from "lucide-react";
import { COMPLIANCE_DOCUMENTS, PROCESS_STEPS } from "@/data/traders-data";

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-[#F4F7FB] border-y border-slate-200/80">
      <div className="traders-container">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D92329] mb-2.5">
            <span className="h-[2px] w-6 bg-[#D92329]" />
            <span>How We Work</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
            Structured From Inquiry to Port Clearance
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            A clear four-stage execution flow keeps paperwork accurate, freight predictable, and
            customs clearance smooth.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-2xl font-extrabold text-[#D92329]">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-[#0B1F3A] border border-sky-200">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Trade Documentation & Compliance Strip */}
        <div className="rounded-3xl bg-[#0B1F3A] text-white p-6 sm:p-8 border border-sky-400/20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-[0.18em] mb-2">
                <FileText className="w-4 h-4" />
                <span>Compliance Readiness</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
                Standard Export &amp; Import Documentation Handled
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
              {COMPLIANCE_DOCUMENTS.map((doc) => (
                <div
                  key={doc}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/10 text-xs sm:text-sm font-medium text-sky-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
