import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * HomeCarey brand mark — a friendly house outline with an integrated
 * "HC" monogram (sea-slate H formed by the left wall + inner stroke,
 * water-mint C curving on the right), 2×2 mint windows inside the C and
 * a little smiley face at the base. Redrawn from the reference navbar
 * design, recolored for the macOS water-clay palette.
 *
 * TWO continuous animations (both disabled under prefers-reduced-motion):
 *  1. hc-pulse-ring — soft mint glow pulsing around the mark
 *  2. hc-orbit      — rotating dashed mint ring with an aqua satellite dot
 */
export function BrandMark({
  className,
  animated = true,
  style,
  tileClassName,
}: {
  className?: string;
  animated?: boolean;
  style?: CSSProperties;
  /** Extra classes for the mark's rounded wrapper (e.g. a white tile). */
  tileClassName?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid size-11 shrink-0 place-items-center rounded-[0.95rem]",
        tileClassName,
        className
      )}
      style={style}
      aria-hidden="true"
    >
      {/* Animation 2 — rotating dashed violet-to-blue ring + cerulean satellite dot */}
      {animated && (
        <svg
          viewBox="0 0 100 100"
          className="absolute -inset-[16%] animate-hc-orbit"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hc-orbit-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8E44AD" />
              <stop offset="100%" stopColor="#4A6CF7" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="48.5"
            fill="none"
            stroke="url(#hc-orbit-grad)"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeDasharray="5 7.5"
            strokeLinecap="round"
          />
          <circle cx="50" cy="1.5" r="3" fill="#E6EEF8" />
          <circle cx="50" cy="1.5" r="1.5" fill="#00A8E8" />
        </svg>
      )}

      {/* Animation 1 — pulsing periwinkle glow on the rounded wrapper */}
      <svg
        viewBox="0 0 64 64"
        className={cn("relative size-full", animated && "animate-hc-pulse-ring")}
        role="presentation"
      >
        <defs>
          <linearGradient id="hc-c-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8E44AD" />
            <stop offset="100%" stopColor="#4A6CF7" />
          </linearGradient>
        </defs>
        {/* house outline + chimney (Slate Navy #5A6B82) */}
        <path
          d="M9 31 32 12l23 19v22H9Z"
          fill="none"
          stroke="#5A6B82"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M45.5 18.5V11.5h5.5"
          fill="none"
          stroke="#5A6B82"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* H — inner vertical + crossbar (Slate Navy #5A6B82) */}
        <path
          d="M20.5 32v21M10.5 42.5h10"
          fill="none"
          stroke="#5A6B82"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* C — Electric Violet (#8E44AD) to Dodger Blue (#4A6CF7) arc */}
        <path
          d="M45.5 34a8 8 0 1 1 0 17"
          fill="none"
          stroke="url(#hc-c-grad)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* 2×2 windows inside the C */}
        <rect x="41.4" y="38" width="3.4" height="3.4" rx="0.9" fill="#00A8E8" />
        <rect x="46.2" y="38" width="3.4" height="3.4" rx="0.9" fill="#4A6CF7" />
        <rect x="41.4" y="43.2" width="3.4" height="3.4" rx="0.9" fill="#8E44AD" />
        <rect x="46.2" y="43.2" width="3.4" height="3.4" rx="0.9" fill="#F5A623" />
        {/* smiley face at the base (Slate Navy) */}
        <rect x="28.2" y="45.8" width="2.2" height="2.2" rx="0.6" fill="#5A6B82" />
        <rect x="33.4" y="45.8" width="2.2" height="2.2" rx="0.6" fill="#5A6B82" />
        <path
          d="M28.4 50.2q2.6 2.6 5.2 0"
          fill="none"
          stroke="#4A6CF7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * Full lockup — HC-monogram mark + mint divider + HOMECAREY wordmark
 * (HOME sea-slate · CAREY mint) + "Your Trusted Home Companion." tagline,
 * per the reference navbar design.
 */
export function LogoLockup({
  compact = false,
  animated = true,
  className,
}: {
  compact?: boolean;
  animated?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center", compact ? "gap-2.5" : "gap-3", className)}>
      <BrandMark
        animated={animated}
        className={
          compact
            ? "size-9 rounded-[0.8rem]"
            : "size-9 rounded-[0.8rem] sm:size-11 sm:rounded-[0.95rem]"
        }
      />
      <span
        aria-hidden="true"
        className={cn(
          "w-[2.5px] shrink-0 rounded-full bg-gradient-to-b from-[#8E44AD] to-[#4A6CF7]",
          compact ? "h-7" : "h-7 sm:h-9"
        )}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display font-bold tracking-[0.01em] text-[#5A6B82]",
            compact ? "text-lg" : "text-[1.1rem] sm:text-[1.3rem]"
          )}
        >
          HOME<span className="text-gradient-brand">CAREY</span>
        </span>
        <span
          className={cn(
            "mt-1 font-medium text-off-blue",
            compact ? "text-[9px]" : "hidden text-[10px] sm:block sm:text-[10.5px]"
          )}
        >
          Your Trusted Home Companion.
        </span>
      </span>
    </span>
  );
}
