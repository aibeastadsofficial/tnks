import React from "react";
import { CalendarClock, Headset, ShieldCheck } from "lucide-react";
import type { ServiceGuaranteeId } from "@/data/usa-visa-data";

interface GuaranteeIconProps {
  id: ServiceGuaranteeId;
  className?: string;
}

export function GuaranteeIcon({ id, className = "w-6 h-6" }: GuaranteeIconProps) {
  switch (id) {
    case "fast-process":
      return <CalendarClock className={className} strokeWidth={2} />;
    case "expert-guidance":
      return <Headset className={className} strokeWidth={2} />;
    case "support-247":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="7"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            24/7
          </text>
        </svg>
      );
    case "trusted-service":
      return <ShieldCheck className={className} strokeWidth={2} />;
  }
}
