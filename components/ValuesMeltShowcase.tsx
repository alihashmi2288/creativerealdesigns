"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_QUINT, SPRING_SNAPPY } from "@/components/MotionPrimitives";

interface StudioValue {
  id: string;
  word: string;
  accentColor: string;
  summary: string;
  detail: string;
  proof: string;
}

const STUDIO_VALUES: StudioValue[] = [
  {
    id: "direct",
    word: "Direct.",
    accentColor: "#ff7759",
    summary: "Senior designers & engineers on every call.",
    detail:
      "You work straight with the people designing and building your website, store, or mobile app. No commission-driven account reps and no junior handoffs.",
    proof: "Direct founder-to-builder workflow",
  },
  {
    id: "fast",
    word: "Fast.",
    accentColor: "#003c33",
    summary: "Pages open in under a second on real phones.",
    detail:
      "Slow sites lose half of mobile visitors before they read a word. We engineer lean custom code and clean Shopify, WordPress, and Wix builds tuned for instant browsing.",
    proof: "Under 1 second mobile load",
  },
  {
    id: "yours",
    word: "Yours.",
    accentColor: "#17171c",
    summary: "Full ownership of code, design & accounts.",
    detail:
      "Zero lock-in and zero monthly builder fees on custom builds. On handover, you keep every domain, design file, codebase, and store login.",
    proof: "100% ownership from launch day",
  },
  {
    id: "visible",
    word: "Visible.",
    accentColor: "#ff7759",
    summary: "Ready to rank on Google from day one.",
    detail:
      "Clean page structure, mobile usability, and technical SEO basics are built into every project so customers find your business ahead of competitors.",
    proof: "Built around real customer searches",
  },
];

const CYCLE_DURATION_MS = 4200;

export default function ValuesMeltShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STUDIO_VALUES.length);
    }, CYCLE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const active = STUDIO_VALUES[activeIndex];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-7 sm:p-12 lg:p-16"
    >
      {/* Accessible full values list for screen readers */}
      <ul className="sr-only">
        {STUDIO_VALUES.map((v) => (
          <li key={v.id}>
            {v.word} {v.summary} {v.detail}
          </li>
        ))}
      </ul>

      {/* Interactive Value Selector Tabs (matches Navbar & Pricing shared-layout spring pill) */}
      <div
        role="tablist"
        aria-label="Creative Realm studio principles"
        className="flex flex-wrap items-center gap-2 mb-10 sm:mb-14 pb-6 border-b border-[#d9d9dd]"
      >
        {STUDIO_VALUES.map((value, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={value.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`relative px-4 py-2 min-h-[40px] rounded-full font-sans text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                isSelected
                  ? "text-white"
                  : "text-[#616161] hover:text-[#17171c]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="values-melt-tab"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-[#17171c] z-0"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">
                {value.word.replace(".", "")}
              </span>
            </button>
          );
        })}

        <span className="ml-auto hidden sm:inline font-mono text-xs text-[#616161] tabular-nums">
          0{activeIndex + 1} / 0{STUDIO_VALUES.length}
        </span>
      </div>

      {/* Main Statement: "We build work that is [Melting Giant Word]" */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-7 min-w-0">
          <p className="font-sans text-lg sm:text-2xl text-[#616161] font-normal mb-2 sm:mb-3">
            Every website, store &amp; app we ship is
          </p>

          {/* Optical Melt Word Container */}
          <div className="relative min-h-[1.08em] font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(3.6rem,11vw,7.75rem)] overflow-hidden py-1 -my-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active.id}
                style={{ color: active.accentColor }}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 16,
                        scale: 0.96,
                        filter: "blur(14px)",
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: {
                    duration: shouldReduceMotion ? 0.18 : 0.56,
                    ease: EASE_OUT_QUINT,
                  },
                }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -14,
                        scale: 1.03,
                        filter: "blur(12px)",
                        transition: {
                          duration: 0.3,
                          ease: EASE_OUT_QUINT,
                        },
                      }
                }
                className="inline-block will-change-transform"
              >
                {active.word}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Paired Value Explanation */}
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#d9d9dd] min-h-[154px] flex flex-col justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.32, ease: EASE_OUT_QUINT },
              }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.18, ease: EASE_OUT_QUINT },
              }}
            >
              <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#212121] mb-3 leading-snug">
                {active.summary}
              </h3>
              <p className="font-sans text-sm sm:text-[15px] text-[#616161] leading-relaxed mb-5">
                {active.detail}
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#212121] bg-white border border-[#d9d9dd] px-3 py-1.5 rounded-full">
                <span
                  className="size-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: active.accentColor }}
                  aria-hidden="true"
                />
                <span>{active.proof}</span>
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle Progress Hairline (GPU scaleX, pauses on hover/focus) */}
      <div className="mt-10 sm:mt-14 h-[2px] w-full rounded-full bg-[#d9d9dd] overflow-hidden">
        <motion.div
          key={`${active.id}-${isPaused ? "p" : "r"}`}
          style={{
            backgroundColor: active.accentColor,
            transformOrigin: "left center",
          }}
          initial={{ scaleX: isPaused || shouldReduceMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={
            isPaused || shouldReduceMotion
              ? { duration: 0.15 }
              : { duration: CYCLE_DURATION_MS / 1000, ease: "linear" }
          }
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
