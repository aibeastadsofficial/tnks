"use client";

/**
 * HomeCarey — animated count-up number for the admin stat cards (Task T7).
 *
 * Counts from the previous value to the next with framer-motion's `animate`
 * (rAF under the hood); state is only touched from the animation callback.
 * Reduced-motion users get the final value instantly, derived at render.
 */
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

export function CountUp({
  value,
  format,
  duration = 0.9,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const currentRef = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(currentRef.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        currentRef.current = latest;
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, reduce, duration]);

  const shown = reduce ? value : display;
  return (
    <span>{format ? format(shown) : shown.toLocaleString("en-IN")}</span>
  );
}
