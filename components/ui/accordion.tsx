"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Plus } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "rounded-[8px] mb-3.5 p-5 sm:p-6 bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors duration-200 ease-[var(--ease-out)]",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-center justify-between gap-4 text-left font-medium font-sans tracking-tight text-[#212121] text-base transition-colors duration-150 ease-[var(--ease-out)] outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[8px] cursor-pointer [&[data-state=open]>div]:bg-[#17171c] [&[data-state=open]>div]:border-[#17171c] [&[data-state=open]>div]:text-white [&[data-state=open]>div>svg]:rotate-45",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <div className="size-7 rounded-full bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#212121] shrink-0 transition-colors duration-200">
          <Plus className="pointer-events-none size-3.5 transition-transform duration-200 ease-[var(--ease-out)]" />
        </div>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("pt-3.5 pb-1 text-[#616161] font-sans leading-relaxed", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
