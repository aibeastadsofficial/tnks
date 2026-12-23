"use client";

import React, { useState } from "react";
import { Globe2, Anchor, Clock, FileCheck2, MessageCircle } from "lucide-react";
import { BRAND, TRADE_CORRIDORS } from "@/data/traders-data";

const ORIGIN_HUB = { x: 675, y: 232, label: "India Gateways" };

export function GlobalNetworkSection() {
  const [selectedId, setSelectedId] = useState<string>(TRADE_CORRIDORS[0].id);

  const activeCorridor =
    TRADE_CORRIDORS.find((c) => c.id === selectedId) ?? TRADE_CORRIDORS[0];

  return (
    <section
      id="network"
      className="py-16 sm:py-24 bg-[#071427] text-white relative overflow-hidden"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.55) 0%, rgba(7,20,39,0) 70%)",
        }}
      />

      <div className="relative z-10 traders-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-2.5">
              <Globe2 className="w-4 h-4" />
              <span>Global Trade Network</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight">
              Connecting Markets Across Every Major Trade Lane
            </h2>
            <p className="mt-3 text-slate-300 text-base sm:text-lg">
              Select a trade corridor below to inspect active port hubs, transit windows, and
              supported Incoterms.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-sky-400/25 text-xs sm:text-sm text-sky-200">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <span>Active Sea &amp; Air Freight Corridors</span>
          </div>
        </div>

        {/* Corridor Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {TRADE_CORRIDORS.map((corridor) => {
            const isSelected = corridor.id === activeCorridor.id;
            return (
              <button
                key={corridor.id}
                type="button"
                onClick={() => setSelectedId(corridor.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  isSelected
                    ? "bg-[#D92329] text-white border-[#D92329] shadow-lg shadow-red-950/40"
                    : "bg-white/5 text-slate-200 border-white/15 hover:bg-white/10 hover:border-sky-300/40"
                }`}
              >
                {corridor.region}
              </button>
            );
          })}
        </div>

        {/* Map + Active Corridor Details */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Glowing World Route SVG inspired by banner's glowing network map */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0B1F3A]/85 border border-sky-400/20 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-sky-200/80 mb-3">
              <span className="font-mono uppercase tracking-wider">
                Maritime &amp; Air Corridor Map
              </span>
              <span>Click any destination node</span>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl bg-[#051020] border border-white/10">
              <svg
                viewBox="0 0 1000 460"
                className="w-full h-auto block"
                role="img"
                aria-label="Global trade network map showing shipping and air cargo corridors from India"
              >
                <defs>
                  <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="routeArc" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>

                {/* Subtle Grid Lines */}
                <g stroke="#1E3A5F" strokeOpacity="0.35" strokeWidth="1">
                  <line x1="0" y1="115" x2="1000" y2="115" />
                  <line x1="0" y1="230" x2="1000" y2="230" />
                  <line x1="0" y1="345" x2="1000" y2="345" />
                  <line x1="250" y1="0" x2="250" y2="460" />
                  <line x1="500" y1="0" x2="500" y2="460" />
                  <line x1="750" y1="0" x2="750" y2="460" />
                </g>

                {/* Stylized Continental Silhouettes */}
                <g fill="#16355E" stroke="#25548C" strokeWidth="1">
                  {/* North America */}
                  <path d="M120 90 L285 75 L325 130 L275 185 L235 215 L185 200 L145 145 Z" />
                  {/* South America */}
                  <path d="M265 245 L335 255 L365 315 L315 405 L280 390 L255 305 Z" />
                  {/* Europe */}
                  <path d="M445 80 L545 75 L560 135 L490 155 L445 135 Z" />
                  {/* Africa */}
                  <path d="M450 175 L555 170 L600 245 L555 360 L495 350 L460 250 Z" />
                  {/* Middle East + Asia */}
                  <path d="M565 155 L645 140 L710 100 L855 110 L875 185 L815 245 L750 285 L685 255 L635 235 L580 215 Z" />
                  {/* Australia */}
                  <path d="M785 315 L885 310 L905 375 L825 395 L775 355 Z" />
                </g>

                {/* All Corridor Curves (dimmed) + Active Corridor Curves (highlighted) */}
                {TRADE_CORRIDORS.map((corridor) => {
                  const isActive = corridor.id === activeCorridor.id;
                  return corridor.mapCoords.map((pt, idx) => {
                    const midX = (ORIGIN_HUB.x + pt.x) / 2;
                    const midY = Math.min(ORIGIN_HUB.y, pt.y) - 48;
                    const d = `M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${midX} ${midY} ${pt.x} ${pt.y}`;
                    return (
                      <g key={`${corridor.id}-${idx}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke={isActive ? "url(#routeArc)" : "#38BDF8"}
                          strokeWidth={isActive ? 2.8 : 1.2}
                          strokeOpacity={isActive ? 0.95 : 0.25}
                          strokeDasharray={isActive ? "none" : "4 5"}
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 14 : 8}
                          fill="url(#nodeGlow)"
                          className={isActive ? "animate-pulse-node" : ""}
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 5.5 : 3.5}
                          fill={isActive ? "#F59E0B" : "#38BDF8"}
                          stroke="#051020"
                          strokeWidth="1.5"
                          className="cursor-pointer"
                          onClick={() => setSelectedId(corridor.id)}
                        />
                      </g>
                    );
                  });
                })}

                {/* India Origin Hub */}
                <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="18" fill="url(#nodeGlow)" />
                <circle
                  cx={ORIGIN_HUB.x}
                  cy={ORIGIN_HUB.y}
                  r="6.5"
                  fill="#D92329"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={ORIGIN_HUB.x}
                  y={ORIGIN_HUB.y + 24}
                  textAnchor="middle"
                  fill="#FBBF24"
                  fontSize="12"
                  fontWeight="700"
                >
                  {ORIGIN_HUB.label}
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D92329] border border-white" />
                  Origin Dispatch (India)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  Active Corridor Hubs
                </span>
              </div>
              <span className="font-mono text-sky-300">GSTIN: {BRAND.gstNo}</span>
            </div>
          </div>

          {/* Active Corridor Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white text-[#0B1F3A] p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D92329]">
                  Selected Trade Lane
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0B1F3A] border border-sky-200 font-mono text-xs font-semibold">
                  Active
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold mt-4">
                {activeCorridor.region}
              </h3>

              <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeCorridor.summary}
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    <Anchor className="w-4 h-4 text-[#0B1F3A]" />
                    <span>Primary Destination / Source Ports</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCorridor.hubs.map((hub) => (
                      <span
                        key={hub}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#0B1F3A]"
                      >
                        {hub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-[#D92329]" />
                      <span>Typical Transit</span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[#0B1F3A]">
                      {activeCorridor.transitWindow}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#F4F7FB] border border-slate-200">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>Incoterms</span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs font-bold text-[#0B1F3A]">
                      {activeCorridor.incoterms.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                  `Hello International Traders, I would like freight rates for the ${activeCorridor.region} corridor.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Check {activeCorridor.region} Rates</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
