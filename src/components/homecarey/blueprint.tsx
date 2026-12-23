import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Clay decor primitives — the soft successors of the technical-blueprint
 * marks. Same export surface as before so every section keeps compiling:
 * PlusMark / CornerPlus are now squishy pastel dots, CoordReadout renders
 * a friendly "network" chip, SectionHeader is a clay tag + groove rule.
 */

/** Soft pastel clay dot, positioned at a frame corner. */
export function PlusMark({
  className,
  ink = "gray",
}: {
  className?: string;
  ink?: "gray" | "brand";
}) {
  return (
    <span
      aria-hidden="true"
      data-ink={ink}
      className={cn("bp-plus", className)}
    />
  );
}

/** Four clay dots pinned to the corners of the nearest positioned parent. */
export function CornerPlus({ ink = "gray" }: { ink?: "gray" | "brand" }) {
  return (
    <>
      <PlusMark ink={ink} className="-left-[5px] -top-[5px]" />
      <PlusMark ink={ink} className="-right-[5px] -top-[5px]" />
      <PlusMark ink={ink} className="-bottom-[5px] -left-[5px]" />
      <PlusMark ink={ink} className="-bottom-[5px] -right-[5px]" />
    </>
  );
}

/**
 * Decorative network chip — successor of the mono coordinate readout.
 * The x/y props are accepted for API compatibility and intentionally unused.
 */
export function CoordReadout({
  className,
}: {
  x?: number | string;
  y?: number | string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-off-blue/80",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-brand/70" />
      Estate Care Network
    </span>
  );
}

/**
 * Clay section header: numbered clay tag + kicker label with a soft
 * neumorphic groove rule underneath.
 */
export function SectionHeader({
  index,
  label,
  children,
  className,
}: {
  index: string;
  label: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="flex items-center gap-2.5">
          <span className="grid min-w-9 place-items-center rounded-full bg-[#E6EEF8] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#4A6CF7] shadow-[4px_4px_9px_#C8D4E6,-4px_-4px_9px_#FFFFFF]">
            {index}
          </span>
          <span className="kicker text-[#8FA0B5]">{label}</span>
        </p>
        {children ?? <CoordReadout className="hidden sm:inline-flex" />}
      </div>
      <div
        aria-hidden="true"
        className="mt-4 h-2 rounded-full bg-[#E6EEF8] shadow-[inset_2px_2px_5px_#C8D4E6,inset_-2px_-2px_5px_#FFFFFF]"
      />
    </div>
  );
}
