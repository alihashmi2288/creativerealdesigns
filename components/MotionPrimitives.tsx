"use client";

import React from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";

/**
 * Emil Kowalski / animations.dev easing curves
 * - EASE_OUT_QUINT: Fast immediate start, silky architectural settle (entrances & UI)
 * - EASE_IN_OUT_QUART: Natural acceleration & deceleration (on-screen movement)
 * - SPRING_SNAPPY: Critically damped spring with zero cartoon bounce (shared layout pills)
 */
export const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT_QUART = [0.77, 0, 0.175, 1] as const;
export const SPRING_SNAPPY = {
  type: "spring" as const,
  duration: 0.36,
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
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_QUINT,
      }}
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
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
  const shouldReduceMotion = useReducedMotion();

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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay,
        ease: EASE_OUT_QUINT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
