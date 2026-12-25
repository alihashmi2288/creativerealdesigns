"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import { playStudioValueTone } from "@/lib/book-sounds";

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
    summary: "You talk straight to the people building your site.",
    detail:
      "You speak directly with your designer and developer from your first call to launch day. Questions get answered fast and nothing gets lost in translation.",
    proof: "Direct calls with your builder",
  },
  {
    id: "fast",
    word: "Fast.",
    accentColor: "#003c33",
    summary: "Your pages open in under a second on real phones.",
    detail:
      "Slow websites make visitors leave before they even read your offer. We build clean custom sites and tuned Shopify, WordPress, and Wix stores that load right away.",
    proof: "Tested on real phones",
  },
  {
    id: "yours",
    word: "Yours.",
    accentColor: "#17171c",
    summary: "You keep full ownership of everything we build.",
    detail:
      "Once your project goes live, you receive full control of your domain, design files, code, and admin logins. Your website belongs to your business.",
    proof: "100% yours at launch",
  },
  {
    id: "visible",
    word: "Visible.",
    accentColor: "#ff7759",
    summary: "Set up so customers find you on Google.",
    detail:
      "We write clear headings, set up clean mobile pages, and connect Google tools from day one so buyers searching for your services can find you easily.",
    proof: "Built for real customer searches",
  },
];

const CYCLE_DURATION_MS = 4500;

export default function ValuesMeltShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useHydratedReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STUDIO_VALUES.length);
    }, CYCLE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    playStudioValueTone(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleSelect((activeIndex + 1) % STUDIO_VALUES.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleSelect(
        (activeIndex - 1 + STUDIO_VALUES.length) % STUDIO_VALUES.length
      );
    }
  };

  const active = STUDIO_VALUES[activeIndex];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="rounded-[20px] bg-[#eeece7] border border-[#d9d9dd] p-7 sm:p-12 lg:p-14"
    >
      {/* Accessible full values list for screen readers */}
      <ul className="sr-only">
        {STUDIO_VALUES.map((v) => (
          <li key={v.id}>
            {v.word} {v.summary} {v.detail}
          </li>
        ))}
      </ul>

      {/* Interactive Value Selector Tabs */}
      <div
        role="tablist"
        aria-label="Creative Realm studio principles"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap items-center gap-2 mb-10 sm:mb-12 pb-6 border-b border-[#d9d9dd]"
      >
        {STUDIO_VALUES.map((value, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={value.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelect(idx)}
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

      {/* Main Statement: "Every website, store, and app we build is [Melting Giant Word]" */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-7 min-w-0">
          <p className="font-sans text-lg sm:text-2xl text-[#616161] font-normal mb-2 sm:mb-3">
            Every website, store, and app we build is
          </p>

          {/* Optical Melt Word Container */}
          <div className="relative min-h-[1.08em] font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(3.6rem,11vw,7.5rem)] overflow-hidden py-1 -my-1">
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
                    duration: shouldReduceMotion ? 0.18 : 0.52,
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
                          duration: 0.28,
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
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#d9d9dd] min-h-[144px] flex flex-col justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.3, ease: EASE_OUT_QUINT },
              }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.18, ease: EASE_OUT_QUINT },
              }}
            >
              <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#17171c] mb-2.5 leading-snug">
                {active.summary}
              </h3>
              <p className="font-sans text-sm sm:text-[15px] text-[#616161] leading-relaxed mb-5">
                {active.detail}
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#17171c] bg-white border border-[#d9d9dd] px-3 py-1.5 rounded-full">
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

      {/* Subtle Progress Hairline */}
      <div className="mt-10 sm:mt-12 h-[2px] w-full rounded-full bg-[#d9d9dd] overflow-hidden">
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
