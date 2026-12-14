"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { computeSpeedFrame, SPEED_BENCHMARK } from "@/lib/speedMetrics";

const ANIMATION_DURATION_MS = 1800;

export default function MobileSpeedProof() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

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
  const dropoffMarkerX = Math.round(
    (SPEED_BENCHMARK.dropoffThresholdSeconds / SPEED_BENCHMARK.slowLoadSeconds) *
      420
  );
  const fastBarWidth = Math.round((frame.fastBarPercent / 100) * 420);
  const slowBarWidth = Math.round((frame.slowBarPercent / 100) * 420);

  return (
    <div
      ref={sectionRef}
      data-testid="mobile-speed-proof"
      data-animating={isAnimating ? "true" : "false"}
      className="p-6 sm:p-10 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
    >
      {/* Left Column: Plain-English Explanation & Replay Control */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-5">
        <div>
          <span className="mono-label text-[#ff7759] mb-2 block">
            Why Speed Matters on Mobile
          </span>
          <h3 className="card-heading text-2xl sm:text-[32px] text-[#212121] mb-3">
            Slow Websites Lose Half Your Mobile Visitors Before They Read a Word.
          </h3>
          <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed mb-5">
            Over 60% of customers check your business on their phone first. If a
            page takes longer than 3 seconds to open, most people leave and call
            a competitor.
          </p>

          <ul className="space-y-2 text-sm font-sans text-[#212121]">
            <li className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="text-[#003c33] flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Opens in under 1 second on everyday phone connections</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="text-[#003c33] flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Google Ready from Day 1 to help you rank higher</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2
                size={16}
                className="text-[#003c33] flex-shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Visitors stay longer, trust your brand, and reach out</span>
            </li>
          </ul>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={runAnimation}
            className="btn-pill-outline bg-white text-xs px-4 py-2 min-h-[40px]"
          >
            <RotateCcw
              className={`w-3.5 h-3.5 ${isAnimating ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Replay Speed Test</span>
          </button>
        </div>
      </div>

      {/* Right Column: Live Animated Numbers + Easy Side-by-Side Load Race */}
      <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-4 min-w-0">
        {/* 3 Animated Score Cards */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
            <div
              data-testid="speed-score-value"
              className="text-2xl sm:text-4xl font-normal font-display text-[#003c33] mb-1 tabular-nums"
            >
              {frame.phoneScoreLabel}
            </div>
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#212121] font-mono leading-tight">
              Phone Speed Score
            </div>
            <div className="text-[11px] text-[#616161] font-sans mt-0.5 hidden sm:block">
              Out of 100
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
            <div
              data-testid="load-time-value"
              className="text-2xl sm:text-4xl font-normal font-display text-[#212121] mb-1 tabular-nums"
            >
              {frame.loadTimeLabel}
            </div>
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#212121] font-mono leading-tight">
              Mobile Load Time
            </div>
            <div className="text-[11px] text-[#616161] font-sans mt-0.5 hidden sm:block">
              Instant open
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
            <div
              data-testid="speed-multiplier-value"
              className="text-2xl sm:text-4xl font-normal font-display text-[#212121] mb-1 tabular-nums"
            >
              {frame.speedMultiplierLabel}
            </div>
            <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#212121] font-mono leading-tight">
              Faster Load
            </div>
            <div className="text-[11px] text-[#616161] font-sans mt-0.5 hidden sm:block">
              Vs. slow templates
            </div>
          </div>
        </div>

        {/* Visual Side-by-Side Load Comparison */}
        <div className="p-4 sm:p-5 rounded-[8px] bg-white border border-[#d9d9dd] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#d9d9dd]">
            <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#212121]">
              How Fast Your Page Opens (Shorter = Better)
            </span>
            <span className="font-mono text-xs text-[#616161] tabular-nums">
              Clock: {frame.raceSeconds.toFixed(1)}s /{" "}
              {SPEED_BENCHMARK.slowLoadSeconds.toFixed(1)}s
            </span>
          </div>

          {/* Row 1: Creative Realm Build */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-sans">
              <span className="font-medium text-[#212121]">
                Creative Realm Build
              </span>
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.02em] px-2 py-0.5 rounded-[8px] border tabular-nums ${
                  frame.fastBuildReady
                    ? "bg-[#edfce9] text-[#003c33] border-[#d9d9dd]"
                    : "bg-[#eeece7] text-[#616161] border-[#d9d9dd]"
                }`}
              >
                {frame.fastBuildReady
                  ? "Ready in <0.8s"
                  : `${frame.raceSeconds.toFixed(1)}s`}
              </span>
            </div>

            <div className="w-full h-3 rounded-full bg-[#eeece7] overflow-hidden">
              <svg
                viewBox="0 0 420 12"
                preserveAspectRatio="none"
                className="w-full h-full block"
                role="img"
                aria-label={`Creative Realm mobile load time bar: ${frame.fastBarPercent}% of 4.2 second scale, loads in under 0.8 seconds`}
              >
                <rect x="0" y="0" width="420" height="12" fill="#eeece7" />
                <line
                  x1={dropoffMarkerX}
                  y1="0"
                  x2={dropoffMarkerX}
                  y2="12"
                  stroke="#ffad9b"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
                {fastBarWidth > 0 && (
                  <rect
                    x="0"
                    y="0"
                    width={Math.max(8, fastBarWidth)}
                    height="12"
                    fill="#003c33"
                  />
                )}
              </svg>
            </div>

            <p className="text-xs text-[#616161] font-sans">
              Opens almost immediately — visitors see your services right away.
            </p>
          </div>

          {/* Row 2: Typical Slow Template */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-sans">
              <span className="text-[#616161]">Typical Slow Website</span>
              <div className="flex items-center gap-2">
                {frame.slowBuildDroppedOff && (
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.02em] px-2 py-0.5 rounded-[8px] bg-white text-[#212121] border border-[#ffad9b]">
                    53% Leave After 3s
                  </span>
                )}
                <span className="font-mono text-xs text-[#616161] tabular-nums">
                  {frame.raceSeconds.toFixed(1)}s
                </span>
              </div>
            </div>

            <div className="w-full h-3 rounded-full bg-[#eeece7] overflow-hidden">
              <svg
                viewBox="0 0 420 12"
                preserveAspectRatio="none"
                className="w-full h-full block"
                role="img"
                aria-label={`Typical slow website load time bar: ${frame.slowBarPercent}% of 4.2 second scale`}
              >
                <rect x="0" y="0" width="420" height="12" fill="#eeece7" />
                {slowBarWidth > 0 && (
                  <rect
                    x="0"
                    y="0"
                    width={Math.max(8, slowBarWidth)}
                    height="12"
                    fill="#93939f"
                  />
                )}
                <line
                  x1={dropoffMarkerX}
                  y1="0"
                  x2={dropoffMarkerX}
                  y2="12"
                  stroke="#ff7759"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <p className="text-xs text-[#616161] font-sans">
              Shoppers wait on a blank screen and tap back to Google.
            </p>
          </div>

          {/* Clear Legend & Time Scale */}
          <div className="pt-2.5 border-t border-[#d9d9dd] flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[11px] font-mono text-[#616161] tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#003c33]">
              <span
                className="size-2 rounded-full bg-[#003c33] inline-block"
                aria-hidden="true"
              />
              Ours: &lt;0.8s
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#212121]">
              <span
                className="w-0.5 h-3 bg-[#ff7759] inline-block"
                aria-hidden="true"
              />
              3.0s drop-off line
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#616161]">
              <span
                className="size-2 rounded-full bg-[#93939f] inline-block"
                aria-hidden="true"
              />
              Typical site: 4.2s
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
