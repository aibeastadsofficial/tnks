"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Hourglass,
  MapPin,
  CalendarCheck,
  ShieldCheck,
  ReceiptText,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useBookingUI } from "./stores";
import type { ServiceRecord } from "@/lib/services-data";

export function ServiceDetailDialog({
  service,
  onClose,
}: {
  service: ServiceRecord | null;
  onClose: () => void;
}) {
  const openBooking = useBookingUI((s) => s.openBooking);

  return (
    <Dialog open={Boolean(service)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[88vh] gap-0 overflow-y-auto scrollbar-slim p-0 sm:max-w-3xl"
      >
        {service && (
          <div className="grid sm:grid-cols-[1fr_1.05fr]">
            {/* Visual column */}
            <div className="relative min-h-56 sm:min-h-full">
              <div className="relative aspect-[16/10] h-full sm:aspect-auto">
                <Image
                  src={service.image}
                  alt={`${service.name} — HomeCarey specialist service`}
                  fill
                  sizes="(max-width: 640px) 92vw, 384px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#5A6B82]/45 via-[#5A6B82]/10 to-transparent"
                />
                <span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
                  {service.eyebrow}
                </span>
              </div>
            </div>

            {/* Details column */}
            <div className="flex flex-col p-6 sm:p-7">
              <DialogHeader className="space-y-3 text-left">
                <DialogTitle className="font-display text-2xl font-semibold leading-tight text-ink">
                  {service.name}
                </DialogTitle>
                <DialogDescription className="text-[15px] leading-relaxed text-off-blue">
                  {service.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#4A6CF7]">
                  <Hourglass className="size-3.5" aria-hidden="true" />
                  {service.duration}
                </span>
                <span className="capsule">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Greater LA & OC · 15-mi radius zones
                </span>
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-ink">
                  <ShieldCheck className="size-4 text-leaf" aria-hidden="true" />
                  Verified inclusions
                </h4>
                <ul className="mt-3 space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="neu-pressed flex items-start gap-2.5 rounded-xl bg-[#E6EEF8] px-3 py-2 text-sm font-medium text-[#5A6B82]">
                      <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-[#00A8E8]" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="my-6" />

              <div className="mt-auto">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-off-blue">
                      <ReceiptText className="size-3.5" aria-hidden="true" />
                      Verified intake · fixed upfront
                    </p>
                    <p className="inr-tag mt-1 inline-flex px-3 py-1.5 font-display text-2xl font-bold">
                      {service.priceLabel}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    onClose();
                    openBooking({ serviceId: service.id });
                  }}
                  className="btn-bp-solid mt-5 h-12 w-full text-[15px] font-semibold focus-visible:ring-0"
                >
                  <CalendarCheck className="size-4.5" aria-hidden="true" />
                  Reserve This Service
                </Button>
                <p className="mt-3 text-center text-xs text-off-blue">
                  Includes full diagnostic ledger · 0 hidden surcharges
                </p>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
