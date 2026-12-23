"use client";

/**
 * HomeCarey — shared scaffolding for one notebook sheet.
 * Header (kicker + title + per-page refresh), an inner scrollable body
 * ([data-scrollable] — the pager lets it scroll before turning pages) and a
 * handwritten page number in the bottom corner. Content padding clears the
 * aqua margin line drawn at 2.6rem by .nb-page.
 */

import type { ReactNode } from "react";
import { RotateCw } from "lucide-react";

import { cn } from "@/lib/utils";

export function PageFrame({
  index,
  pageCount,
  title,
  hint,
  titleIcon,
  onRefresh,
  refreshing,
  children,
}: {
  index: number;
  pageCount: number;
  title: string;
  hint: string;
  titleIcon?: ReactNode;
  onRefresh: () => void;
  refreshing: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative flex h-full flex-col pb-12 pl-[2.85rem] pr-3.5 pt-7 sm:pr-5 sm:pt-8">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="kicker truncate text-off-blue/80" aria-live="polite">
            Page {index + 1} · {hint}
            {refreshing ? " · refreshing…" : ""}
          </p>
          <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
            {titleIcon}
            <span className="truncate">{title}</span>
          </h3>
        </div>
        <PageRefreshButton
          onClick={onRefresh}
          loading={refreshing}
          label={`Refresh ${title.toLowerCase()} — this page only`}
        />
      </div>

      <div
        data-scrollable
        className="scrollbar-slim mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1.5"
      >
        {children}
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-5 font-hand text-lg font-semibold text-off-blue/70"
      >
        Page {index + 1} / {pageCount}
      </span>
    </div>
  );
}

function PageRefreshButton({
  onClick,
  loading,
  label,
}: {
  onClick: () => void;
  loading: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      aria-label={label}
      title="Refresh just this page"
      className={cn(
        "neu-raised neu-press grid size-11 shrink-0 place-items-center rounded-full bg-panel text-off-blue transition-colors hover:text-brand",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        loading && "cursor-wait text-brand",
      )}
    >
      <RotateCw
        className={cn("size-4", loading && "animate-spin")}
        aria-hidden="true"
      />
    </button>
  );
}
