"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  decimals?: number;
  className?: string;
}

export default function CountUp({
  to,
  from = 0,
  duration = 1.8,
  prefix = "",
  suffix = "",
  separator = ",",
  decimals = 0,
  className = "",
}: CountUpProps) {
  const [count, setCount] = useState(from);
  const [hasStarted, setHasStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setReducedMotion(true);
      setCount(to);
      setHasStarted(true);
      return;
    }

    const triggerStart = () => {
      setHasStarted(true);
    };

    const isElementInViewport = () => {
      const el = ref.current;
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      const viewHeight =
        window.innerHeight || document.documentElement.clientHeight;
      return rect.width > 0 && rect.height > 0 && rect.top < viewHeight * 0.98 && rect.bottom > 0;
    };

    // Trigger immediately if already visible on mount
    if (isElementInViewport()) {
      triggerStart();
      return;
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && ref.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerStart();
            observer?.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
      );
      observer.observe(ref.current);
    }

    // Passive scroll fallback in case iframe scroll/observer timing misses
    const onScroll = () => {
      if (isElementInViewport()) {
        triggerStart();
        observer?.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [to]);

  useEffect(() => {
    if (!hasStarted || reducedMotion) return;

    let startTime: number | null = null;
    let animationFrameId = 0;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Smooth ease-out cubic
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = from + (to - from) * easeOutProgress;
      setCount(currentVal);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(to);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, from, to, duration, reducedMotion]);

  const formattedNumber = count
    .toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    .replace(/,/g, separator);

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block font-display tabular-nums",
        className ? className : "font-black"
      )}
    >
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
}
