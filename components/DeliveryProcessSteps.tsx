"use client";

import React, { useCallback, useId, useRef, useState } from "react";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  ScrollReveal,
  SPRING_APPLE_FAST,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";
import ProcessLine from "@/components/ProcessLine";
import { playDeliveryStep } from "@/lib/book-sounds";

export interface ProcessStepItem {
  number: string;
  label: string;
  title: string;
  description: string;
  checklist: string[];
  highlight: string;
}

export const STANDARD_DELIVERY_STEPS: ProcessStepItem[] = [
  {
    number: "Step 01",
    label: "Step 1",
    title: "Plan & clear quote",
    description:
      "We map your pages, user flows, and goals on a short call, then send a tailored quote and clear timeline with zero surprises.",
    checklist: [
      "Map your pages, user flows & goals",
      "Clear timeline with zero surprises",
      "Written quote within 24 hours",
    ],
    highlight: "Written quote within 24 hours",
  },
  {
    number: "Step 02",
    label: "Step 2",
    title: "Design & build",
    description:
      "You review clickable Figma designs first. Once approved, we engineer your website, CMS store, or mobile app with weekly live previews.",
    checklist: [
      "Clickable Figma designs approved first",
      "Weekly live progress previews",
      "Senior craft from day one",
    ],
    highlight: "Senior craft from day one",
  },
  {
    number: "Step 03",
    label: "Step 3",
    title: "Go live & handover",
    description:
      "We handle full launch, speed & SEO checks, or app store submission, plus a short walkthrough video so your team has 100% ownership.",
    checklist: [
      "Full launch, speed & SEO checks",
      "Short walkthrough video included",
      "100% ownership & launch support",
    ],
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
  heading = "Simple 3-step delivery process",
  description = "Clear milestones, guideline ranges (not fixed prices) finalized into tailored quotes, and direct communication with the senior team building your project.",
  headingId = "delivery-process-heading",
  children,
  className = "",
}: DeliveryProcessStepsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pillGroupId = useId();
  const shouldReduceMotion = useReducedMotion();

  // The line draws as the page scrolls and lights each step it reaches.
  // Pointing at or choosing a step still highlights it until the line reaches the next one.
  const rootRef = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(-1);
  const handleReach = useCallback((step: number) => {
    setReached(step);
    setActiveIndex(Math.max(0, step));
  }, []);

  const handleStepSelect = (idx: number) => {
    setActiveIndex(idx);
    playDeliveryStep(idx, "select");
  };

  // Scrolling also slides cards under a resting pointer, so only real movement counts
  const handleStepHover = (idx: number, e: React.MouseEvent) => {
    if (idx === activeIndex || (!e.movementX && !e.movementY)) return;
    setActiveIndex(idx);
    playDeliveryStep(idx, "hover");
  };

  return (
    <div
      ref={rootRef}
      className={`relative bg-[#003c33] border border-[#195d52] rounded-[22px] p-6 sm:p-10 lg:p-14 text-white ${className}`}
    >
      <ProcessLine root={rootRef} reached={reached} onReach={handleReach} />

      <ScrollReveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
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

      {/* Connected timeline: labels the steps when the cards sit side by side */}
      <div className="relative mb-8 hidden lg:block">
        <div
          role="tablist"
          aria-label="Delivery process steps"
          className="relative z-10 grid grid-cols-3 gap-3 sm:gap-6"
        >
          {STANDARD_DELIVERY_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = !isActive && idx <= reached;
            return (
              <div key={step.number} className="flex justify-start">
                <button
                  type="button"
                  role="tab"
                  data-line-pill=""
                  aria-selected={isActive}
                  onClick={() => handleStepSelect(idx)}
                  onMouseMove={(e) => handleStepHover(idx, e)}
                  className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 min-h-[40px] rounded-full font-sans text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                    isActive
                      ? "border-white text-[#003c33]"
                      : isCompleted
                      ? "bg-[#064a40] border-[#ff7759]/60 text-white hover:border-[#ff7759]"
                      : "bg-[#064a40] border-[#195d52] text-[#d9ebe6] hover:border-white/50 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`delivery-pill-${pillGroupId}`}
                      transition={
                        shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                      }
                      className="absolute inset-0 rounded-full bg-white z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`relative z-10 size-2 rounded-full shrink-0 transition-colors ${
                      isActive || isCompleted
                        ? "bg-[#ff7759]"
                        : "bg-[#195d52]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    {step.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Checklist Cards: the line runs down the left of them until they sit side by side */}
      <div className="pl-[30px] lg:pl-0 grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
        {STANDARD_DELIVERY_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.article
              key={step.number}
              data-line-card=""
              onMouseMove={(e) => handleStepHover(idx, e)}
              onClick={() => handleStepSelect(idx)}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: isActive ? -3 : 0 }
              }
              transition={SPRING_APPLE_FAST}
              className={`rounded-[12px] p-5 sm:p-7 flex flex-col justify-between border transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#075247] border-[#ff7759]/80"
                  : "bg-[#064a40] border-[#195d52] hover:border-[#ffad9b]/45"
              }`}
            >
              <div>
                <div className="mb-3 sm:mb-4 lg:hidden">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.04em] px-2.5 py-1 rounded-full border ${
                      isActive
                        ? "bg-white text-[#003c33] border-white font-medium"
                        : "bg-[#003c33] text-[#ffad9b] border-[#195d52]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                <h3 className="feature-heading text-xl sm:text-[22px] text-white mb-2.5">
                  {step.title}
                </h3>

                {/* Phones get the checklist only; it says the same thing in less space */}
                <p className="hidden sm:block text-sm text-[#d9ebe6] font-sans leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Clean Checklist */}
              <ul className="pt-3 sm:pt-5 sm:border-t border-[#195d52] space-y-2.5">
                {step.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] font-sans text-white/95 leading-snug"
                  >
                    <span
                      className={`mt-0.5 size-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#ff7759] text-[#17171c]"
                          : "bg-[#003c33] border border-[#195d52] text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>

      {children && (
        <div data-line-end="" className="relative z-10 mt-12 sm:mt-16">
          {children}
        </div>
      )}
    </div>
  );
}
