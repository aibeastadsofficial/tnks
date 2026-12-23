"use client";

/**
 * HomeCarey — notebook page 4 · "Profile & Support".
 * Profile card (name / email / phone / member since), the 24/7 priority desk
 * phone and a sign-out control (session lives in the app context).
 */

import { CalendarDays, Headset, LogOut, Mail, Phone, UserRound } from "lucide-react";

import type { SessionUser } from "@/lib/auth-types";
import { PageFrame } from "@/components/customer/pages/page-frame";

function memberSince(createdAt: string): string {
  const parsed = new Date(createdAt);
  if (Number.isNaN(parsed.getTime())) return "Recently";
  return parsed.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ProfilePage({
  index,
  pageCount,
  user,
  refreshing,
  onRefresh,
  onSignOut,
}: {
  index: number;
  pageCount: number;
  user: SessionUser;
  refreshing: boolean;
  onRefresh: () => void;
  onSignOut: () => void;
}) {
  return (
    <PageFrame
      index={index}
      pageCount={pageCount}
      title="Profile & Support"
      hint="Account & help"
      titleIcon={<UserRound className="size-5 shrink-0 text-brand" aria-hidden="true" />}
      onRefresh={onRefresh}
      refreshing={refreshing}
    >
      {/* ── Profile card (translucent account card on the paper) ── */}
      <div className="neu-raised rounded-[1.75rem] border border-white/70 bg-[#E6EEF8] p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="neu-pressed grid size-14 shrink-0 place-items-center rounded-2xl bg-[#E6EEF8] font-display text-lg font-bold text-[#8E44AD]"
          >
            {initials(user.name) || "HC"}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-xl font-bold leading-tight text-ink">
              {user.name}
            </p>
            <p className="mt-0.5 truncate text-sm text-off-blue">{user.email}</p>
          </div>
        </div>

        <dl className="neu-pressed mt-5 grid gap-2.5 rounded-2xl bg-[#E6EEF8] p-3 sm:grid-cols-2">
          <div className="neu-raised flex items-center gap-3 rounded-xl bg-[#E6EEF8] px-3.5 py-3">
            <Phone className="size-4 shrink-0 text-[#00A8E8]" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-[#8FA0B5]">
                Phone
              </dt>
              <dd className="truncate text-sm font-semibold text-[#5A6B82]">
                {user.phone || "No phone on file"}
              </dd>
            </div>
          </div>
          <div className="neu-raised flex items-center gap-3 rounded-xl bg-[#E6EEF8] px-3.5 py-3">
            <CalendarDays className="size-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-[#8FA0B5]">
                Member since
              </dt>
              <dd className="truncate text-sm font-semibold text-[#5A6B82]">
                {memberSince(user.createdAt)}
              </dd>
            </div>
          </div>
          <div className="neu-raised flex items-center gap-3 rounded-xl bg-[#E6EEF8] px-3.5 py-3 sm:col-span-2">
            <Mail className="size-4 shrink-0 text-[#4A6CF7]" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-[#8FA0B5]">
                Account
              </dt>
              <dd className="truncate text-sm font-semibold text-[#5A6B82]">
                HomeCarey customer portal
              </dd>
            </div>
          </div>
        </dl>
      </div>

      {/* ── 24/7 support ── */}
      <div className="clay-card mt-4 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="neu-pressed grid size-11 shrink-0 place-items-center rounded-2xl bg-[#E6EEF8] text-[#4A6CF7]">
            <Headset className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="kicker text-off-blue">Priority desk · 24/7</p>
            <a
              href="tel:+1800427391"
              className="mt-1.5 inline-block font-display text-2xl font-bold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              +1 (800) 427-391
            </a>
            <p className="mt-2 text-xs leading-relaxed text-off-blue">
              Real humans, around the clock — reschedule a visit, reach your
              technician, or just ask us anything about your home.
            </p>
          </div>
        </div>
      </div>

      {/* ── Sign out (leather — the material supplies the engraved label) ── */}
      <button
        type="button"
        onClick={onSignOut}
        className="btn-bp mt-4 flex h-11 w-full items-center justify-center gap-2 px-5 text-sm font-semibold"
        aria-label="Sign out of your HomeCarey account"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Sign out of HomeCarey
      </button>
    </PageFrame>
  );
}
