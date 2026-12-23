"use client";

/**
 * HomeCarey — role-based sign-in portal (Customer · Staff · Admin).
 * One clay card, neumorphic inset fields, one-tap demo credentials.
 * The server decides the real role — the tabs only prefill demos.
 */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  HardHat,
  LoaderCircle,
  UserPlus,
  UserRound,
  Wrench,
} from "lucide-react";

import { useApp } from "@/components/app/app-context";
import { Magnetic } from "@/components/app/cursor-fx";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { BrandMark } from "@/components/homecarey/logo";
import type { Role } from "@/lib/auth-types";
import { PRICING_TAGLINE } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Mode = "login" | "register";
type PortalTab = Role;

const PORTALS: {
  role: PortalTab;
  label: string;
  blurb: string;
  demo: { email: string; password: string };
}[] = [
  {
    role: "CUSTOMER",
    label: "Customer",
    blurb: "Book services, track visits, manage your home care notebook.",
    demo: { email: "priya@homecarey.in", password: "Customer@123" },
  },
  {
    role: "STAFF",
    label: "Staff",
    blurb: "Today's jobs, customer contacts, live status updates.",
    demo: { email: "staff@homecarey.in", password: "Staff@123" },
  },
  {
    role: "ADMIN",
    label: "Admin",
    blurb: "Full control — revenue, bookings, users, live dispatch.",
    demo: { email: "admin@homecarey.in", password: "Admin@123" },
  },
];

const TAB_ICON: Record<PortalTab, typeof UserRound> = {
  CUSTOMER: UserRound,
  STAFF: Wrench,
  ADMIN: HardHat,
};

const inputClass =
  "h-12 w-full rounded-2xl border border-white/65 bg-[#E6EEF8] px-4 text-[15px] text-[#5A6B82] placeholder:text-[#8FA0B5] shadow-[inset_4px_4px_9px_#C8D4E6,inset_-4px_-4px_9px_#FFFFFF] outline-none transition-[box-shadow,border-color] focus:border-[#4A6CF7]/55 focus:shadow-[inset_4px_4px_9px_#C8D4E6,inset_-4px_-4px_9px_#FFFFFF,0_0_0_3px_rgba(74,108,247,0.18)]";

export function AuthView() {
  const { navigate, login, register } = useApp();
  const { toast } = useToast();
  const [tab, setTab] = useState<PortalTab>("CUSTOMER");
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const portal = PORTALS.find((p) => p.role === tab) ?? PORTALS[0];
  const TabIcon = TAB_ICON[tab];

  const applyDemo = () => {
    setEmail(portal.demo.email);
    setPassword(portal.demo.password);
    setMode("login");
    setError(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      const outcome =
        mode === "login"
          ? await login(email, password)
          : await register(name, email, password, phone);
      if (!outcome.ok) {
        setError(outcome.error ?? "Something went wrong. Please try again.");
        return;
      }
      toast({
        title: mode === "login" ? `Welcome back, ${outcome.user?.name}!` : `Account created — welcome, ${outcome.user?.name}!`,
        description:
          outcome.user?.role === "CUSTOMER"
            ? "Your home care notebook is ready."
            : `Opening your ${outcome.user?.role.toLowerCase()} console.`,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-clay text-ink">
      {/* soft wash */}
      <div aria-hidden="true" className="aurora-cyan absolute -left-40 top-[-10%] size-[32rem] rounded-full" />
      <div aria-hidden="true" className="aurora-mint absolute -right-40 bottom-[-12%] size-[34rem] rounded-full" />

      {/* top row */}
      <div className="relative z-10 flex items-center justify-between px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => navigate("site")}
          className="hover-lift neu-raised flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-xs font-semibold text-off-blue transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to site
        </button>
        <p className="kicker text-[10px] text-off-blue">
          HOMECAREY<span className="text-leaf">®</span> SECURE PORTAL
        </p>
      </div>

      {/* card */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 210, damping: 24 }}
          className="glass-panel w-full max-w-md rounded-3xl p-6 sm:p-8"
        >
          {/* brand */}
          <div className="flex flex-col items-center text-center">
            <BrandMark className="size-14" animated />
            <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-1 text-[13px] text-off-blue">
              {mode === "login"
                ? "Sign in to your HomeCarey portal."
                : PRICING_TAGLINE + " — start with ₹200."}
            </p>
          </div>

          {/* role tabs */}
          <div
            role="tablist"
            aria-label="Choose your portal"
            className="neu-pressed mt-6 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#E6EEF8] p-1.5"
          >
            {PORTALS.map((item) => {
              const Icon = TAB_ICON[item.role];
              const active = tab === item.role;
              return (
                <button
                  key={item.role}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setTab(item.role);
                    setError(null);
                  }}
                  className={cn(
                    "relative flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-[11px] font-semibold transition-colors",
                    active
                      ? "text-[#4A6CF7]"
                      : "neu-raised bg-[#E6EEF8] text-[#8FA0B5] hover:text-[#5A6B82]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="portal-tab-pill"
                      className="neu-pressed absolute inset-0 rounded-xl bg-[#E6EEF8]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  <Icon className="relative size-4" aria-hidden="true" />
                  <span className="relative">{item.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-center text-[11px] leading-relaxed text-off-blue/80">
            <TabIcon className="mr-1 inline size-3 align-[-2px]" aria-hidden="true" />
            {portal.blurb}
          </p>

          {/* form */}
          <form onSubmit={submit} className="mt-5 flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {mode === "register" ? (
                <motion.div
                  key="name-phone"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-3 overflow-hidden"
                >
                  <input
                    className={inputClass}
                    placeholder="Full name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={mode === "register"}
                    minLength={2}
                    maxLength={60}
                  />
                  <input
                    className={inputClass}
                    placeholder="Phone (optional)"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={20}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>

            <input
              className={inputClass}
              type="email"
              placeholder="Email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="relative">
              <input
                className={cn(inputClass, "pr-12")}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={mode === "register" ? 8 : 1}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-off-blue/70 transition-colors hover:text-ink"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>

            <AnimatePresence>
              {error ? (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="glass-chip !bg-[#F8E0EC] rounded-xl px-3.5 py-2.5 text-center text-xs font-medium text-[#E84393]"
                >
                  {error}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <Magnetic strength={5} className="mt-1 w-full">
              <button
                type="submit"
                disabled={busy}
                data-cursor-label={mode === "login" ? "SIGN IN" : "JOIN"}
                className="btn-bp-solid flex h-12 w-full items-center justify-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em]"
              >
                {busy ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <TabIcon className="size-4" aria-hidden="true" />
                )}
                {mode === "login" ? `Sign in to ${portal.label}` : "Create customer account"}
              </button>
            </Magnetic>
          </form>

          {/* OAuth — real redirect when configured, demo chooser otherwise */}
          <OAuthButtons className="mt-5" />

          {/* mode switch */}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError(null);
            }}
            className="mt-4 flex w-full items-center justify-center gap-1.5 text-center text-xs font-medium text-off-blue transition-colors hover:text-ink"
          >
            {mode === "login" ? (
              <>
                <UserPlus className="size-3.5" aria-hidden="true" />
                New here? <span className="font-semibold text-brand">Create a customer account</span>
              </>
            ) : (
              <>
                Already have an account? <span className="font-semibold text-brand">Sign in</span>
              </>
            )}
          </button>

          {/* demo credentials */}
          <div className="neu-pressed mt-5 rounded-2xl border border-white/60 bg-[#E6EEF8] p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-off-blue/70">
              Demo — {portal.label} portal
            </p>
            <button
              type="button"
              onClick={applyDemo}
              className="neu-press mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl bg-panel px-3 py-2 text-left text-[11px] text-off-blue hover:scale-[1.01] active:scale-[0.99]"
            >
              <span className="truncate">
                <span className="font-semibold text-ink">{portal.demo.email}</span>
                <br />
                {portal.demo.password}
              </span>
              <span className="capsule shrink-0 uppercase tracking-wider">
                Fill
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      <footer className="relative z-10 pb-5 text-center text-[11px] text-off-blue/70">
        Sessions are HMAC-signed · passwords scrypt-hashed · role checked server-side
      </footer>
    </div>
  );
}
