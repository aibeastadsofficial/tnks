"use client";

import React, { useState } from "react";
import { MessageCircle, PhoneCall, Send, CheckCircle2, ShieldCheck, Copy, Check } from "lucide-react";
import { BRAND } from "@/data/traders-data";

export function ContactQuoteSection() {
  const [tradeType, setTradeType] = useState("Export");
  const [freightMode, setFreightMode] = useState("Sea Freight (FCL / LCL)");
  const [incoterm, setIncoterm] = useState("FOB");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [route, setRoute] = useState("");
  const [details, setDetails] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const buildMessage = () => {
    const lines = [
      "Hello International Traders,",
      `Inquiry Type: ${tradeType}`,
      `Freight Mode: ${freightMode}`,
      `Preferred Incoterm: ${incoterm}`,
      name ? `Contact Name: ${name}` : "",
      company ? `Company: ${company}` : "",
      phone ? `Phone / WhatsApp: ${phone}` : "",
      route ? `Origin / Destination: ${route}` : "",
      details ? `Cargo / Requirement: ${details}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildMessage();
    setSubmittedSummary(message);
    window.open(
      `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="traders-container">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Trade Desk Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D92329] mb-2.5">
                <span className="h-[2px] w-6 bg-[#D92329]" />
                <span>Trade Inquiry Desk</span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
                Start Your Next Export or Import Shipment
              </h2>
              <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
                Send your trade requirement directly to Proprietor{" "}
                <strong className="text-[#0B1F3A]">{BRAND.proprietor}</strong> via WhatsApp or
                phone for a prompt commercial quote.
              </p>
            </div>

            <div className="rounded-2xl bg-[#071427] text-white p-6 space-y-4 border border-sky-400/20">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  Direct Contact Details
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-slate-400 text-xs">Business Name</div>
                  <div className="font-[family-name:var(--font-display)] font-bold text-base">
                    {BRAND.name} ({BRAND.subtitle})
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-xs">Proprietor</div>
                  <div className="font-semibold text-amber-300">{BRAND.proprietor}</div>
                </div>
                <div>
                  <div className="text-slate-400 text-xs">GST Registration No</div>
                  <div className="font-mono font-bold text-white inline-block mt-0.5 px-2.5 py-0.5 rounded bg-[#D92329]">
                    {BRAND.gstNo}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-xs">Phone / WhatsApp</div>
                  <div className="font-mono font-bold text-lg text-white">
                    {BRAND.phoneDisplay}
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                    "Hello International Traders, I would like to discuss a shipment quote."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BRAND.telUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Directly</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Trade Quote Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#F4F7FB] border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B1F3A]">
                    Request Export / Import Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Prepares a structured inquiry and opens WhatsApp directly with our desk.
                  </p>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                  {BRAND.phoneRaw}
                </span>
              </div>

              {/* Trade Type Selector Pills */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Operation Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {["Export", "Import", "Global Trade", "Business Solutions"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTradeType(option)}
                      className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        tradeType === option
                          ? "bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-sky-400"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="freightMode"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Freight Mode
                  </label>
                  <select
                    id="freightMode"
                    value={freightMode}
                    onChange={(e) => setFreightMode(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  >
                    <option>Sea Freight (FCL / LCL)</option>
                    <option>Air Freight (Priority Cargo)</option>
                    <option>Multimodal (Sea + Air)</option>
                    <option>Trade Consulting / Sourcing</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="incoterm"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Preferred Incoterm
                  </label>
                  <select
                    id="incoterm"
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  >
                    <option value="FOB">FOB (Free On Board)</option>
                    <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                    <option value="CFR">CFR (Cost &amp; Freight)</option>
                    <option value="EXW">EXW (Ex Works)</option>
                    <option value="DDP">DDP (Delivered Duty Paid)</option>
                    <option value="Advise Me">Advise Me</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Company Name
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional business / firm name"
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contactPhone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contactPhone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tradeRoute"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Origin / Destination Port or Country
                  </label>
                  <input
                    id="tradeRoute"
                    type="text"
                    value={route}
                    onChange={(e) => setRoute(e.target.value)}
                    placeholder="e.g., India to Dubai / Singapore"
                    className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cargoDetails"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Cargo / Requirement Details *
                </label>
                <textarea
                  id="cargoDetails"
                  rows={3}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe products/goods, approximate volume or container size (20ft / 40ft / LCL / Air kg), and target timeline..."
                  className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1F3A]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D92329] hover:bg-[#B3191E] text-white font-bold text-base shadow-md transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Inquiry via WhatsApp</span>
              </button>

              {submittedSummary && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-950 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Inquiry Prepared &amp; WhatsApp Opened</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-emerald-900 bg-white/80 rounded-xl p-3 border border-emerald-200">
                    {submittedSummary}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
