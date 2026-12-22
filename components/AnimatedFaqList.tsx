"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LocalizedPriceText } from "@/components/RegionalPrice";
import { EASE_OUT_QUINT } from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

export interface FaqEntry {
  q: string;
  a: string;
}

interface AnimatedFaqListProps {
  items: FaqEntry[];
  defaultOpenIndex?: number | null;
}

export default function AnimatedFaqList({
  items,
  defaultOpenIndex = 0,
}: AnimatedFaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const groupId = useId();
  const shouldReduceMotion = useReducedMotion();

  const handleToggle = (idx: number) => {
    const opening = openIndex !== idx;
    playSoftDetent(opening ? 1.08 : 0.92);
    setOpenIndex(opening ? idx : null);
  };

  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${groupId}-panel-${idx}`;
        const buttonId = `${groupId}-btn-${idx}`;

        return (
          <div
            key={faq.q}
            className={`rounded-[12px] border transition-colors duration-200 ${
              isOpen
                ? "border-[#17171c] bg-white shadow-[0_10px_24px_rgba(23,23,28,0.06)]"
                : "border-[#d9d9dd] hover:border-[#17171c]/60 bg-white"
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                <span className="text-[#17171c] font-medium font-sans text-base sm:text-lg leading-snug">
                  {faq.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`size-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#17171c] border-[#17171c] text-white"
                      : "bg-[#eeece7] border-[#d9d9dd] text-[#17171c]"
                  }`}
                >
                  <Plus
                    size={14}
                    strokeWidth={2.2}
                    className={`transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.08 : 0.26,
                    ease: EASE_OUT_QUINT,
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#eeece7] text-[#616161] text-sm sm:text-[15px] font-sans leading-relaxed">
                    <LocalizedPriceText text={faq.a} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
