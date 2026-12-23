"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  PhoneCall,
  MessageCircle,
  Loader2,
  Send,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { SectionHeader, CoordReadout } from "./blueprint";

type FormStatus = "idle" | "sending" | "sent";

export function ConciergeSection() {
  const { toast } = useToast();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      next.message = "Please tell us a little more (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          kind: "enquiry",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Unable to send right now.");
      setStatus("sent");
      toast({
        title: "Enquiry received",
        description: "Our Senior Estate Concierge will respond shortly.",
      });
    } catch (err) {
      setStatus("idle");
      toast({
        title: "Couldn't send your enquiry",
        description:
          err instanceof Error ? err.message : "Please try again in a moment.",
        variant: "destructive",
      });
    }
  };

  const inputCls =
    "h-11 rounded-2xl border-white/65 bg-[#E6EEF8] text-sm font-medium text-[#5A6B82] placeholder:text-[#8FA0B5] focus-visible:border-[#4A6CF7]/55 focus-visible:ring-[#4A6CF7]/30";
  const labelCls = "text-xs font-semibold text-[#8FA0B5]";

  return (
    <section id="contact" aria-label="Contact concierge" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="clay-panel relative overflow-hidden rounded-[2.5rem]! px-6 py-14 text-ink sm:px-12 lg:px-16"
        >
          {/* Atmosphere — soft pastel aurora blobs */}
          <div
            aria-hidden="true"
            className="aurora-lavender absolute -right-24 -top-24 size-96 rounded-full"
          />
          <div
            aria-hidden="true"
            className="aurora-peach absolute -bottom-32 -left-24 size-96 rounded-full"
          />

          <div className="relative">
            {/* Clay section strip */}
            <SectionHeader index="SEC.05" label="PRIORITY DESK">
              <CoordReadout x={1131} y={3680} className="hidden sm:block" />
            </SectionHeader>

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Copy + contact channels */}
            <div>
              <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.6rem]">
                Need an Immediate Emergency Specialist or Custom
                Multi-Property Portfolio Plan?
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-off-blue">
                Our Senior Estate Concierge is available 24/7 for high-priority
                dispatches, estate portfolio audits, and non-disclosure service
                contracts.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <a
                  href="tel:+1800427391"
                  className="glass-panel group inline-flex items-center gap-3 rounded-[1.75rem] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-glow-ring">
                    <PhoneCall className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="kicker block text-off-blue">
                      Direct Estate Dispatch · 24/7
                    </span>
                    <span className="block font-display text-lg font-bold text-ink transition-colors group-hover:text-brand">
                      +1 (800) 427-391
                    </span>
                  </span>
                </a>
                <a
                  href="https://wa.me/1800427391"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bp inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-4 text-[11px] font-bold uppercase tracking-[0.12em] !text-[#00A8E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <MessageCircle className="size-4.5" aria-hidden="true" />
                  WhatsApp Concierge
                </a>
              </div>

              <p className="mt-7 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-off-blue/80">
                <ShieldCheck className="size-4 shrink-0 text-brand" aria-hidden="true" />
                Serving Greater LA & OC · concierge@homecarey.luxury
              </p>
            </div>

            {/* Enquiry form */}
            <div className="clay-card p-6 sm:p-7">
              {status === "sent" ? (
                <div className="flex min-h-80 flex-col items-center justify-center text-center">
                  <span className="neu-pressed grid size-16 place-items-center rounded-full bg-[#E6EEF8] text-[#00A8E8]">
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                    Enquiry Received
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-off-blue">
                    Our Senior Estate Concierge will reach out shortly. For
                    immediate dispatch, call{" "}
                    <a href="tel:+1800427391" className="font-semibold text-brand">
                      +1 (800) 427-391
                    </a>
                    .
                  </p>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setStatus("idle");
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="btn-bp mt-6 border-none px-5 text-sm font-semibold focus-visible:ring-0"
                  >
                    Send another enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Concierge enquiry">
                  <p className="kicker text-brand">SEC.05 / Direct Channel</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">Send an Enquiry</h3>
                  <p className="mt-1 text-[11px] font-medium text-off-blue/70">
                    Non-disclosure service contracts available on request.
                  </p>

                  <div className="mt-5 grid gap-4">
                    <div className="grid gap-1.5">
                      <Label htmlFor="cc-name" className={labelCls}>
                        Name
                      </Label>
                      <Input
                        id="cc-name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className={inputCls}
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="cc-email" className={labelCls}>
                        Email
                      </Label>
                      <Input
                        id="cc-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@estate.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputCls}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="cc-message" className={labelCls}>
                        How can our concierge assist?
                      </Label>
                      <textarea
                        id="cc-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Emergency specialist, portfolio audit, NDA contract…"
                        aria-invalid={Boolean(errors.message)}
                        className="neu-pressed w-full rounded-2xl border border-white/65 bg-[#E6EEF8] px-3.5 py-2.5 text-sm font-medium text-[#5A6B82] placeholder:text-[#8FA0B5] focus-visible:border-[#4A6CF7]/55 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#4A6CF7]/30"
                      />
                      {errors.message && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-bp-solid mt-6 h-12 w-full text-sm font-semibold tracking-wide"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="size-4" aria-hidden="true" />
                        Send Enquiry
                      </>
                    )}
                  </Button>
                  <p className="mt-3.5 text-center text-[11px] font-medium text-off-blue/70">
                    Private & encrypted dispatch — your details never leave our
                    estate desk.
                  </p>
                </form>
              )}
            </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
