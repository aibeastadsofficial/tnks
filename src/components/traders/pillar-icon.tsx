import React from "react";
import {
  Ship,
  Globe2,
  Handshake,
} from "lucide-react";
import type { ServicePillar } from "@/data/traders-data";

interface PillarIconProps {
  id: ServicePillar["id"];
  className?: string;
}

export function PillarIcon({ id, className = "w-6 h-6" }: PillarIconProps) {
  switch (id) {
    case "export":
      return <Ship className={className} strokeWidth={2} />;
    case "import":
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
          {/* Crane pulley & cables lifting shipping container */}
          <path d="M12 2v3" />
          <path d="M10 5h4" />
          <path d="M11 5L5 11" />
          <path d="M13 5l6 6" />
          <rect x="4" y="11" width="16" height="9" rx="1.5" />
          <path d="M8 14v3" />
          <path d="M12 14v3" />
          <path d="M16 14v3" />
        </svg>
      );
    case "global-trade":
      return <Globe2 className={className} strokeWidth={2} />;
    case "business-solutions":
      return <Handshake className={className} strokeWidth={2} />;
    case "worldwide-growth":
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
          <path d="M4 20h16" />
          <rect x="5" y="14" width="3" height="6" rx="0.5" />
          <rect x="10.5" y="11" width="3" height="9" rx="0.5" />
          <rect x="16" y="8" width="3" height="12" rx="0.5" />
          <path d="M4 11l6-5 4 2.5L20 3" />
          <path d="M16 3h4v4" />
        </svg>
      );
  }
}
