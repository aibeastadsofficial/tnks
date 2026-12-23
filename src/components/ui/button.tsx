import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[#4A6CF7]/40 focus-visible:ring-[3px] aria-invalid:ring-[#E84393]/25 aria-invalid:border-[#E84393]",
  {
    variants: {
      variant: {
        default:
          "border border-white/35 bg-gradient-to-br from-[#8E44AD] to-[#4A6CF7] text-white shadow-[5px_5px_12px_#C8D4E6,-4px_-4px_10px_#FFFFFF] hover:brightness-105 active:scale-[0.98]",
        destructive:
          "border border-white/35 bg-[#E84393] text-white shadow-[5px_5px_12px_#C8D4E6,-4px_-4px_10px_#FFFFFF] hover:brightness-105 focus-visible:ring-[#E84393]/30 active:scale-[0.98]",
        outline:
          "border border-white/75 bg-[#E6EEF8] text-[#5A6B82] shadow-[5px_5px_12px_#C8D4E6,-5px_-5px_12px_#FFFFFF] hover:text-[#4A6CF7] active:shadow-[inset_3px_3px_7px_#C8D4E6,inset_-3px_-3px_7px_#FFFFFF]",
        secondary:
          "border border-white/70 bg-[#E6EEF8] text-[#5A6B82] shadow-[4px_4px_10px_#C8D4E6,-4px_-4px_10px_#FFFFFF] hover:text-[#4A6CF7] active:shadow-[inset_3px_3px_6px_#C8D4E6,inset_-3px_-3px_6px_#FFFFFF]",
        ghost:
          "text-[#5A6B82] hover:bg-[#DCE6F4]/70 hover:text-[#4A6CF7]",
        link: "text-[#4A6CF7] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2 has-[>svg]:px-4",
        sm: "h-8 rounded-full gap-1.5 px-3.5 has-[>svg]:px-2.5",
        lg: "h-11 rounded-full px-7 has-[>svg]:px-5",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
