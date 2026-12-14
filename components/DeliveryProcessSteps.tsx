import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export const STANDARD_DELIVERY_STEPS: ProcessStepItem[] = [
  {
    number: "Step 01",
    title: "Plan & Clear Quote",
    description:
      "We map your pages, user flows, and goals on a short call, then send a tailored quote and clear timeline with zero surprises.",
    highlight: "Written quote within 24 hours",
  },
  {
    number: "Step 02",
    title: "Design & Build",
    description:
      "You review clickable Figma designs first. Once approved, we engineer your website, CMS store, or mobile app with weekly live previews.",
    highlight: "Senior craft from day one",
  },
  {
    number: "Step 03",
    title: "Go Live & Handover",
    description:
      "We handle full launch, speed & SEO checks, or app store submission, plus a short walkthrough video so your team has 100% ownership.",
    highlight: "100% ownership & launch support",
  },
];

interface DeliveryProcessStepsProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  headingId?: string;
  children?: React.ReactNode;
  className?: string;
}

export default function DeliveryProcessSteps({
  eyebrow = "How It Works",
  heading = "Simple 3-Step Delivery Process",
  description = "Clear milestones, starting estimates finalized into tailored quotes, and direct communication with the senior team building your project.",
  headingId = "delivery-process-heading",
  children,
  className = "",
}: DeliveryProcessStepsProps) {
  return (
    <div
      className={`bg-[#003c33] border border-[#195d52] rounded-[22px] p-6 sm:p-10 lg:p-14 text-white ${className}`}
    >
      <ScrollReveal className="max-w-2xl mb-10 sm:mb-12">
        <span className="mono-label text-xs sm:text-[14px] text-[#ffad9b] mb-3 block">
          {eyebrow}
        </span>
        <h2
          id={headingId}
          className="section-display text-3xl sm:text-5xl text-white mb-4"
        >
          {heading}
        </h2>
        <p className="text-[#d9ebe6] text-sm sm:text-base font-sans leading-relaxed">
          {description}
        </p>
      </ScrollReveal>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {STANDARD_DELIVERY_STEPS.map((step) => (
          <StaggerItem key={step.number} className="flex">
            <div className="w-full bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/50 transition-colors duration-150 rounded-[8px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="mono-label text-xs text-[#ffad9b] mb-3 block">
                  {step.number}
                </span>
                <h3 className="feature-heading text-xl text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#d9ebe6] font-sans leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#195d52] flex items-center gap-2 text-xs text-white/95 font-sans">
                <CheckCircle2
                  size={14}
                  className="text-[#edfce9] shrink-0"
                  aria-hidden="true"
                />
                <span>{step.highlight}</span>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>

      {children && <div className="mt-12 sm:mt-16">{children}</div>}
    </div>
  );
}
