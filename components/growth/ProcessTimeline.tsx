"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";
import type { GrowthProcessStep } from "@/lib/growth-services";

/** Four steps on one line that fills as you scroll through them. */
export default function ProcessTimeline({ steps }: { steps: GrowthProcessStep[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute bottom-2 left-[17px] top-2 w-px bg-[#195d52] lg:hidden">
        <motion.div
          className="h-full w-full origin-top bg-[#ff7759]"
          style={{ scaleY: reduce ? 1 : progress }}
        />
      </div>
      <div aria-hidden="true" className="absolute left-0 right-0 top-[17px] hidden h-px bg-[#195d52] lg:block">
        <motion.div
          className="h-full w-full origin-left bg-[#ff7759]"
          style={{ scaleX: reduce ? 1 : progress }}
        />
      </div>

      <ol className="relative grid grid-cols-1 gap-9 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, i) => (
          <li key={step.num} className="flex gap-5 lg:block">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#ff7759] bg-[#003c33] text-sm tabular-nums text-white">
              {i + 1}
            </span>
            <div className="lg:mt-6">
              <h3 className="font-display text-xl leading-snug text-white">{step.title}</h3>
              <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-[#cde3dc]">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
