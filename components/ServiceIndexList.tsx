"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { RegionalPrice } from "@/components/RegionalPrice";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import type { RegionalPriceKey } from "@/src/config/regionalPricing";
import { playFilterSwitch, playRowHoverTick } from "@/lib/book-sounds";

export interface ServiceIndexItem {
  title: string;
  desc: string;
  priceKey: RegionalPriceKey;
  href: string;
  cta: string;
}

interface ServiceIndexListProps {
  items: ServiceIndexItem[];
}

export default function ServiceIndexList({ items }: ServiceIndexListProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.055,
          },
        },
      }}
      onMouseLeave={() => setHoveredIndex(null)}
      className="border-t border-[#d9d9dd]"
    >
      {items.map((service, index) => {
        const isActive = hoveredIndex === index;

        return (
          <motion.div
            key={service.title}
            variants={{
              hidden: shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.42,
                  ease: EASE_OUT_QUINT,
                },
              },
            }}
            className="relative border-b border-[#d9d9dd]"
          >
            <Link
              href={service.href}
              prefetch={false}
              aria-label={`${service.cta}: ${service.title}`}
              onMouseEnter={() => {
                if (hoveredIndex !== index) {
                  setHoveredIndex(index);
                  playRowHoverTick(index);
                }
              }}
              onClick={() => playFilterSwitch(index)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
              className="group relative block py-5 sm:py-8 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] transition-transform duration-100 ease-[var(--ease-out)] active:scale-[0.995]"
            >
              {/* Apple critically-damped shared-layout highlight pill (matches Navbar & Pricing tabs) */}
              {isActive && (
                <motion.span
                  layoutId="service-index-hover"
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute inset-0 rounded-[10px] bg-[#eeece7]/70 z-0"
                  aria-hidden="true"
                />
              )}

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline">
                {/* Title */}
                <div className="lg:col-span-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[22px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.015em] text-[#212121] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1">
                    {service.title}
                  </h3>

                  {/* Mobile inline price */}
                  <span className="lg:hidden font-display text-lg font-medium text-[#212121] tabular-nums whitespace-nowrap shrink-0">
                    <RegionalPrice priceKey={service.priceKey} />
                  </span>
                </div>

                {/* Plain-English Description */}
                <p className="lg:col-span-5 text-[#616161] text-sm sm:text-[15px] leading-[1.55] font-sans">
                  {service.desc}
                </p>

                {/* Desktop Price + Subtle Coral Arrow */}
                <div className="hidden lg:flex lg:col-span-3 items-center justify-end gap-3">
                  <span className="font-display text-lg lg:text-[20px] font-medium text-[#212121] tabular-nums whitespace-nowrap">
                    <RegionalPrice priceKey={service.priceKey} />
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-[#93939f] group-hover:text-[#ff7759] transition-[color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 shrink-0"
                  />
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
