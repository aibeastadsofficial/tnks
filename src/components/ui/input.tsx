import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-[#5A6B82] placeholder:text-[#8FA0B5] selection:bg-[#4A6CF7] selection:text-white border-white/65 flex h-10 w-full min-w-0 rounded-2xl border bg-[#E6EEF8] px-3.5 py-1.5 text-base text-[#5A6B82] shadow-[inset_4px_4px_8px_#C8D4E6,inset_-4px_-4px_8px_#FFFFFF] transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-[#4A6CF7]/55 focus-visible:ring-[#4A6CF7]/20 focus-visible:ring-[3px]",
        "aria-invalid:ring-[#E84393]/25 aria-invalid:border-[#E84393]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
