import React from "react";

interface BrandEmblemProps {
  variant?: "light" | "dark";
  size?: number;
}

export function BrandEmblem({ variant = "dark", size = 52 }: BrandEmblemProps) {
  const isLight = variant === "light";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="globeBlue" x1="16" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0B2E59" />
        </linearGradient>
        <linearGradient id="orbitGold" x1="6" y1="44" x2="58" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="60%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>

      {/* Globe Body */}
      <circle cx="31" cy="33" r="18" fill="url(#globeBlue)" />
      {/* Stylized Continents */}
      <path
        d="M23 22C25 21 28 22 29 25C30 27 28 29 29 31C30 33 33 34 32 37C31 40 27 42 25 40C23 38 24 34 21 32C19 30 20 24 23 22Z"
        fill="#E0F2FE"
        fillOpacity="0.9"
      />
      <path
        d="M36 20C39 20 43 23 44 27C45 31 42 36 39 36C37 36 36 33 35 30C34 27 33 21 36 20Z"
        fill="#E0F2FE"
        fillOpacity="0.85"
      />

      {/* Meridians */}
      <ellipse
        cx="31"
        cy="33"
        rx="9"
        ry="18"
        stroke="#BAE6FD"
        strokeOpacity="0.45"
        strokeWidth="1.1"
      />
      <path
        d="M13 33H49"
        stroke="#BAE6FD"
        strokeOpacity="0.45"
        strokeWidth="1.1"
      />

      {/* Dynamic Orbital Rings */}
      <path
        d="M10 42C5 34 12 22 26 16C40 10 53 13 55 21C57 29 48 41 34 47C21 52 13 48 10 42Z"
        stroke="url(#orbitGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12 45C17 51 30 51 42 45C52 40 58 30 56 22"
        stroke={isLight ? "#F8FAFC" : "#0B1F3A"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Ascending Cargo Plane Top-Right */}
      <path
        d="M54.5 9.5L47.8 14.3L43.5 13.1L41.8 14.4L45.6 16.5L44.2 19.6L46.1 19.8L48.4 17.6L52.2 19.5L53.7 18.1L51.1 14.9L56.2 10.9C56.8 10.4 56.7 9.6 56.1 9.2C55.6 8.9 55 9 54.5 9.5Z"
        fill={isLight ? "#FBBF24" : "#0B1F3A"}
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Globe + Orbital Swoosh + Ascending Plane SVG Emblem */}
      <BrandEmblem variant={variant} size={compact ? 42 : 52} />

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="font-[family-name:var(--font-display)] tracking-tight flex items-baseline gap-1.5">
          <span
            className={`font-extrabold ${compact ? "text-lg" : "text-xl sm:text-[22px]"} ${
              isLight ? "text-white" : "text-[#0B1F3A]"
            }`}
          >
            International
          </span>
          <span
            className={`font-extrabold ${compact ? "text-lg" : "text-xl sm:text-[22px]"} text-[#D92329]`}
          >
            Traders
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`inline-block h-[2px] w-3 rounded-full ${
              isLight ? "bg-amber-400" : "bg-[#0B1F3A]"
            }`}
          />
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? "text-sky-200" : "text-slate-600"
            }`}
          >
            Export and Import
          </span>
        </div>
      </div>
    </div>
  );
}
