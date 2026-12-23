"use client";

import { useEffect } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Loader2,
  Lock,
  RotateCcw,
  UserPlus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useBookingUI } from "./stores";
import { useApp } from "@/components/app/app-context";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import type { ServiceRecord } from "@/lib/services-data";
import { formatInr } from "@/lib/pricing";
import { useToast } from "@/hooks/use-toast";

export function BookingDialog({ services }: { services: ServiceRecord[] }) {
  const open = useBookingUI((s) => s.open);
  const intent = useBookingUI((s) => s.intent);
  const closeBooking = useBookingUI((s) => s.closeBooking);
  const { toast } = useToast();

  /* Flow state is recreated whenever the dialog re-opens with a new intent. */
  const flowKey = open ? `${open}:${intent.serviceId ?? ""}:${intent.postal ?? ""}` : "closed";
  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeBooking()}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[88vh] gap-0 overflow-y-auto scrollbar-slim sm:max-w-lg"
      >
        {open && (
          <BookingDialogInner
            key={flowKey}
            services={services}
            intent={intent}
            onClose={closeBooking}
            toastFn={toast}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function BookingDialogInner({
  services,
  intent,
  onClose,
  toastFn,
}: {
  services: ServiceRecord[];
  intent: { serviceId?: string; postal?: string };
  onClose: () => void;
  toastFn: ReturnType<typeof useToast>["toast"];
}) {
  const flow = useBookingFlow(services, intent);
  const { user, userLoading, navigate } = useApp();

  useEffect(() => {
    if (flow.confirmation) {
      toastFn({
        title: "Arrival window reserved",
        description: `Reference ${flow.confirmation.reference} — ${flow.confirmation.timeSlotLabel}, ${flow.confirmation.serviceName}.`,
      });
    }
  }, [flow.confirmation, toastFn]);

  /* Signed in — prefill the contact card from the session (the server
   * enforces the session identity regardless of what the form holds). */
  useEffect(() => {
    if (!user) return;
    flow.setForm((f) => ({
      ...f,
      name: user.name,
      email: user.email,
      phone: f.phone || (user.phone ?? ""),
    }));
  }, [user]);

  /* While the session hydrates, hold on a soft check instead of flashing
   * the sign-in prompt at somebody who is already logged in. */
  if (userLoading) {
    return (
      <div className="flex flex-col items-center gap-3 py-14 text-center">
        <DialogTitle className="sr-only">Book White-Glove Service</DialogTitle>
        <Loader2 className="size-6 animate-spin text-brand" aria-hidden="true" />
        <p className="text-sm text-off-blue">Checking your session…</p>
      </div>
    );
  }

  /* ── GATE: booking requires an account ── */
  if (!user) {
    return <LoginToBook onClose={onClose} onNavigate={navigate} />;
  }

  const updateForm = (key: keyof BookingFormState, value: string) =>
    flow.setForm((f) => ({ ...f, [key]: value }));

  return (
    <>
      <DialogHeader className="space-y-2">
        <DialogTitle className="flex items-center gap-2.5 font-display text-xl font-semibold text-ink">
          Book White-Glove Service
        </DialogTitle>
        <DialogDescription className="text-sm text-off-blue">
          Verified intake · fixed upfront pricing · 365-day guarantee
        </DialogDescription>
        <div className="pt-2">
          <StepProgress step={flow.step} />
        </div>
      </DialogHeader>

      {/* Step: window */}
      {flow.step === "window" && (
        <div className="mt-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="dlg-service" className="text-xs font-semibold text-off-blue">
                Specialty
              </Label>
              <Select value={flow.serviceId} onValueChange={flow.setServiceId}>
                <SelectTrigger
                  id="dlg-service"
                  className="h-11 text-sm font-medium text-ink"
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
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="dlg-postal" className="text-xs font-semibold text-off-blue">
                Postal / Zip
              </Label>
              <Input
                id="dlg-postal"
                autoComplete="postal-code"
                value={flow.postal}
                onChange={(e) => flow.setPostal(e.target.value)}
                placeholder="90210"
                className="h-11 text-sm font-medium text-ink"
              />
            </div>
          </div>

          <div className="mt-5">
            <DateStrip
              days={flow.days}
              dayIndex={flow.dayIndex}
              onSelect={flow.setDayIndex}
              monthLabel={new Date(`${flow.date}T12:00:00`).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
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
          </div>

          <div className="clay-panel mt-6 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-semibold text-ink">
                {flow.service?.name}
              </span>
              <span className="inr-tag whitespace-nowrap px-3 py-1 font-display text-base font-bold">
                ₹200 <span className="text-[10px] font-semibold">first visit</span>
              </span>
            </div>
            <p className="mt-1 text-xs text-off-blue">
              First booking ₹200 · every visit after ₹300 · 0 hidden surcharges
            </p>
          </div>

          <Button
            onClick={flow.confirmWindow}
            disabled={!flow.slotId}
            className="btn-bp-solid mt-4 h-12 w-full text-[15px] font-semibold focus-visible:ring-0 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}

      {/* Step: details */}
      {flow.step === "details" && (
        <div className="mt-5">
          <div className="clay-panel mb-5 flex items-center justify-between gap-3 px-3.5 py-3">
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
              className="btn-bp h-12 flex-1 text-sm font-semibold focus-visible:ring-0"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Back
            </Button>
            <Button
              onClick={flow.submitBooking}
              disabled={flow.submitting}
              className="btn-bp-solid h-12 flex-[2] text-[15px] font-semibold focus-visible:ring-0"
            >
              {flow.submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Confirming…
                </>
              ) : (
                "Confirm · ₹200 first visit"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Step: confirmed */}
      {flow.step === "confirmed" && flow.confirmation && (
        <div className="mt-6 text-center">
          <span className="neu-raised mx-auto grid size-16 place-items-center rounded-full bg-[#E6EEF8] text-[#00A8E8]">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold text-ink">
            Arrival Window Reserved
          </h3>
          <div className="clay-panel mt-4 px-4 py-4">
            <p className="kicker text-[10px] text-off-blue">
              Care Ledger Reference
            </p>
            <p className="mt-1 font-mono-hc text-2xl font-semibold tracking-[0.2em] text-brand">
              {flow.confirmation.reference}
            </p>
          </div>
          <dl className="mt-5 space-y-2.5 text-left text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-off-blue">Service</dt>
              <dd className="text-right font-medium text-ink">
                {flow.confirmation.serviceName}
              </dd>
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
                <span className="inr-tag inline-flex px-2.5 py-1 text-sm font-bold">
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
          <div className="mt-6 flex gap-3">
            <Button
              onClick={flow.resetFlow}
              variant="ghost"
              className="btn-bp h-11 flex-1 text-sm font-semibold focus-visible:ring-0"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Book Another
            </Button>
            <Button
              onClick={onClose}
              className="btn-bp-solid h-11 flex-1 text-sm font-semibold focus-visible:ring-0"
            >
              Done
            </Button>
          </div>
        </div>
      )}

      {flow.step !== "confirmed" && (
        <div className="mt-5">
          <SecureNote />
        </div>
      )}
    </>
  );
}

/** ── The "please log on to book" prompt shown to signed-out visitors ── */
function LoginToBook({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: (view: "site" | "auth" | "customer" | "staff" | "admin") => void;
}) {
  const goAuth = () => {
    onClose();
    onNavigate("auth");
  };

  return (
    <div className="glass-panel rounded-3xl px-4 py-5 text-center sm:px-5">
      <span className="neu-pressed mx-auto grid size-16 place-items-center rounded-full bg-[#E6EEF8] text-[#8E44AD]">
        <Lock className="size-7" aria-hidden="true" />
      </span>
      <DialogTitle className="mt-4 flex items-center justify-center gap-2.5 font-display text-xl font-semibold text-ink">
        Please log in to book
      </DialogTitle>
      <DialogDescription className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-off-blue">
        Sign in or create your free HomeCarey account to reserve an arrival
        window — your first visit is <strong className="text-ink">₹200</strong>,
        every visit after <strong className="text-ink">₹300</strong>.
      </DialogDescription>

      <div className="mt-5 flex flex-col gap-2.5">
        <Button onClick={goAuth} className="btn-bp-solid h-12 w-full text-[15px] font-semibold focus-visible:ring-0">
          Sign in
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <Button
          onClick={goAuth}
          variant="ghost"
          className="btn-bp h-11 w-full text-sm font-semibold focus-visible:ring-0"
        >
          <UserPlus className="size-4" aria-hidden="true" />
          Create a free account
        </Button>
      </div>

      <OAuthButtons className="mt-5" />

      <p className="mt-5 text-[11px] leading-relaxed text-off-blue/70">
        Bookings are tied to your account, so your history, pricing and live
        slot sync follow you on every device.
      </p>
    </div>
  );
}
