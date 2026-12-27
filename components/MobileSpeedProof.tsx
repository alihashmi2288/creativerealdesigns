"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { computeSpeedFrame, SPEED_BENCHMARK } from "@/lib/speedMetrics";
import { EASE_OUT_QUINT, SPRING_APPLE_FAST } from "@/components/MotionPrimitives";

const ANIMATION_DURATION_MS = 2000;

export default function MobileSpeedProof() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  // Start at final values for SSR & reduced-motion friendliness;
  // animates cleanly from 0 -> 1 on first scroll-into-view and on Replay click.
  const [progress, setProgress] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const runAnimation = useCallback(() => {
    stopAnimation();

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setProgress(1);
      setIsAnimating(false);
      return;
    }

    setIsAnimating(true);
    setProgress(0);
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextProgress = Math.min(1, elapsed / ANIMATION_DURATION_MS);
      setProgress(nextProgress);

      if (nextProgress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setIsAnimating(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [stopAnimation]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      stopAnimation();
    };
  }, [runAnimation, stopAnimation]);

  const frame = computeSpeedFrame(progress);
  const dropoffPercent = Math.round(
    (SPEED_BENCHMARK.dropoffThresholdSeconds / SPEED_BENCHMARK.slowLoadSeconds) *
      100
  ); // 71%

  // The headline figures never count up: mid-count they would show our own
  // sites as slow. Only the bars below animate.
  const finalFrame = computeSpeedFrame(1);
  const humanLoadLabel = `${SPEED_BENCHMARK.fastLoadSeconds} sec`;
  const humanScoreLabel = `${finalFrame.phoneScore}`;
  const humanSpeedLabel = `${Math.round(finalFrame.speedMultiplier)} times`;

  const fastScale = Math.max(0.015, frame.fastBarPercent / 100);
  const slowScale = Math.max(0.015, frame.slowBarPercent / 100);

  return (
    <div
      ref={sectionRef}
      data-testid="mobile-speed-proof"
      data-animating={isAnimating ? "true" : "false"}
      className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-10 lg:p-12"
    >
      {/* Top Row: Editorial Statement + Clean Hairline Figures (Zero Nested Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-8 sm:pb-10 border-b border-[#d9d9dd]">
        <div className="lg:col-span-7">
          <h3 className="section-heading text-2xl sm:text-4xl text-[#212121] mb-3.5 max-w-[26ch]">
            Slow websites lose half your mobile visitors before they read a word.
          </h3>
          <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed max-w-[56ch]">
            Most customers check your business on their phone first. When a page
            takes more than three seconds to open, they tap back and call a
            competitor.
          </p>
        </div>

        {/* 3 Clean Editorial Figures separated by hairlines — zero math symbols */}
        <div className="lg:col-span-5 grid grid-cols-[auto_auto_auto] justify-between gap-3 sm:gap-6 lg:gap-3 xl:gap-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#d9d9dd]">
          <div className="min-w-0">
            <div
              data-testid="load-time-value"
              className="font-display text-[22px] sm:text-[28px] lg:text-[22px] xl:text-[28px] font-normal tracking-[-0.02em] text-[#003c33] tabular-nums leading-tight whitespace-nowrap"
            >
              {humanLoadLabel}
            </div>
            <div className="text-xs sm:text-[13px] text-[#616161] font-sans mt-1 leading-snug">
              Opens on phones
            </div>
          </div>

          <div className="min-w-0 border-l border-[#d9d9dd] pl-3 sm:pl-5 lg:pl-3 xl:pl-5">
            <div
              data-testid="speed-score-value"
              className="font-display text-[22px] sm:text-[28px] lg:text-[22px] xl:text-[28px] font-normal tracking-[-0.02em] text-[#212121] tabular-nums leading-tight whitespace-nowrap"
            >
              {humanScoreLabel}
            </div>
            <div className="text-xs sm:text-[13px] text-[#616161] font-sans mt-1 leading-snug">
              Out of 100 on Google
            </div>
          </div>

          <div className="min-w-0 border-l border-[#d9d9dd] pl-3 sm:pl-5 lg:pl-3 xl:pl-5">
            <div
              data-testid="speed-multiplier-value"
              className="font-display text-[22px] sm:text-[28px] lg:text-[22px] xl:text-[28px] font-normal tracking-[-0.02em] text-[#212121] tabular-nums leading-tight whitespace-nowrap"
            >
              {humanSpeedLabel}
            </div>
            <div className="text-xs sm:text-[13px] text-[#616161] font-sans mt-1 leading-snug">
              Faster than templates
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Live Side-by-Side Mobile Load Comparison */}
      <div className="pt-8 sm:pt-9">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <div className="text-sm sm:text-[15px] font-medium text-[#212121] font-sans">
              How fast your page opens on a phone
            </div>
            <div className="text-xs sm:text-[13px] text-[#616161] font-sans mt-0.5 tabular-nums">
              {isAnimating
                ? `Testing live: ${frame.raceSeconds.toFixed(1)} seconds elapsed`
                : "Simulated on an everyday mobile connection"}
            </div>
          </div>

          <button
            type="button"
            onClick={runAnimation}
            className="btn-pill-outline bg-white text-xs sm:text-[13px] px-4 py-2 min-h-[40px] gap-2"
          >
            <RotateCcw
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                isAnimating ? "-rotate-180" : "rotate-0"
              }`}
              aria-hidden="true"
            />
            <span>Replay speed test</span>
          </button>
        </div>

        {/* Comparison Tracks */}
        <div className="space-y-6">
          {/* Track 1: Creative Realm Website */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-[15px] font-medium text-[#212121] font-sans">
                  Creative Realm website
                </span>
                <span className="text-xs text-[#616161] font-sans hidden sm:inline">
                  Opens almost immediately so visitors see your services right away
                </span>
              </div>

              <div className="min-h-[26px] flex items-center">
                <AnimatePresence mode="wait" initial={false}>
                  {frame.fastBuildReady ? (
                    <motion.span
                      key="ready"
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={SPRING_APPLE_FAST}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#003c33] bg-white border border-[#003c33] px-2.5 py-0.5 rounded-full"
                    >
                      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      <span>Ready in under a second</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="loading-fast"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.14, ease: EASE_OUT_QUINT }}
                      className="text-xs text-[#616161] font-sans tabular-nums"
                    >
                      {frame.raceSeconds.toFixed(1)} seconds
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div
              className="relative w-full h-3.5 rounded-full bg-white border border-[#d9d9dd] overflow-hidden"
              role="img"
              aria-label={`Creative Realm website loads in 0.8 seconds (${frame.fastBarPercent}% of a 4.2 second scale)`}
            >
              {/* 3-second drop-off reference line */}
              <div
                aria-hidden="true"
                style={{ left: `${dropoffPercent}%` }}
                className="absolute top-0 bottom-0 w-[2px] bg-[#ffad9b] z-10"
              />
              {/* GPU-accelerated scaleX bar */}
              <div
                style={{
                  transform: `scaleX(${fastScale})`,
                  transformOrigin: "left center",
                }}
                className="h-full w-full bg-[#003c33] rounded-full will-change-transform"
              />
            </div>

            <p className="text-xs text-[#616161] font-sans mt-1.5 sm:hidden">
              Opens almost immediately so visitors see your services right away.
            </p>
          </div>

          {/* Track 2: Typical Slow Website */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-[15px] font-medium text-[#616161] font-sans">
                  Typical slow website
                </span>
                <span className="text-xs text-[#616161] font-sans hidden sm:inline">
                  Shoppers wait on a blank screen and tap back to Google
                </span>
              </div>

              <div className="min-h-[26px] flex items-center gap-2.5">
                <AnimatePresence initial={false}>
                  {frame.slowBuildDroppedOff && (
                    <motion.span
                      key="dropped"
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={SPRING_APPLE_FAST}
                      className="inline-flex items-center text-xs font-medium text-[#9a2e19] bg-white border border-[#ffad9b] px-2.5 py-0.5 rounded-full"
                    >
                      Over half of visitors leave
                    </motion.span>
                  )}
                </AnimatePresence>
                <span className="text-xs text-[#616161] font-sans tabular-nums">
                  {frame.raceSeconds.toFixed(1)} seconds
                </span>
              </div>
            </div>

            <div
              className="relative w-full h-3.5 rounded-full bg-white border border-[#d9d9dd] overflow-hidden"
              role="img"
              aria-label={`Typical slow website takes 4.2 seconds (${frame.slowBarPercent}% of a 4.2 second scale)`}
            >
              {/* GPU-accelerated scaleX bar */}
              <div
                style={{
                  transform: `scaleX(${slowScale})`,
                  transformOrigin: "left center",
                }}
                className="h-full w-full bg-[#93939f] rounded-full will-change-transform"
              />
              {/* 3-second drop-off reference line */}
              <div
                aria-hidden="true"
                style={{ left: `${dropoffPercent}%` }}
                className="absolute top-0 bottom-0 w-[2px] bg-[#ff7759] z-10"
              />
            </div>

            <p className="text-xs text-[#616161] font-sans mt-1.5 sm:hidden">
              Shoppers wait on a blank screen and tap back to Google.
            </p>
          </div>
        </div>

        {/* Clean Plain-English Key */}
        <div className="mt-6 pt-5 border-t border-[#d9d9dd] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#616161] font-sans">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-2 text-[#212121]">
              <span
                className="size-2.5 rounded-full bg-[#003c33] shrink-0"
                aria-hidden="true"
              />
              <span>Creative Realm: under 1 second</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[#212121]">
              <span
                className="w-0.5 h-3.5 bg-[#ff7759] shrink-0"
                aria-hidden="true"
              />
              <span>3 second mark: most phone visitors leave</span>
            </span>
          </div>
          <span>Google ready from day one</span>
        </div>
      </div>
    </div>
  );
}
