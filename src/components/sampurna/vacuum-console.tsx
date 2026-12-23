"use client";

import { useEffect, useState } from "react";
import { Lock, Phone, Power, RotateCcw, ShieldCheck } from "lucide-react";
import { BRAND, type Language } from "@/data/sampurna-data";
import { playTactileClick } from "@/lib/tactile-sfx";

interface VacuumConsoleProps {
  lang: Language;
  sfxEnabled: boolean;
}

export function VacuumConsole({ lang, sfxEnabled }: VacuumConsoleProps) {
  const [pumpOn, setPumpOn] = useState(true);
  const [sealLocked, setSealLocked] = useState(true);
  const [fillPct, setFillPct] = useState(64);
  const [pressureBar, setPressureBar] = useState(-0.76);

  useEffect(() => {
    if (!pumpOn) return;

    const timer = window.setInterval(() => {
      setFillPct((prev) => {
        if (prev >= 98) return 18;
        return prev + 2;
      });
      setPressureBar(() => {
        const wobble = (Math.random() - 0.5) * 0.08;
        return Number((-0.82 + wobble).toFixed(2));
      });
    }, 450);

    return () => window.clearInterval(timer);
  }, [pumpOn]);

  const togglePump = () => {
    if (sfxEnabled) playTactileClick("relay");
    setPumpOn((prev) => {
      const next = !prev;
      setPressureBar(next ? -0.78 : 0);
      return next;
    });
  };

  const toggleSeal = () => {
    if (sfxEnabled) playTactileClick("switch");
    setSealLocked((prev) => !prev);
  };

  const handleReset = () => {
    if (sfxEnabled) playTactileClick("switch");
    setFillPct(12);
    setPumpOn(false);
    setPressureBar(0);
  };

  const displayedPressure = pumpOn ? pressureBar : 0;

  // Map pressure 0.00 to -1.00 BAR -> needle angle -125deg to +125deg
  const normalized = Math.min(1, Math.max(0, Math.abs(displayedPressure) / 1.0));
  const needleAngle = -125 + normalized * 250;
  const flowRate = pumpOn ? Math.round(580 + normalized * 160) : 0;
  const odorPpm = sealLocked ? "0.00" : "0.14";
  const remainingMins = Math.max(
    1,
    Math.round(((100 - fillPct) / 100) * 10)
  );

  return (
    <div className="sp-steel-panel p-4 sm:p-5 w-full max-w-[430px] overflow-hidden">
      {/* Corner Phillips Rivets */}
      <span className="sp-rivet !absolute top-2.5 left-2.5" aria-hidden="true" />
      <span className="sp-rivet !absolute top-2.5 right-2.5" aria-hidden="true" />
      <span className="sp-rivet !absolute bottom-2.5 left-2.5" aria-hidden="true" />
      <span className="sp-rivet !absolute bottom-2.5 right-2.5" aria-hidden="true" />

      {/* Top Serial Plate */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/12 px-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                pumpOn
                  ? "bg-[#4ade80] shadow-[0_0_10px_#4ade80] animate-pulse"
                  : "bg-slate-500"
              }`}
            />
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#facc15] truncate">
              UNIT-01 // {pumpOn ? "SUCTION LIVE" : "STANDBY"}
            </span>
          </div>
          <p className="text-[11px] text-slate-300 font-medium mt-0.5 truncate">
            {lang === "en"
              ? "Interactive Vacuum Tanker Console"
              : "లైవ్ హైటెక్ వాక్యూమ్ కంట్రోల్ ప్యానెల్"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-7 items-center gap-1 rounded-md bg-white/8 hover:bg-white/16 border border-white/15 px-2 text-[10px] font-mono font-bold text-slate-200 transition-colors shrink-0"
          title="Reset simulation"
        >
          <RotateCcw className="h-3 w-3" />
          RST
        </button>
      </div>

      {/* Main Analog Pressure Gauge + Glass Sight Tube */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch px-1">
        {/* Analog Vacuum Pressure Dial (Skeuomorphism Hero) */}
        <div className="col-span-8 relative flex flex-col items-center justify-center rounded-2xl bg-[#07111b] border border-slate-700/80 p-3 shadow-[inset_0_4px_14px_rgba(0,0,0,0.85)]">
          <div className="relative w-full max-w-[196px] aspect-square">
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
              <defs>
                <linearGradient id="bezelGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e2e8f0" />
                  <stop offset="35%" stopColor="#64748b" />
                  <stop offset="70%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <radialGradient id="dialFace" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#09101a" />
                </radialGradient>
                <linearGradient id="glassGlint" x1="0" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                  <stop offset="45%" stopColor="#ffffff" stopOpacity="0.02" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
                </linearGradient>
              </defs>

              {/* Outer Machined Metal Bezel */}
              <circle cx="100" cy="100" r="95" fill="url(#bezelGrad)" />
              <circle cx="100" cy="100" r="85" fill="#0f172a" />
              <circle cx="100" cy="100" r="81" fill="url(#dialFace)" />

              {/* Colored Pressure Arcs */}
              <path
                d="M 43 142 A 70 70 0 0 1 112 31"
                fill="none"
                stroke="#22c55e"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 118 33 A 70 70 0 0 1 154 78"
                fill="none"
                stroke="#facc15"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 157 86 A 70 70 0 0 1 157 142"
                fill="none"
                stroke="#ef4444"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.95"
              />

              {/* Radial Tick Marks */}
              {Array.from({ length: 21 }).map((_, idx) => {
                const deg = -125 + idx * 12.5;
                const isMajor = idx % 5 === 0;
                const rad = ((deg - 90) * Math.PI) / 180;
                const r1 = isMajor ? 56 : 61;
                const r2 = 67;
                const x1 = 100 + Math.cos(rad) * r1;
                const y1 = 100 + Math.sin(rad) * r1;
                const x2 = 100 + Math.cos(rad) * r2;
                const y2 = 100 + Math.sin(rad) * r2;
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isMajor ? "#f8fafc" : "#94a3b8"}
                    strokeWidth={isMajor ? "2.6" : "1.3"}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Dial Labels */}
              <text
                x="100"
                y="70"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
                letterSpacing="1.5"
              >
                VACUUM BAR
              </text>
              <text
                x="56"
                y="148"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                0
              </text>
              <text
                x="100"
                y="50"
                textAnchor="middle"
                fill="#facc15"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                -0.5
              </text>
              <text
                x="145"
                y="148"
                textAnchor="middle"
                fill="#f87171"
                fontSize="10"
                fontWeight="700"
                fontFamily="monospace"
              >
                -1.0
              </text>

              {/* Digital inset inside gauge */}
              <rect
                x="66"
                y="122"
                width="68"
                height="24"
                rx="4"
                fill="#04131c"
                stroke="#1e3a4c"
                strokeWidth="1.5"
              />
              <text
                x="100"
                y="138"
                textAnchor="middle"
                fill={pumpOn ? "#4ade80" : "#67e8f9"}
                fontSize="13"
                fontWeight="800"
                fontFamily="monospace"
              >
                {displayedPressure.toFixed(2)}
              </text>

              {/* Animated Metallic Needle */}
              <g
                transform={`rotate(${needleAngle} 100 100)`}
                style={{
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <polygon
                  points="96.8,108 103.2,108 100,32"
                  fill="#ef4444"
                  stroke="#7f1d1d"
                  strokeWidth="0.6"
                />
                <circle cx="100" cy="100" r="10" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
                <circle cx="100" cy="100" r="4" fill="#0f172a" />
              </g>

              {/* Glass Specular Overlay */}
              <circle cx="100" cy="100" r="81" fill="url(#glassGlint)" pointerEvents="none" />
            </svg>
          </div>
          <p className="mt-1 font-mono text-[10px] tracking-widest uppercase text-sky-300/90">
            {pumpOn
              ? lang === "en"
                ? `EST. CLEAR: ~${remainingMins} MIN`
                : `మిగిలిన సమయం: ~${remainingMins} నిమి.`
              : lang === "en"
              ? "PRESS START TO SIMULATE"
              : "ప్రారంభించడానికి నొక్కండి"}
          </p>
        </div>

        {/* Vertical Tank Capacity Sight-Glass Tube */}
        <div className="col-span-4 flex flex-col items-center rounded-2xl bg-[#07111b] border border-slate-700/80 p-2.5 shadow-[inset_0_4px_14px_rgba(0,0,0,0.85)]">
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#facc15]">
            {lang === "en" ? "TANK 5KL" : "ట్యాంక్"}
          </span>

          <div className="relative my-2 flex-1 w-11 min-h-[128px] rounded-full bg-[#0c1c2a] border-2 border-slate-500 overflow-hidden shadow-[inset_0_0_12px_rgba(0,0,0,0.9)]">
            {/* Graduations */}
            {[25, 50, 75].map((mark) => (
              <div
                key={mark}
                style={{ bottom: `${mark}%` }}
                className="absolute inset-x-0 border-t border-dashed border-white/25 z-10 pointer-events-none"
              />
            ))}

            {/* Animated Fluid Fill */}
            <div
              className="absolute inset-x-0 bottom-0 transition-all duration-500 ease-out"
              style={{
                height: `${fillPct}%`,
                background:
                  "linear-gradient(180deg, #38bdf8 0%, #0284c7 40%, #0f766e 100%)",
                boxShadow: "0 0 18px rgba(56, 189, 248, 0.55)",
              }}
            >
              {/* Meniscus highlight */}
              <div className="h-1.5 w-full bg-[#bae6fd]/90" />

              {pumpOn && (
                <>
                  <span
                    className="sp-bubble absolute bottom-2 left-2 h-2 w-2 rounded-full bg-white/70"
                    style={{ animationDelay: "0s" }}
                  />
                  <span
                    className="sp-bubble absolute bottom-4 right-2 h-1.5 w-1.5 rounded-full bg-sky-200/80"
                    style={{ animationDelay: "0.9s" }}
                  />
                  <span
                    className="sp-bubble absolute bottom-1 left-5 h-2.5 w-2.5 rounded-full bg-white/45"
                    style={{ animationDelay: "1.6s" }}
                  />
                </>
              )}
            </div>

            {/* Cylindrical Glass Sheen */}
            <div
              className="sp-glass-dome absolute inset-0 pointer-events-none z-20"
              aria-hidden="true"
            />
          </div>

          <span className="font-mono text-sm font-black text-white tabular-nums">
            {fillPct}%
          </span>
        </div>
      </div>

      {/* LCD Telemetry Strip */}
      <div className="mt-3.5 grid grid-cols-3 gap-2 px-1">
        <div className="sp-lcd rounded-lg px-2 py-1.5 text-center">
          <p className="text-[8.5px] uppercase tracking-wider text-slate-400 font-sans font-bold">
            {lang === "en" ? "FLOW" : "వేగం"}
          </p>
          <p className="text-xs sm:text-[13px] font-bold tabular-nums">
            {flowRate} <span className="text-[9px]">L/m</span>
          </p>
        </div>

        <div className="sp-lcd sp-lcd-green rounded-lg px-2 py-1.5 text-center">
          <p className="text-[8.5px] uppercase tracking-wider text-slate-400 font-sans font-bold">
            {lang === "en" ? "ODOR" : "వాసన"}
          </p>
          <p className="text-xs sm:text-[13px] font-bold tabular-nums">
            {odorPpm} <span className="text-[9px]">ppm</span>
          </p>
        </div>

        <div className="sp-lcd sp-lcd-amber rounded-lg px-2 py-1.5 text-center">
          <p className="text-[8.5px] uppercase tracking-wider text-slate-400 font-sans font-bold">
            {lang === "en" ? "SEAL" : "సీల్"}
          </p>
          <p className="text-xs sm:text-[13px] font-bold">
            {sealLocked ? "LOCKED" : "OPEN"}
          </p>
        </div>
      </div>

      {/* Physical Tactile Controls */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 px-1">
        <button
          type="button"
          onClick={togglePump}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs font-extrabold uppercase tracking-wider border-2 transition-all active:translate-y-0.5 ${
            pumpOn
              ? "bg-gradient-to-b from-[#22c55e] to-[#15803d] border-[#86efac]/60 text-white shadow-[0_4px_14px_rgba(22,163,74,0.55),inset_0_1px_0_rgba(255,255,255,0.45)]"
              : "bg-gradient-to-b from-[#334155] to-[#1e293b] border-slate-600 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] hover:from-[#475569]"
          }`}
        >
          <Power className="h-4 w-4" />
          <span>
            {pumpOn
              ? lang === "en"
                ? "Pump: ON"
                : "పంప్: ఆన్"
              : lang === "en"
              ? "Pump: OFF"
              : "పంప్: ఆఫ్"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleSeal}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs font-extrabold uppercase tracking-wider border-2 transition-all active:translate-y-0.5 ${
            sealLocked
              ? "bg-gradient-to-b from-[#facc15] to-[#eab308] border-[#fef08a] text-[#0b0f19] shadow-[0_4px_14px_rgba(250,204,21,0.35),inset_0_1px_0_rgba(255,255,255,0.65)]"
              : "bg-gradient-to-b from-[#dc2626] to-[#991b1b] border-[#fca5a5]/60 text-white"
          }`}
        >
          {sealLocked ? (
            <ShieldCheck className="h-4 w-4" />
          ) : (
            <Lock className="h-4 w-4" />
          )}
          <span>
            {sealLocked
              ? lang === "en"
                ? "Odor-Seal ON"
                : "వాసన లాక్"
              : lang === "en"
              ? "Test Vent"
              : "వెంట్ టెస్ట్"}
          </span>
        </button>
      </div>

      {/* Direct Dispatch Footer Plate */}
      <div className="mt-3.5 pt-3 border-t border-white/10 px-1 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            {lang === "en" ? "24/7 Direct Hotline" : "24/7 డైరెక్ట్ నంబర్"}
          </p>
          <p className="text-base font-black text-[#facc15] tabular-nums leading-tight">
            81859 99988
          </p>
        </div>
        <a
          href={`tel:${BRAND.primaryPhone}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#dc2626] hover:bg-[#ef4444] text-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider border border-[#fca5a5]/40 shadow-[0_4px_12px_rgba(220,38,38,0.5)] transition-colors shrink-0"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>{lang === "en" ? "Dispatch" : "కాల్"}</span>
        </a>
      </div>
    </div>
  );
}
