"use client";

/**
 * HomeCarey — shared dashboard chrome for staff & admin consoles.
 * Persistent top bar (no page reloads — SPA view switching) with role
 * badge, account chip and back-to-site navigation.
 */
import type { ReactNode } from "react";
import { ArrowLeft, HardHat, LogOut, Wrench, UserRound } from "lucide-react";

import { useApp } from "@/components/app/app-context";
import { BrandMark } from "@/components/homecarey/logo";
import { ROLE_LABEL, type Role, type SessionUser } from "@/lib/auth-types";
import { cn } from "@/lib/utils";

const ROLE_STYLE: Record<Role, { chip: string; icon: typeof UserRound }> = {
  CUSTOMER: { chip: "bg-[#E6EEF8] text-[#F5A623]", icon: UserRound },
  STAFF: { chip: "bg-[#E6EEF8] text-[#00A8E8]", icon: Wrench },
  ADMIN: { chip: "bg-[#E6EEF8] text-[#8E44AD]", icon: HardHat },
};

export function DashboardShell({
  user,
  title,
  subtitle,
  children,
  className,
}: {
  user: SessionUser;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  const { navigate, logout } = useApp();
  const roleStyle = ROLE_STYLE[user.role] ?? ROLE_STYLE.CUSTOMER;
  const RoleIcon = roleStyle.icon;

  return (
    <div className="flex min-h-screen flex-col bg-clay text-ink">
      {/* ── Floating glass toolbar ── */}
      <header className="glass-toolbar sticky top-0 z-40 mx-3 mt-3 rounded-2xl sm:mx-6">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("site")}
              className="hover-lift neu-raised flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E6EEF8] text-[#8FA0B5] transition-colors hover:text-[#4A6CF7]"
              aria-label="Back to HomeCarey website"
            >
              <ArrowLeft className="size-4" />
            </button>
            <span className="hidden sm:block">
              <BrandMark className="size-9" animated={false} />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-tight sm:text-base">
                {title}
              </p>
              {subtitle ? (
                <p className="truncate text-[11px] text-off-blue">{subtitle}</p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className={cn(
                "role-chip flex items-center gap-1.5 px-3 py-1.5 text-[11px]",
                roleStyle.chip,
              )}
            >
              <RoleIcon className="size-3.5" aria-hidden="true" />
              {ROLE_LABEL[user.role]}
            </span>
            <button
              type="button"
              onClick={() => void logout()}
              className="capsule"
              aria-label={`Sign out ${user.name}`}
            >
              <span className="hidden max-w-28 truncate sm:inline">{user.name}</span>
              <LogOut className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className={cn("mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10", className)}>
        {children}
      </main>

      <footer className="mt-auto border-t border-line bg-clay/60 py-4 text-center text-[11px] text-off-blue">
        HomeCarey Console · 24/7 +1 (800) 427-391 · Database is the single source of truth
      </footer>
    </div>
  );
}
