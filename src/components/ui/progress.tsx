"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

type ProgressTone = "ring" | "relax" | "strength" | "stretch";

const TONE_CLASS: Record<ProgressTone, string> = {
  ring: "neu-bar-ring",
  relax: "neu-bar-relax",
  strength: "neu-bar-strength",
  stretch: "neu-bar-stretch",
};

function Progress({
  className,
  indicatorClassName,
  tone = "ring",
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  tone?: ProgressTone;
  indicatorClassName?: string;
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "neu-track relative h-3 w-full overflow-hidden rounded-full p-[2px]",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full w-full flex-1 rounded-full transition-transform duration-500 ease-out",
          TONE_CLASS[tone],
          indicatorClassName,
        )}
        style={{ transform: `translateX(-${100 - Math.min(100, Math.max(0, value || 0))}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
