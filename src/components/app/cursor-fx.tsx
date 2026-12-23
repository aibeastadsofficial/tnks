"use client";

/**
 * HomeCarey — water cursor FX.
 *
 * A droplet dot + springy ripple ring + lazy wobbling water blob that
 * trail the pointer, a fading droplet trail while you move, and a splash
 * of expanding ripple rings on click. The ring turns mint over
 * interactive elements and can show a tiny label via
 * `data-cursor-label="BOOK"` on any element.
 *
 * Fully disabled on touch devices and for prefers-reduced-motion —
 * the native cursor is untouched in those cases.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const DROPLET_COLORS = ["#4A6CF7", "#8E44AD", "#00A8E8", "#F5A623", "#E84393"];
const TRAIL_INTERVAL_MS = 46;
const TRAIL_MIN_SPEED = 1.6;
const RIPPLE_STAGGER_MS = 90;
const RIPPLE_LIFETIME_MS = 750;

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface TrailDot {
  id: number;
  x: number;
  y: number;
  color: string;
  drift: number;
}

let particleId = 0;

export function CursorFX() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "hover" | "down">("default");
  const [label, setLabel] = useState<string | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [trail, setTrail] = useState<TrailDot[]>([]);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.4 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.4 });
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.7 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.7 });
  const blobX = useSpring(mouseX, { stiffness: 90, damping: 18, mass: 1.1 });
  const blobY = useSpring(mouseY, { stiffness: 90, damping: 18, mass: 1.1 });

  const lastTrailAt = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });

  /* ── Enable only for fine pointers without reduced motion ── */
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("hc-cursor-active");
    return () => {
      document.documentElement.classList.remove("hc-cursor-active");
    };
  }, []);

  /* ── Pointer tracking + hover detection (event delegation) ── */
  useEffect(() => {
    if (!enabled) return;

    const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor]';
    const LABEL_ATTR = "data-cursor-label";

    const onMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      const target = event.target instanceof Element ? event.target : null;
      const hit = target?.closest<HTMLElement>(INTERACTIVE) ?? null;
      if (hit) {
        setVariant("hover");
        setLabel(hit.getAttribute(LABEL_ATTR));
      } else {
        setVariant("default");
        setLabel(null);
      }

      /* droplet trail — only when moving fast enough */
      const now = performance.now();
      const dx = event.clientX - lastPos.current.x;
      const dy = event.clientY - lastPos.current.y;
      const speed = Math.hypot(dx, dy);
      if (now - lastTrailAt.current > TRAIL_INTERVAL_MS && speed > TRAIL_MIN_SPEED) {
        lastTrailAt.current = now;
        lastPos.current = { x: event.clientX, y: event.clientY };
        const dot: TrailDot = {
          id: ++particleId,
          x: event.clientX + (Math.random() - 0.5) * 14,
          y: event.clientY + (Math.random() - 0.5) * 14,
          color: DROPLET_COLORS[Math.floor(Math.random() * DROPLET_COLORS.length)],
          drift: (Math.random() - 0.5) * 26,
        };
        setTrail((dots) => [...dots.slice(-9), dot]);
        window.setTimeout(() => {
          setTrail((dots) => dots.filter((d) => d.id !== dot.id));
        }, 620);
      } else if (speed > TRAIL_MIN_SPEED) {
        lastPos.current = { x: event.clientX, y: event.clientY };
      }
    };

    const onDown = (event: PointerEvent) => {
      setVariant("down");
      const x = event.clientX;
      const y = event.clientY;
      /* water splash — staggered ripple rings; the CSS `water-burst`
       * keyframes handle the expansion, we only stage the mounts */
      for (let i = 0; i < 3; i += 1) {
        const id = ++particleId;
        window.setTimeout(
          () => {
            setRipples((prev) => [...prev, { id, x, y }]);
            window.setTimeout(() => {
              setRipples((prev) => prev.filter((r) => r.id !== id));
            }, RIPPLE_LIFETIME_MS);
          },
          i * RIPPLE_STAGGER_MS
        );
      }
    };

    const onUp = () => setVariant("hover");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* lazy blob (translucent water aura) */}
      <motion.div
        aria-hidden="true"
        className="cursor-blob"
        style={{ x: blobX, y: blobY, translateX: "-50%", translateY: "-50%" }}
      />

      {/* springy ripple ring with optional label */}
      <motion.div
        aria-hidden="true"
        className="cursor-ring"
        data-variant={variant}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        {label ? (
          <span className="flex h-full w-full items-center justify-center text-[8px] font-bold tracking-[0.14em] text-[#4A6CF7]">
            {label}
          </span>
        ) : null}
      </motion.div>

      {/* crisp droplet */}
      <motion.div
        aria-hidden="true"
        className="cursor-dot"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
      />

      {/* droplet trail */}
      <AnimatePresence>
        {trail.map((dot) => (
          <motion.span
            key={dot.id}
            aria-hidden="true"
            className="cursor-trail-dot"
            style={{
              left: 0,
              top: 0,
              translateX: "-50%",
              translateY: "-50%",
              background: dot.color,
            }}
            initial={{ x: dot.x, y: dot.y, opacity: 0.9, scale: 1 }}
            animate={{ x: dot.x + dot.drift, y: dot.y + 18, opacity: 0, scale: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* click splash — expanding water ripple rings (CSS keyframes) */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="cursor-burst"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </>
  );
}

/**
 * Magnetic wrapper — children lean toward the pointer while hovered
 * (max 6px), then spring back. Use around primary CTAs.
 */
export function Magnetic({
  children,
  strength = 6,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      x.set(Math.max(-strength, Math.min(strength, relX * strength)));
      y.set(Math.max(-strength, Math.min(strength, relY * strength)));
    },
    [strength, x, y]
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
