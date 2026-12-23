"use client";

import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#0a2540" />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        stroke="#facc15"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* Hydro clean drop */}
      <path
        d="M24 9C24 9 12.5 22.3 12.5 30.2C12.5 36.6 17.65 40 24 40C30.35 40 35.5 36.6 35.5 30.2C35.5 22.3 24 9 24 9Z"
        fill="#0284c7"
      />
      {/* Fresh highlight wave */}
      <path
        d="M17 30.5C17 34.4 20.1 36.8 24 36.8C27.9 36.8 31 34.4 31 30.5C29 31.8 26.8 31.9 24.4 30.7C21.8 29.4 19.3 29.3 17 30.5Z"
        fill="#38bdf8"
        fillOpacity="0.9"
      />
      {/* Eco cleanliness leaf + sparkle */}
      <path
        d="M24.2 19C20.2 19.8 18.2 23.2 18.5 26.8C22.1 27.1 25.5 25.1 26.3 21.1C26.5 20.1 25.6 18.7 24.2 19Z"
        fill="#4ade80"
      />
      <circle cx="31.5" cy="18.5" r="2.5" fill="#facc15" />
    </svg>
  );
}
