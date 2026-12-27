"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

/**
 * Hydration-safe wrapper around motion's useReducedMotion().
 * Returns false on SSR and the initial client hydration pass so server and client
 * trees, styles, and React useId() indices match 100%, then immediately reflects
 * the user's OS prefers-reduced-motion setting right after mount.
 */
export function useHydratedReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? Boolean(prefersReduced) : false;
}

/**
 * Apple WWDC "Designing Fluid Interfaces" + animations.dev motion tokens
 * - EASE_OUT_QUINT: Fast immediate start, silky architectural settle
 * - SPRING_SNAPPY: Critically damped (damping ratio 1.0, bounce 0) for shared layout pills
 * - SPRING_APPLE: Critically damped default UI spring (response 0.4s, bounce 0)
 * - SPRING_APPLE_FAST: Snappy micro-interaction spring (response 0.3s, bounce 0)
 */
export const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT_QUART = [0.77, 0, 0.175, 1] as const;
export const SPRING_SNAPPY = {
  type: "spring" as const,
  duration: 0.36,
  bounce: 0,
};
export const SPRING_APPLE = {
  type: "spring" as const,
  duration: 0.4,
  bounce: 0,
};
export const SPRING_APPLE_FAST = {
  type: "spring" as const,
  duration: 0.28,
  bounce: 0,
};

/**
 * Global MotionConfig provider — respects OS-level prefers-reduced-motion everywhere.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE_OUT_QUINT }}>
      {children}
    </MotionConfig>
  );
}

/**
 * Ultra-thin 2px coral reading progress indicator at the top of the viewport.
 * Runs purely on GPU transform (scaleX) via MotionValues — zero React re-renders per frame.
 */
export function ScrollProgressBar() {
  const shouldReduceMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={shouldReduceMotion ? { scaleX: 0, opacity: 0 } : { scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#ff7759] origin-left z-[200] pointer-events-none"
    />
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Architectural viewport reveal — animates only GPU-composited transform & opacity.
 * Fires once when 16% of the element enters the viewport.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 16,
  duration = 0.45,
}: ScrollRevealProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT_QUINT,
      }}
      style={shouldReduceMotion ? { opacity: 1, transform: "none" } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Choreographed container for card grids & lists (tight 55ms stagger).
 */
export function StaggerGrid({
  children,
  className = "",
  staggerDelay = 0.055,
}: StaggerGridProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      animate={shouldReduceMotion ? "visible" : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className = "",
  y = 14,
}: StaggerItemProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.42,
            ease: EASE_OUT_QUINT,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Above-the-fold hero entrance — immediate, crisp ease-out-quint settle (no scroll wait).
 */
export function HeroEntrance({
  children,
  className = "",
  delay = 0,
  y = 12,
}: HeroEntranceProps) {
  return (
    <div
      style={
        {
          animationDelay: `${delay}s`,
          "--cr-hero-y": `${y}px`,
        } as React.CSSProperties
      }
      className={`cr-hero-rise ${className}`.trim()}
    >
      {children}
    </div>
  );
}

interface SplitHeadlineLine {
  text: string;
  className?: string;
}

interface SplitHeadlineRevealProps {
  lines: SplitHeadlineLine[];
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}

/**
 * Editorial word-by-word masked reveal (Awwwards quality bar + accessibility):
 * - Preserves an unsplit sr-only heading for screen readers.
 * - Pure CSS compositor animation with zero SSR hydration mismatch.
 * - Instant static visible render under prefers-reduced-motion: reduce.
 */
export function SplitHeadlineReveal({
  lines,
  id,
  className = "",
  as = "h1",
}: SplitHeadlineRevealProps) {
  const fullText = lines.map((l) => l.text).join(" ");
  const HeadingTag = as;

  let wordCounter = 0;

  return (
    <HeadingTag id={id} className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIdx) => {
          const words = line.text.split(" ");
          return (
            <span key={lineIdx} className={`block ${line.className || ""}`}>
              {words.map((word, wordIdx) => {
                const index = wordCounter++;
                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
                  >
                    <span
                      className="inline-block cr-word-rise"
                      style={{
                        animationDelay: `${(0.04 + index * 0.032).toFixed(3)}s`,
                      }}
                    >
                      {word}
                    </span>
                    {wordIdx < words.length - 1 ? "\u00A0" : ""}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </HeadingTag>
  );
}

interface ScrollScaleBandProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Apple-style scroll-linked depth reveal for major feature bands (Deep Green / CTA).
 * Uses MotionValues (useScroll + useTransform) — runs purely on GPU transform/opacity
 * with zero React re-renders per frame. Bypassed under prefers-reduced-motion.
 */
export function ScrollScaleBand({
  children,
  className = "",
}: ScrollScaleBandProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.62"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.975, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.88, 1]);

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale, opacity }}
      className={`relative ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Apple Direct Manipulation magnetic button wrapper:
 * - Independent X and Y critically-damped springs (WWDC §3: decompose 2D motion).
 * - Subtle ±4px pull on fine pointer hover; zero effect on touch or reduced-motion.
 */
export function MagneticWrap({
  children,
  className = "",
  strength = 4,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * strength * 2);
    rawY.set(relY * strength * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TactileCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Interruptible Apple spring hover/press card:
 * - Blends velocity smoothly if pointer enters/leaves rapidly mid-flight.
 * - Critically damped (bounce: 0) — crisp architectural lift, never floaty.
 */
export function TactileCard({ children, className = "" }: TactileCardProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
      transition={SPRING_APPLE_FAST}
      className={className}
    >
      {children}
    </motion.div>
  );
}
