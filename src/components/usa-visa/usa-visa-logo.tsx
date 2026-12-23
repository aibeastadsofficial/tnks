import React from "react";

interface UsaVisaEmblemProps {
  size?: number;
}

export function UsaVisaEmblem({ size = 54 }: UsaVisaEmblemProps) {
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
        <linearGradient id="usaNavyShield" x1="8" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0A1E46" />
        </linearGradient>
        <linearGradient id="usaRedSwoosh" x1="12" y1="44" x2="58" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>

      {/* Navy Shield / Badge */}
      <rect x="6" y="8" width="46" height="46" rx="14" fill="url(#usaNavyShield)" />

      {/* Subtle Stripes Bottom */}
      <path d="M10 42H48" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M13 47H45" stroke="#DC2626" strokeOpacity="0.85" strokeWidth="2.5" strokeLinecap="round" />

      {/* White Stars inside Shield */}
      <circle cx="17" cy="20" r="1.8" fill="#FFFFFF" />
      <circle cx="25" cy="18" r="1.6" fill="#FFFFFF" />
      <circle cx="15" cy="28" r="1.5" fill="#FFFFFF" />
      <circle cx="22" cy="26" r="1.5" fill="#FFFFFF" />

      {/* Bold USA Monogram */}
      <text
        x="29"
        y="37"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        letterSpacing="0.5"
      >
        USA
      </text>

      {/* Rising Red Swoosh Arc */}
      <path
        d="M12 41C24 38 40 28 53 13"
        stroke="url(#usaRedSwoosh)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Ascending Star Top-Right */}
      <path
        d="M55 6L56.9 10.6L61.8 11L58 14.2L59.2 19L55 16.4L50.8 19L52 14.2L48.2 11L53.1 10.6L55 6Z"
        fill="#DC2626"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface UsaVisaLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function UsaVisaLogo({ variant = "dark", compact = false }: UsaVisaLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <UsaVisaEmblem size={compact ? 42 : 52} />
      <div className="flex flex-col leading-none">
        <div className="font-[family-name:var(--font-display)] tracking-tight flex items-baseline gap-1.5">
          <span
            className={`font-black ${compact ? "text-lg" : "text-xl sm:text-[22px]"} ${
              isLight ? "text-white" : "text-[#0A1E46]"
            }`}
          >
            USA
          </span>
          <span
            className={`font-extrabold ${compact ? "text-lg" : "text-xl sm:text-[22px]"} text-[#DC2626]`}
          >
            VISA SERVICES
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className={`inline-block h-[2px] w-3 rounded-full ${
              isLight ? "bg-amber-400" : "bg-[#0A1E46]"
            }`}
          />
          <span
            className={`text-[10px] sm:text-[11px] font-semibold italic tracking-wide ${
              isLight ? "text-sky-200" : "text-slate-600"
            }`}
          >
            Your Journey Our Guidance
          </span>
        </div>
      </div>
    </div>
  );
}
