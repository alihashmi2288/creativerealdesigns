import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "inline-flex w-fit max-w-full items-center justify-center gap-1.5 overflow-hidden rounded-[30px] font-normal font-mono uppercase tracking-[0.02em] text-xs whitespace-normal text-center leading-snug sm:whitespace-nowrap sm:shrink-0 transition-colors [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "bg-[#17171c] text-white border border-[#17171c]",
        secondary:
          "bg-[#eeece7] text-[#212121] border border-[#d9d9dd]",
        destructive:
          "bg-white text-[#b30000] border border-[#b30000]",
        outline:
          "border border-[#d9d9dd] text-[#212121] bg-white",
        ghost: "hover:bg-[#f2f2f2] text-[#212121]",
        link: "text-[#1863dc] underline-offset-4 hover:underline",
        violet:
          "bg-[#17171c] text-white border border-[#17171c]",
        peach:
          "bg-white text-[#ff7759] border border-[#ffad9b]",
        emerald:
          "bg-[#edfce9] text-[#003c33] border border-[#d9d9dd]",
        coral:
          "bg-[#ff7759] text-[#17171c] border border-[#ff7759]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
