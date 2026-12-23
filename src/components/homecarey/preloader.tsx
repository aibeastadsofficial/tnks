"use client";

/**
 * HomeCarey — FULL-PAGE VIDEO preloader (water edition).
 *
 * The whole page is the film: the user's "Video Project 2" — a green
 * line-art neighbourhood being built while a progress bar fills, on a
 * pure-white canvas — edge to edge, no added chrome of ours. It plays
 * ONCE per day (cookie `hc_booted`, read on the server): refreshing
 * goes straight to the content — only the specific view you are on
 * refreshes its own data. "Replay intro" in the footer clears the
 * cookie.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** The film runs a single 8.87s pass (loop point of the source cut off:
 * it completes the neighbourhood and the progress bar reads 100% at the
 * final frame — no repetition). The watchdog is a hard ceiling with load
 * margin: even if the film stalls we never trap the visitor. */
const WATCHDOG_MS = 12_000;

/* ── The film's paper ──────────────────────────────────────────
 * The uploaded film's canvas is pure white (measured rgb(255,255,255)
 * at every edge of the encoded crop). The page behind it uses the exact
 * same flat colour, so the letterbox areas are indistinguishable from
 * the film — the drawing simply floats on a full page of the same
 * paper, on any viewport shape. */
const FILM_PAPER = "#ffffff";

type Phase = "playing" | "exiting" | "done";

export function Preloader({
  skip = false,
  onFinish,
}: {
  skip?: boolean;
  onFinish?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>(skip ? "done" : "playing");
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const settledRef = useRef(false);

  /* ── Mount the film after hydration ──
   * SSR-ing a <video> trips React's muted-attribute hydration quirk, which
   * re-renders the subtree and shifts every Radix useId on the page. The
   * overlay itself is SSR-safe (solid paper), and the film's first frame is
   * the same paper — so mounting it one frame later is invisible. */
  useEffect(() => {
    if (skip) {
      onFinish?.();
      return;
    }
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, [skip, onFinish]);

  /* One-way latch: whatever finishes the film first wins. */
  const finish = useCallback(() => {
    if (settledRef.current) return;
    settledRef.current = true;
    setPhase((p) => (p === "done" ? p : "exiting"));
  }, []);

  /* Reduced motion: no film, no curtain — straight to the page. */
  const finishNow = useCallback(() => {
    if (settledRef.current) return;
    settledRef.current = true;
    setPhase("done");
    onFinish?.();
  }, [onFinish]);

  /* ── Reduced motion: skip the film entirely ── */
  useEffect(() => {
    if (skip) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raf = window.requestAnimationFrame(() => finishNow());
    return () => window.cancelAnimationFrame(raf);
  }, [skip, finishNow]);

  /* ── Nudge autoplay (muted + playsInline should already work) ── */
  useEffect(() => {
    if (skip || !mounted) return;
    videoRef.current?.play().catch(() => {
      /* autoplay refused — the watchdog will release the page */
    });
  }, [skip, mounted]);

  /* ── Watchdog: a stalled load can never trap the visitor ── */
  useEffect(() => {
    if (skip || phase !== "playing") return;
    const t = window.setTimeout(finish, WATCHDOG_MS);
    return () => window.clearTimeout(t);
  }, [skip, phase, finish]);

  /* ── Lift the curtain away ── */
  useEffect(() => {
    if (phase !== "exiting") return;
    const t = window.setTimeout(() => {
      setPhase("done");
      onFinish?.();
    }, 750);
    return () => window.clearTimeout(t);
  }, [phase, onFinish]);

  /* ── Remember the boot for 24h: refreshes skip the film ── */
  useEffect(() => {
    if (phase !== "done" || skip) return;
    document.cookie = "hc_booted=1; path=/; max-age=86400; samesite=lax";
    try {
      window.sessionStorage.setItem("hc_booted", "1");
    } catch {
      /* private mode — the cookie still covers us */
    }
  }, [phase, skip]);

  /* ── Lock scroll while the film runs ── */
  useEffect(() => {
    if (phase === "done") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      role="dialog"
      aria-label="HomeCarey intro film"
      aria-hidden={phase === "exiting"}
      style={{ background: FILM_PAPER }}
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden",
        phase === "exiting" && "animate-pl-exit"
      )}
    >
      {/* ── The film — full page, plays once (mounted post-hydration) ── */}
      {mounted ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain"
          src="/preloader/homecarey-intro-9s.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={finish}
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}

    </div>
  );
}
