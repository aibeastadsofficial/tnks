"use client";

import { MapPin, User, Mail, Phone, Home } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BookingFormState } from "./booking-flow";
import { cn } from "@/lib/utils";

type FieldKey = keyof BookingFormState | "postal";

export function BookingDetailsForm({
  form,
  onChange,
  postal,
  onPostalChange,
  fieldErrors,
  dark = false,
}: {
  form: BookingFormState;
  onChange: (key: keyof BookingFormState, value: string) => void;
  postal: string;
  onPostalChange: (value: string) => void;
  fieldErrors: Partial<Record<FieldKey, string>>;
  /** Accepted for API compatibility — the clay theme is light everywhere. */
  dark?: boolean;
}) {
  void dark;

  const inputCls = "h-11 text-sm font-medium text-ink";
  const labelCls = "text-xs font-semibold text-ink";
  const errorCls = "mt-1.5 text-xs font-medium text-destructive";

  return (
    <div className="grid gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="bk-name" className={labelCls}>
          Full name
        </Label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand/70"
            aria-hidden="true"
          />
          <Input
            id="bk-name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Alexandra Sterling"
            aria-invalid={Boolean(fieldErrors.name)}
            className={cn(inputCls, "pl-10")}
          />
        </div>
        {fieldErrors.name && (
          <p role="alert" className={errorCls}>{fieldErrors.name}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="bk-email" className={labelCls}>
            Email
          </Label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand/70"
              aria-hidden="true"
            />
            <Input
              id="bk-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => onChange("email", e.target.value)}
              placeholder="you@estate.com"
              aria-invalid={Boolean(fieldErrors.email)}
              className={cn(inputCls, "pl-10")}
            />
          </div>
          {fieldErrors.email && (
            <p role="alert" className={errorCls}>{fieldErrors.email}</p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="bk-phone" className={labelCls}>
            Phone
          </Label>
          <div className="relative">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand/70"
              aria-hidden="true"
            />
            <Input
              id="bk-phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => onChange("phone", e.target.value)}
              placeholder="+1 (310) 555-0134"
              aria-invalid={Boolean(fieldErrors.phone)}
              className={cn(inputCls, "pl-10")}
            />
          </div>
          {fieldErrors.phone && (
            <p role="alert" className={errorCls}>{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="bk-postal" className={labelCls}>
            Postal / Zip
          </Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand/70"
              aria-hidden="true"
            />
            <Input
              id="bk-postal"
              autoComplete="postal-code"
              value={postal}
              onChange={(e) => onPostalChange(e.target.value)}
              placeholder="90210"
              aria-invalid={Boolean(fieldErrors.postal)}
              className={cn(inputCls, "pl-10")}
            />
          </div>
          {fieldErrors.postal && (
            <p role="alert" className={errorCls}>{fieldErrors.postal}</p>
          )}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="bk-address" className={labelCls}>
            Estate address <span className="text-off-blue/50">(optional)</span>
          </Label>
          <div className="relative">
            <Home
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand/70"
              aria-hidden="true"
            />
            <Input
              id="bk-address"
              autoComplete="street-address"
              value={form.address}
              onChange={(e) => onChange("address", e.target.value)}
              placeholder="Street, city"
              className={cn(inputCls, "pl-10")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
