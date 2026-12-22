"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LocalizedPriceText } from "@/components/RegionalPrice";
import { EASE_OUT_QUINT } from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-3.5">
      {items.map((faq, i) => {
        const isOpen = openIndex === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-trigger-${i}`;

        return (
          <div
            key={faq.q}
            className={`rounded-[8px] border bg-white transition-colors duration-150 ${
              isOpen
                ? "border-[#17171c]"
                : "border-[#d9d9dd] hover:border-[#17171c]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  playSoftDetent(isOpen ? 0.92 : 1.08);
                  setOpenIndex(isOpen ? null : i);
                }}
                className="w-full p-5 sm:p-6 cursor-pointer flex justify-between items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[8px]"
              >
                <span className="text-[#212121] font-medium font-sans text-base sm:text-lg pr-4">
                  {faq.q}
                </span>
                <span
                  className={`size-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${
                    isOpen
                      ? "bg-[#17171c] border-[#17171c] text-white"
                      : "bg-[#eeece7] border-[#d9d9dd] text-[#212121]"
                  }`}
                  aria-hidden="true"
                >
                  <Plus
                    className={`size-3.5 text-current transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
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
                      ? false
                      : { opacity: 0, height: 0 }
                  }
                  animate={{
                    opacity: 1,
                    height: "auto",
                    transition: {
                      height: { duration: 0.24, ease: EASE_OUT_QUINT },
                      opacity: { duration: 0.2, delay: 0.04, ease: EASE_OUT_QUINT },
                    },
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          height: 0,
                          transition: {
                            opacity: { duration: 0.14, ease: EASE_OUT_QUINT },
                            height: { duration: 0.2, ease: EASE_OUT_QUINT },
                          },
                        }
                  }
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#616161] text-sm font-sans leading-relaxed border-t border-[#d9d9dd] pt-4">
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
