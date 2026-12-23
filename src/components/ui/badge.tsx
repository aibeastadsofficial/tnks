import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-white/40 bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-[3px_3px_8px_#C8D4E6,-3px_-3px_8px_#FFFFFF]",
        secondary:
          "border-white/70 bg-[#E6EEF8] text-[#5A6B82] shadow-[3px_3px_8px_#C8D4E6,-3px_-3px_8px_#FFFFFF]",
        destructive:
          "border-transparent bg-[#E84393] text-white shadow-[3px_3px_8px_#C8D4E6,-3px_-3px_8px_#FFFFFF] focus-visible:ring-[#E84393]/30",
        outline:
          "border-white/70 bg-[#E6EEF8] text-[#5A6B82] shadow-[inset_2px_2px_5px_#C8D4E6,inset_-2px_-2px_5px_#FFFFFF]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
