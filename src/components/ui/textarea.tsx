import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-white/65 placeholder:text-[#8FA0B5] focus-visible:border-[#4A6CF7]/55 focus-visible:ring-[#4A6CF7]/20 aria-invalid:ring-[#E84393]/25 aria-invalid:border-[#E84393] flex field-sizing-content min-h-16 w-full rounded-2xl border bg-[#E6EEF8] px-3.5 py-2.5 text-base text-[#5A6B82] shadow-[inset_4px_4px_8px_#C8D4E6,inset_-4px_-4px_8px_#FFFFFF] transition-[color,box-shadow,border-color] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
