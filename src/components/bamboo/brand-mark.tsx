import Link from "next/link";
import { SHOP_INFO } from "@/data/bamboo-catalogue";

interface BrandMarkProps {
  variant?: "header" | "footer";
}

export function BrandMark({ variant = "header" }: BrandMarkProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="#home"
      aria-label="Ravi Bamboo home"
      className="inline-flex items-center gap-[11px] shrink-0 group"
    >
      <span
        aria-hidden="true"
        className={`grid place-items-center rounded-full bg-[#263e32] text-[#e3b773] leading-none transition-transform duration-200 group-hover:scale-[1.03] ${
          isFooter
            ? "w-[42px] h-[42px] border border-[#3a5948]"
            : "w-[37px] h-[37px] sm:w-[42px] sm:h-[42px]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[21px] h-[21px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        >
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 9.5h16M4 14.5h16M9.5 4v16M14.5 4v16" />
        </svg>
      </span>
      <span>
        <strong
          className={`block font-serif font-bold leading-none tracking-[-1.2px] ${
            isFooter
              ? "text-[28px] text-[#f9f5ed]"
              : "text-[26px] sm:text-[29px] text-[#2a3028]"
          }`}
        >
          {SHOP_INFO.brandName}
        </strong>
        <small
          className={`block text-[9px] font-bold tracking-[1.5px] mt-[5px] ${
            isFooter ? "text-[#e3b773]" : "text-[#2a3028]"
          }`}
        >
          {SHOP_INFO.tagline}
        </small>
      </span>
    </Link>
  );
}
