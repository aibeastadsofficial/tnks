"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Loader2,
  ReceiptText,
  RotateCcw,
  ArrowRight,
  AlertTriangle,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useBookingFlow,
  DateStrip,
  SlotGrid,
  StepProgress,
  SecureNote,
  type BookingFormState,
} from "./booking-flow";
import { BookingDetailsForm } from "./booking-details-form";
import { SectionHeader } from "./blueprint";
import { useApp } from "@/components/app/app-context";
import type { ServiceRecord } from "@/lib/services-data";
import { formatInr } from "@/lib/pricing";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BookingSection({ services }: { services: ServiceRecord[] }) {
  const flow = useBookingFlow(services);
  const { toast } = useToast();
  const { user, navigate } = useApp();

  /* Booking requires an account — guests get the sign-in nudge instead. */
  const requireLogin = () => {
    toast({
      title: "Please log in to book",
      description: "Sign in or create a free account — first visit ₹200, after that ₹300.",
    });
    navigate("auth");
  };

  useEffect(() => {
    if (flow.confirmation) {
      toast({
        title: "Arrival window reserved",
        description: `Reference ${flow.confirmation.reference} — ${flow.confirmation.timeSlotLabel}, ${flow.confirmation.serviceName}.`,
      });
    }
  }, [flow.confirmation, toast]);

  const monthLabel = useMemo(
    () =>
      new Date(`${flow.date}T12:00:00`).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    [flow.date]
  );

  const updateForm = (key: keyof BookingFormState, value: string) =>
    flow.setForm((f) => ({ ...f, [key]: value }));

  return (
    <section
      id="booking"
      aria-label="Real-time booking"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="aurora-lavender absolute -right-48 top-10 size-[36rem] rounded-full"
      />
      <div
        aria-hidden="true"
        className="aurora-mint absolute -left-56 bottom-0 size-[32rem] rounded-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <SectionHeader index="SEC.03" label="LIVE RESERVATION GRID">
            <span
              aria-live="polite"
              className={cn(
                "glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
                flow.connected
                  ? "text-[#00A8E8]"
                  : "text-[#F5A623]"
              )}
            >
              <Radio className="size-3" aria-hidden="true" />
              {flow.connected ? "Real-time sync active" : "Reconnecting…"}
            </span>
          </SectionHeader>
        </motion.div>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.08 }}
            className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Reserve Immediate Specialist Availability
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.16 }}
            className="mt-4 text-base leading-relaxed text-off-blue sm:text-lg"
          >
            Book from any device — the calendar is synced live across every
            screen, and each arrival window is locked to a single estate the
            moment it is reserved.
          </motion.p>
        </div>

        {/* Grid — one hero glass layer holding three molded clay cards */}
        <div className="glass-panel mt-14 rounded-3xl p-4 sm:p-5 lg:p-6">
          <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-[280px_minmax(0,1fr)_350px] lg:gap-6">
          {/* ── Specialist panel ── */}
          <motion.aside
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE }}
            aria-label="Lead specialist"
            className="clay-panel relative p-6"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <span className="neu-pressed grid size-14 place-items-center rounded-2xl bg-[#E6EEF8] font-display text-sm font-semibold tracking-[0.08em] text-[#4A6CF7]">
                  MV
                </span>
                <span className="absolute -bottom-1 -right-1 grid size-5 place-items-center rounded-full bg-[#00A8E8] text-white ring-2 ring-[#E6EEF8]">
                  <BadgeCheck className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold text-ink">Marcus Vance</p>
                <p className="text-xs leading-snug text-off-blue">
                  Lead Climate & Hydronics Specialist
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-brand">
                  14 Yrs Master Guild · Top Tier
                </p>
              </div>
            </div>

            <Separator className="my-5" />

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {["MV", "SK", "DL"].map((initials, i) => (
                  <span
                    key={initials}
                    className={
                      "grid size-9 place-items-center rounded-full text-[10px] font-bold ring-2 ring-[#E6EEF8] " +
                      (i === 0
                        ? "bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white"
                        : i === 1
                          ? "bg-[#E6EEF8] text-[#F5A623] shadow-[2px_2px_5px_#C8D4E6,-2px_-2px_5px_#FFFFFF]"
                          : "bg-[#E6EEF8] text-[#00A8E8] shadow-[2px_2px_5px_#C8D4E6,-2px_-2px_5px_#FFFFFF]")
                    }
                  >
                    {initials}
                  </span>
                ))}
                <span className="grid size-9 place-items-center rounded-full bg-[#E6EEF8] text-[10px] font-bold text-[#8FA0B5] ring-2 ring-[#E6EEF8] shadow-[inset_2px_2px_4px_#C8D4E6,inset_-2px_-2px_4px_#FFFFFF]">
                  +6
                </span>
              </div>
              <p className="text-xs leading-snug text-off-blue">
                <strong className="font-semibold text-ink">9 Master Technicians</strong>{" "}
                currently on active dispatch in Greater LA & OC.
              </p>
            </div>

            <div className="neu-pressed mt-5 flex items-center gap-2.5 rounded-2xl bg-[#E6EEF8] px-3.5 py-3">
              <span
                className="animate-pulse-dot inline-block size-2 shrink-0 rounded-full bg-[#00A8E8]"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold text-[#5A6B82]">Dispatch grid online</p>
            </div>
          </motion.aside>

          {/* ── Live calendar panel ── */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="clay-panel relative p-6 sm:p-7"
          >
            <DateStrip
              days={flow.days}
              dayIndex={flow.dayIndex}
              onSelect={flow.setDayIndex}
              monthLabel={monthLabel}
            />
            <SlotGrid
              slots={flow.slots}
              loading={flow.slotsLoading}
              error={flow.slotsError}
              slotId={flow.slotId}
              onSelect={flow.setSlotId}
              onRetry={() => flow.loadSlots(flow.date, flow.serviceId)}
              clients={flow.clients}
              connected={flow.connected}
              flashSlot={flow.flashSlot}
            />
            <p className="neu-pressed mt-5 flex items-center gap-2 rounded-2xl bg-[#E6EEF8] px-3.5 py-2.5 text-xs font-medium text-[#5A6B82]">
              <Clock className="size-3.5 shrink-0 text-[#4A6CF7]" aria-hidden="true" />
              Exact 30-minute verified arrival windows · GPS trajectory & credential
              dossier shared in real-time.
            </p>
          </motion.div>

          {/* ── Reservation ledger ── */}
          <motion.aside
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
            aria-label="Booking summary"
            className="clay-panel relative overflow-hidden p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="aurora-brand absolute -right-16 -top-16 size-48 rounded-full opacity-60"
            />

            <div className="relative">
              <div className="flex items-start gap-3">
                <span className="neu-pressed grid size-10 shrink-0 place-items-center rounded-2xl bg-[#E6EEF8] text-[#8E44AD]">
                  <ReceiptText className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="kicker text-brand">Field Ledger · Live</p>
                  <h3 className="mt-1 font-display text-[15px] font-semibold leading-tight text-ink">
                    Architectural Diagnostic Ledger
                  </h3>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-off-blue/70">
                    Includes full report · 0 hidden surcharges
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <StepProgress step={flow.step} />
              </div>

              {/* ── Step: window ── */}
              {flow.step === "window" && (
                <div className="mt-6">
                  <p className="text-xs font-semibold text-off-blue">Specialty</p>
                  <Select value={flow.serviceId} onValueChange={flow.setServiceId}>
                    <SelectTrigger
                      aria-label="Select specialty"
                      className="mt-1.5 h-11 rounded-2xl border-white/65 bg-[#E6EEF8] text-sm font-medium text-[#5A6B82] focus:ring-[#4A6CF7]/40"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {services.map((s) => (
                        <SelectItem key={s.id} value={s.id} className="text-sm">
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-off-blue">Master diagnostic intake</dt>
                      <dd className="inr-tag inline-flex items-baseline gap-1.5 px-2.5 py-1 text-[13px] font-bold">
                        ₹200
                        <span className="text-[10px] font-semibold">first visit</span>
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-off-blue">Digital care ledger</dt>
                      <dd>
                        <span className="inr-tag inline-flex items-center px-2.5 py-1 text-[11px] font-bold">
                          Included
                        </span>
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-off-blue">Arrival window lock</dt>
                      <dd>
                        <span className="inr-tag inline-flex items-center px-2.5 py-1 text-[11px] font-bold">
                          Included
                        </span>
                      </dd>
                    </div>
                    {flow.slotId && (
                      <div className="neu-pressed flex items-baseline justify-between gap-3 rounded-2xl bg-[#E6EEF8] px-3.5 py-2.5">
                        <dt className="text-off-blue">Selected window</dt>
                        <dd className="text-right text-[13px] font-semibold text-ink">
                          {flow.selectedSlotLabel}
                          <span className="block text-[11px] font-normal text-off-blue">
                            {flow.prettyDate}
                          </span>
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5 border-t border-line pt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-ink">Guaranteed Total</span>
                      <span className="inr-tag inline-flex items-baseline gap-1.5 px-3.5 py-1.5 font-display text-2xl font-bold">
                        ₹200
                        <span className="text-xs font-semibold">first visit</span>
                      </span>
                    </div>
                    <p className="mt-1 text-right text-[11px] text-off-blue/80">
                      Every visit after your first is ₹300 — same price for all services.
                    </p>
                    <Button
                      onClick={() => (user ? flow.confirmWindow() : requireLogin())}
                      disabled={!flow.slotId}
                      className="btn-bp-solid mt-4 h-12 w-full text-sm font-semibold disabled:opacity-40"
                    >
                      {user ? "Confirm Window" : "Log in to book"}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                    {!flow.slotId && (
                      <p className="mt-2.5 text-center text-[11px] text-off-blue/70">
                        Select an arrival window to continue
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ── Step: details ── */}
              {flow.step === "details" && (
                <div className="mt-6">
                  <div className="neu-pressed mb-5 flex items-center justify-between gap-3 rounded-2xl bg-[#E6EEF8] px-3.5 py-3">
                    <div className="text-[13px]">
                      <p className="font-semibold text-ink">{flow.selectedSlotLabel}</p>
                      <p className="text-[11px] text-off-blue">{flow.prettyDate}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => flow.setStep("window")}
                      className="text-xs font-bold text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      Change
                    </button>
                  </div>

                  <BookingDetailsForm
                    form={flow.form}
                    onChange={updateForm}
                    postal={flow.postal}
                    onPostalChange={flow.setPostal}
                    fieldErrors={flow.fieldErrors}
                  />

                  {flow.formError && (
                    <p
                      role="alert"
                      className="neu-pressed mt-4 flex items-start gap-2 rounded-2xl border border-[#E84393]/35 bg-[#F8E0EC]/75 px-3.5 py-3 text-[13px] font-medium text-[#E84393]"
                    >
                      <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {flow.formError}
                    </p>
                  )}

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="ghost"
                      onClick={() => flow.setStep("window")}
                      className="btn-bp h-12 flex-1 border-none text-sm font-semibold text-off-blue hover:text-brand"
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                      Back
                    </Button>
                    <Button
                      onClick={flow.submitBooking}
                      disabled={flow.submitting}
                      className="btn-bp-solid h-12 flex-[2] text-sm font-semibold disabled:opacity-60"
                    >
                      {flow.submitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                          Confirming…
                        </>
                      ) : (
                        "Confirm Booking"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* ── Step: confirmed ── */}
              {flow.step === "confirmed" && flow.confirmation && (
                <div className="mt-8 text-center">
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="neu-raised mx-auto grid size-16 place-items-center rounded-full bg-[#E6EEF8] text-[#00A8E8]"
                  >
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                  </motion.span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                    Arrival Window Reserved
                  </h3>
                  <div className="neu-pressed mt-4 rounded-2xl bg-[#E6EEF8] px-4 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-off-blue">
                      Care Ledger Reference
                    </p>
                    <p className="mt-1 font-mono-hc text-2xl font-bold tracking-[0.12em] text-brand">
                      {flow.confirmation.reference}
                    </p>
                  </div>
                  <dl className="mt-5 space-y-2.5 text-left text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-off-blue">Service</dt>
                      <dd className="text-right font-medium text-ink">{flow.confirmation.serviceName}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-off-blue">Inspection date</dt>
                      <dd className="font-medium text-ink">{flow.prettyDate}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-off-blue">Arrival window</dt>
                      <dd className="font-medium text-ink">{flow.confirmation.timeSlotLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-off-blue">Guaranteed total</dt>
                      <dd className="text-right">
                        <span className="inr-tag inline-flex items-center px-3 py-1 text-sm font-bold">
                          {formatInr(flow.confirmation.price)}
                        </span>
                        {flow.confirmation.isFirstBooking ? (
                          <span className="glass-chip ml-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold text-[#00A8E8]">
                            First visit
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  </dl>
                  <Button
                    onClick={flow.resetFlow}
                    variant="ghost"
                    className="btn-bp mt-6 h-11 w-full border-none text-sm font-semibold text-off-blue hover:text-brand"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Book Another Window
                  </Button>
                </div>
              )}

              {flow.step !== "confirmed" && (
                <div className="mt-6">
                  <SecureNote>
                    <span className="text-off-blue/70">Private & encrypted dispatch · Zero hidden surcharges</span>
                  </SecureNote>
                </div>
              )}
            </div>
          </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
