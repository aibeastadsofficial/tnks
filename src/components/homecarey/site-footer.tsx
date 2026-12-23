"use client";

import { useState, type FormEvent } from "react";
import {
  Landmark,
  ShieldCheck,
  Handshake,
  Box,
  Phone,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  FolderDown,
  HardHat,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LogoLockup } from "./logo";
import { CoordReadout, PlusMark } from "./blueprint";
import { useToast } from "@/hooks/use-toast";

const BADGES = [
  { icon: Landmark, tile: "neu-pressed bg-[#E6EEF8] text-[#4A6CF7] border border-white/70", title: "Fully Licensed", sub: "State Regulatory Board" },
  { icon: ShieldCheck, tile: "neu-pressed bg-[#E6EEF8] text-[#00A8E8] border border-white/70", title: "Bonded & Insured", sub: "$20M Umbrella Liability" },
  { icon: Handshake, tile: "neu-pressed bg-[#E6EEF8] text-[#F5A623] border border-white/70", title: "White-Glove Tier", sub: "Vetted Artisan Teams" },
  { icon: Box, tile: "neu-pressed bg-[#E6EEF8] text-[#E84393] border border-white/70", title: "Spatial Precision", sub: "3D Laser Digital Twin" },
];

const DISCIPLINES = [
  "Architectural Deep Sanitization",
  "Smart Automation Diagnostics",
  "HVAC Microclimate Balancing",
  "Artisan Stone & Hardwood Care",
  "Acoustic & AV System Tuning",
  "Fine Glazing & Façade Sealing",
  "Private Pool & Water Hydraulics",
  "Landscape Estate Architecture",
];

const ESTATE_PORTAL = [
  "Client Vault Login",
  "3D Property Twin",
  "Scheduled Missions",
  "Dedicated Concierge",
];

const COMPANY = [
  { label: "Regional Footprint", href: "#contact" },
  { label: "Diagnostic Ledgers", href: "#booking" },
  { label: "The HomeCarey Journal", href: "#contact" },
  { label: "Service Areas", href: "#contact" },
];

/** Capsule pill (globals.css) + a consistent keyboard focus ring. */
const CAPSULE =
  "capsule focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function SiteFooter() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const subscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Journal Subscriber",
          email: email.trim(),
          message: "Journal subscription request",
          kind: "subscribe",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Unable to subscribe.");
      setState("done");
      toast({
        title: "Subscribed to The HomeCarey Journal",
        description: "Quarterly monographs on spatial preservation, inbound.",
      });
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Please try again in a moment.");
    }
  };

  return (
    <footer className="mt-auto border-t border-line bg-panel bp-grid-tech backdrop-blur-md">
      {/* Top strip with clay registration dots on the border */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative flex items-center justify-between gap-4 py-3">
            <PlusMark className="-top-[5.5px] -left-[5.5px]" />
            <PlusMark className="-top-[5.5px] -right-[5.5px]" />
            <p className="kicker text-off-blue">
              HOMECAREY<span className="align-super text-[0.6em] text-brand">®</span> — YOUR
              HOME · OUR CARE
            </p>
            <CoordReadout x={1131} y={890} className="hidden sm:block" />
          </div>
        </div>
      </div>

      {/* Trust badges — clay mini pills */}
      <div className="border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-8 sm:gap-4 sm:px-6 lg:grid-cols-4">
          {BADGES.map((b) => (
            <div
              key={b.title}
              className="clay-card flex w-full min-w-0 items-center gap-3 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className={`grid size-9 shrink-0 place-items-center rounded-full ${b.tile}`}>
                <b.icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-left">
                <p className="truncate text-xs font-semibold text-ink">{b.title}</p>
                <p className="truncate text-[10px] leading-tight text-off-blue">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 xl:grid-cols-[1.2fr_1.5fr_0.85fr_0.85fr_1.1fr] xl:gap-8">
        {/* Brand */}
        <div>
          <LogoLockup animated />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-off-blue">
            Curated architectural property care, private estate stewardship, and
            interactive 3D space diagnostics for premier residences.
          </p>
          <div className="mt-6">
            <p className="kicker text-off-blue/80">Direct Estate Dispatch</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <a href="tel:+1800427391" className={CAPSULE}>
                <Phone className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                +1 (800) 427-391
              </a>
              <a href="mailto:concierge@homecarey.luxury" className={CAPSULE}>
                <Mail className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                concierge@homecarey.luxury
              </a>
            </div>
          </div>
        </div>

        {/* Disciplines */}
        <nav aria-label="Core disciplines">
          <h3 className="kicker text-off-blue/80">Core Disciplines</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {DISCIPLINES.map((d) => (
              <li key={d}>
                <a href="#services" className={CAPSULE}>
                  {d}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Estate portal */}
        <nav aria-label="Estate portal">
          <h3 className="kicker text-off-blue/80">Estate Portal</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ESTATE_PORTAL.map((p) => (
              <li key={p}>
                <a href="#booking" className={CAPSULE}>
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Company">
          <h3 className="kicker text-off-blue/80">Company</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {COMPANY.map((c) => (
              <li key={c.label}>
                <a href={c.href} className={CAPSULE}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Journal newsletter */}
        <div className="md:col-span-2 xl:col-span-1">
          <h3 className="kicker text-off-blue/80">The HomeCarey Journal</h3>
          <p className="mt-4 text-sm leading-relaxed text-off-blue">
            Quarterly monographs on spatial preservation, rare architectural
            materials, and smart estate infrastructure.
          </p>
          {state === "done" ? (
            <p className="glass-chip mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-[#00A8E8]">
              <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
              You're on the private dispatch list.
            </p>
          ) : (
            <form onSubmit={subscribe} noValidate aria-label="Subscribe to the journal" className="mt-4 max-w-md">
              <div className="flex gap-2">
                <label htmlFor="journal-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="journal-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="you@estate.com"
                  aria-invalid={Boolean(error)}
                  className="h-11 min-w-0 flex-1 rounded-full border-line bg-panel text-sm font-medium text-ink placeholder:text-off-blue/50 focus-visible:border-brand/40 focus-visible:ring-brand/40"
                />
                <Button
                  type="submit"
                  disabled={state === "sending"}
                  aria-label="Subscribe"
                  className="btn-bp-solid h-11 w-11 shrink-0 p-0"
                >
                  {state === "sending" ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
              {error && (
                <p role="alert" className="mt-2 text-xs font-medium text-destructive">
                  {error}
                </p>
              )}
              <p className="mt-3 kicker text-off-blue/70">Private &amp; encrypted dispatch</p>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:flex-row">
          <p className="kicker text-off-blue/70">
            © 2025 HomeCarey Spatial Systems Inc. All rights reserved.
          </p>
          <nav aria-label="Legal and project resources" className="flex flex-wrap items-center justify-center gap-2">
            <a href="#about" className={CAPSULE}>
              Privacy Framework
            </a>
            <a href="#about" className={CAPSULE}>
              Terms of Retainer
            </a>
            <a href="#about" className={CAPSULE}>
              Master Craft Guarantee
            </a>
            {/* Replay the construction preloader (clears the once-per-day boot cookie) */}
            <button
              type="button"
              onClick={() => {
                document.cookie = "hc_booted=; path=/; max-age=0; samesite=lax";
                try {
                  window.sessionStorage.removeItem("hc_booted");
                } catch {
                  /* ignore */
                }
                window.location.reload();
              }}
              className="capsule"
            >
              <HardHat className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
              Replay Intro
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
