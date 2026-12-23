"use client";

/**
 * HomeCarey — spiral-bound notebook pager (customer dashboard).
 *
 * A stack of paper pages (.nb-page) bound by spiral rings along the top edge.
 * Pages TURN like a legal pad: the active sheet rotates around its TOP edge
 * (rotateX 0 → -102deg) toward the viewer while the sheet underneath settles
 * flat; going back mirrors the motion (the previous sheet comes back down).
 *
 * Turning triggers:
 *   • wheel      — accumulates deltaY (≈40px threshold, 650ms cooldown);
 *                  if the cursor is inside a [data-scrollable] region that can
 *                  still scroll in that direction, the native scroll wins.
 *   • touch      — swipe up = next page, swipe down = previous (48px travel,
 *                  same inner-scrollable guard).
 *   • keyboard   — ArrowDown / PageDown → next · ArrowUp / PageUp → previous
 *                  (ignored while typing in form fields).
 *   • buttons    — circular neumorphic prev/next controls + a glass-chip
 *                  dock of page dots (macOS dock feel, 44px hit targets).
 *
 * `prefers-reduced-motion` swaps the 3D rotation for a simple crossfade.
 */

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

import { cn } from "@/lib/utils";

const FLIP_DURATION = 0.62;
const FLIP_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
/** How long the special "turn" styling stays active (flip + settle window). */
const TURN_WINDOW_MS = 780;
/** One gesture = one page (wheel bursts / double swipes are swallowed). */
const GESTURE_COOLDOWN_MS = 650;
const WHEEL_THRESHOLD = 40;
const WHEEL_GESTURE_GAP_MS = 240;
const TOUCH_THRESHOLD = 48;

/** Deterministic per-page tilt for a hand-made feel (SSR-stable, no Math.random). */
const PAGE_TILT = [0.35, -0.4, 0.2, -0.28, 0.42, -0.18];
/** Spiral binding rings along the top edge. */
const RING_COUNT = 9;

interface TurnState {
  dir: 1 | -1;
  from: number;
  id: number;
}

interface SheetMotion {
  animate: TargetAndTransition;
  transition: Transition;
}

/** Per-sheet framer-motion config for the current page/turn state (pure). */
function buildSheetMotion(
  index: number,
  page: number,
  turn: TurnState | null,
  reduced: boolean,
): SheetMotion {
  const tilt = PAGE_TILT[index % PAGE_TILT.length];
  const flipped = index < page;
  const turning = turn !== null;

  if (reduced) {
    return {
      animate: { rotate: tilt, opacity: flipped ? 0 : 1 },
      transition: { duration: 0.28, ease: "easeOut" },
    };
  }

  if (flipped) {
    // Sheet sweeping up and over the spiral binding.
    return {
      animate: { rotateX: -102, opacity: 0, rotate: tilt, scale: 1 },
      transition: {
        rotateX: { duration: FLIP_DURATION, ease: FLIP_EASE },
        opacity: { duration: 0.22, delay: 0.38, ease: "easeIn" },
        default: { duration: FLIP_DURATION, ease: FLIP_EASE },
      },
    };
  }

  if (turning && turn.dir === 1 && index === page) {
    // The sheet underneath settles flat as the top one lifts away.
    return {
      animate: {
        rotateX: [14, 0],
        opacity: [0.5, 1],
        scale: [0.97, 1],
        rotate: tilt,
      },
      transition: { duration: 0.52, delay: 0.1, ease: FLIP_EASE },
    };
  }

  if (turning && turn.dir === -1 && index === page) {
    // The previous sheet comes back down over the pad.
    return {
      animate: { rotateX: 0, opacity: 1, rotate: tilt, scale: 1 },
      transition: {
        rotateX: { duration: FLIP_DURATION, ease: FLIP_EASE },
        opacity: { duration: 0.26, delay: 0.06, ease: "easeOut" },
        default: { duration: FLIP_DURATION, ease: FLIP_EASE },
      },
    };
  }

  return {
    animate: { rotateX: 0, opacity: 1, rotate: tilt, scale: 1 },
    transition: { duration: 0.3, ease: "easeOut" },
  };
}

export interface NotebookPagerProps {
  /** 0-based active page index (controlled). */
  page: number;
  pageCount: number;
  /** Accessible names per page, e.g. ["My bookings", "Book a service", …]. */
  pageLabels: string[];
  onPageChange: (page: number) => void;
  /** Exactly `pageCount` children — one per sheet. */
  children: ReactNode;
}

/** Can `box` still scroll in `direction` (1 = down, -1 = up)? */
function canScrollIn(box: HTMLElement, direction: 1 | -1): boolean {
  if (box.scrollHeight <= box.clientHeight + 1) return false;
  return direction > 0
    ? box.scrollTop + box.clientHeight < box.scrollHeight - 1
    : box.scrollTop > 0;
}

/**
 * Nearest [data-scrollable] ancestor of `node` (inside `root`) that can still
 * scroll in `direction`. When this returns a box, the wheel/touch gesture
 * belongs to the page content, not the notebook.
 */
function scrollableAncestor(
  node: EventTarget | null,
  root: HTMLElement,
  direction: 1 | -1,
): HTMLElement | null {
  let scope: Element | null = node instanceof Element ? node : null;
  while (scope) {
    const box = scope.closest("[data-scrollable]") as HTMLElement | null;
    if (!box || !root.contains(box)) return null;
    if (canScrollIn(box, direction)) return box;
    scope = box.parentElement;
  }
  return null;
}

export function NotebookPager({
  page,
  pageCount,
  pageLabels,
  onPageChange,
  children,
}: NotebookPagerProps) {
  const reduced = useReducedMotion() ?? false;
  const rootRef = useRef<HTMLDivElement>(null);
  const sheetsRef = useRef<(HTMLDivElement | null)[]>([]);

  const pageRef = useRef(page);
  const onPageChangeRef = useRef(onPageChange);
  const prevPageRef = useRef(page);
  const cooldownUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelLastAtRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const turnIdRef = useRef(0);
  const hadFocusRef = useRef(false);

  const [turn, setTurn] = useState<TurnState | null>(null);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);
  useEffect(() => {
    onPageChangeRef.current = onPageChange;
  }, [onPageChange]);

  /* ── Turn trigger (cooldown-guarded; gestures remember focus ownership) ── */
  const goTo = useCallback(
    (next: number, viaGesture: boolean) => {
      const now = performance.now();
      if (next === pageRef.current) return;
      if (next < 0 || next >= pageCount) return;
      if (now < cooldownUntilRef.current) return;
      cooldownUntilRef.current = now + GESTURE_COOLDOWN_MS;
      if (viaGesture) {
        hadFocusRef.current =
          rootRef.current?.contains(document.activeElement) ?? false;
      }
      onPageChangeRef.current(next);
    },
    [pageCount],
  );

  const flip = useCallback(
    (dir: 1 | -1) => {
      goTo(pageRef.current + dir, true);
    },
    [goTo],
  );

  /* ── React to page changes (gesture OR programmatic): run the turn ── */
  useEffect(() => {
    if (page === prevPageRef.current) return;
    const from = prevPageRef.current;
    const dir: 1 | -1 = page > from ? 1 : -1;
    prevPageRef.current = page;
    wheelAccumRef.current = 0;

    if (reduced) {
      // Crossfade mode needs no turn styling; clear any stale turn asynchronously.
      const clearTimer = window.setTimeout(() => setTurn(null), 0);
      return () => window.clearTimeout(clearTimer);
    }

    const id = ++turnIdRef.current;
    setTurn({ dir, from, id });
    const timer = window.setTimeout(() => {
      setTurn((current) => (current && current.id === id ? null : current));
      // Keep keyboard focus inside the notebook after the sheet underneath changed.
      const root = rootRef.current;
      const sheet = sheetsRef.current[page];
      if (root && sheet && hadFocusRef.current && !root.contains(document.activeElement)) {
        sheet.focus({ preventScroll: true });
      }
      hadFocusRef.current = false;
    }, TURN_WINDOW_MS);
    return () => window.clearTimeout(timer);
  }, [page, reduced]);

  /* ── Wheel → page turns (native listener so preventDefault works) ── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onWheel = (event: WheelEvent) => {
      // Horizontal scrolling is never a page turn.
      if (event.deltaX !== 0 && Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        return;
      }
      const direction: 1 | -1 = event.deltaY > 0 ? 1 : -1;
      if (scrollableAncestor(event.target, root, direction)) return;
      event.preventDefault();

      const now = performance.now();
      if (now - wheelLastAtRef.current > WHEEL_GESTURE_GAP_MS) {
        wheelAccumRef.current = 0;
      }
      wheelLastAtRef.current = now;
      if (now < cooldownUntilRef.current) return;

      const unit =
        event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * 400 : event.deltaY;
      const accumulated = wheelAccumRef.current + unit;
      wheelAccumRef.current = accumulated;
      if (Math.abs(accumulated) >= WHEEL_THRESHOLD) {
        wheelAccumRef.current = 0;
        flip(accumulated > 0 ? 1 : -1);
      }
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [flip]);

  /* ── Touch: swipe up = next page, swipe down = previous ── */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onTouchStart = (event: TouchEvent) => {
      touchStartRef.current =
        event.touches.length === 1
          ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
          : null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const start = touchStartRef.current;
      if (!start || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dy = start.y - touch.clientY;
      if (Math.abs(start.x - touch.clientX) > Math.abs(dy)) return; // horizontal swipe
      const direction: 1 | -1 = dy > 0 ? 1 : -1;
      if (scrollableAncestor(event.target, root, direction)) {
        touchStartRef.current = null; // inner list owns the gesture
        return;
      }
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start) return;
      const end = event.changedTouches[0];
      if (!end) return;
      const dy = start.y - end.clientY; // > 0 = swiped up = next page
      if (Math.abs(dy) >= TOUCH_THRESHOLD) {
        flip(dy > 0 ? 1 : -1);
      }
    };

    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    root.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      root.removeEventListener("touchend", onTouchEnd);
    };
  }, [flip]);

  /* ── Keyboard: Arrow/Page keys turn pages (unless typing in a field) ── */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        flip(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        flip(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flip]);

  const sheets = useMemo(() => Children.toArray(children), [children]);

  /* Stable per-sheet motion configs — unrelated re-renders (live slot updates,
   * toasts, form typing) must never restart a keyframe mid-turn.            */
  const motionConfigs = useMemo(
    () =>
      Array.from({ length: pageCount }, (_, index) =>
        buildSheetMotion(index, page, turn, reduced),
      ),
    [pageCount, page, turn, reduced],
  );

  return (
    <div className="relative">
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="notebook"
        aria-label={`My HomeCarey notebook — ${pageCount} pages`}
        tabIndex={0}
        className="nb-perspective relative h-[34rem] rounded-[1.4rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-[36rem]"
      >
        {/* Spiral binding — sits above the sheets so they turn beneath it */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-2.5 z-50 flex items-start justify-between px-[9%]"
        >
          {Array.from({ length: RING_COUNT }, (_, ring) => (
            <span
              key={ring}
              className="nb-ring"
              style={{ marginTop: ring % 2 === 0 ? 0 : 3 }}
            />
          ))}
        </div>

        {/* The paper sheets */}
        {sheets.map((sheet, index) => {
          const motionProps =
            motionConfigs[index] ?? buildSheetMotion(index, page, turn, reduced);
          const active = index === page;
          return (
            <div
              key={index}
              className="absolute inset-0"
              /* Stacked sheets: higher page = lower z (a legal pad). The wrapper
               * itself must not swallow clicks — flipped sheets are inert. */
              style={{ zIndex: (pageCount - index) * 10, pointerEvents: active ? "auto" : "none" }}
            >
              <motion.div
                ref={(el) => {
                  sheetsRef.current[index] = el;
                }}
                className="nb-page absolute inset-0"
                tabIndex={-1}
                style={{
                  /* Inline positioning: the .nb-page class itself sets
                   * `position: relative` and, living late in the cascade, it
                   * beats Tailwind's `absolute` utility — inline styles keep
                   * every sheet pinned to its wrapper (inset 0). */
                  position: "absolute",
                  inset: 0,
                  transformOrigin: "top center",
                  pointerEvents: active ? "auto" : "none",
                }}
                initial={false}
                animate={motionProps.animate}
                transition={motionProps.transition}
                inert={!active}
                aria-hidden={!active}
              >
                {/* Front face (paper rules + terracotta margin come from .nb-page) */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-[1.1rem_1.1rem_1.6rem_1.6rem]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {sheet}
                </div>
                {/* Back face — the page underside visible mid-flip */}
                <div
                  className="nb-page-back absolute inset-0 overflow-hidden rounded-[1.1rem_1.1rem_1.6rem_1.6rem]"
                  style={{
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="nb-flip-shadow absolute inset-0" />
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Turn controls */}
      <div className="mt-5 flex items-center justify-center gap-4 sm:gap-6">
        <TurnButton
          dir={-1}
          disabled={page === 0}
          label="Turn back to the previous page"
          onClick={() => flip(-1)}
        />
        {/* Page-dot dock — a little glass pill resting on the leather cover.
         * Colour sweep only: the dots keep their 44px hit areas. */}
        <nav
          aria-label="Notebook pages"
          className="glass-chip flex items-center gap-1 rounded-full p-1"
        >
          {sheets.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index, true)}
              aria-label={`Go to page ${index + 1}: ${pageLabels[index] ?? "notebook page"}`}
              aria-current={index === page ? "page" : undefined}
              className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span
                className={cn(
                  "block rounded-full transition-all",
                  index === page
                    ? "size-3 bg-brand shadow-glow"
                    : "size-2.5 bg-off-blue/35 hover:bg-off-blue/60",
                )}
              />
            </button>
          ))}
        </nav>
        <TurnButton
          dir={1}
          disabled={page === pageCount - 1}
          label="Turn to the next page"
          onClick={() => flip(1)}
        />
      </div>

      {/* Screen-reader page announcement */}
      <p className="sr-only" aria-live="polite">
        Page {page + 1} of {pageCount} — {pageLabels[page] ?? "notebook page"}
      </p>
    </div>
  );
}

function TurnButton({
  dir,
  disabled,
  label,
  onClick,
}: {
  dir: 1 | -1;
  disabled: boolean;
  label: string;
  onClick: () => void;
}) {
  const Icon = dir === 1 ? ChevronUp : ChevronDown;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="neu-raised neu-press grid size-11 place-items-center rounded-full bg-clay text-ink transition-all hover:text-brand active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
