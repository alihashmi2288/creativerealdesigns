"use client";

import { useId, useState } from "react";
import { Code2, Palette, Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING_APPLE_FAST, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { playPodSelectTone } from "@/lib/book-sounds";

interface TeamRole {
  id: string;
  number: string;
  role: string;
  summary: string;
  whatYouSee: string;
  icon: typeof Palette;
}

const TEAM_ROLES: TeamRole[] = [
  {
    id: "designer",
    number: "01",
    role: "Web & App Designer",
    summary:
      "Designs a clean, trustworthy layout around your brand so visitors immediately understand what you offer and reach out.",
    whatYouSee: "A clickable design preview before any coding starts.",
    icon: Palette,
  },
  {
    id: "developer",
    number: "02",
    role: "Web & App Developer",
    summary:
      "Builds your custom website, WordPress, Shopify, or Wix store, or mobile app so every page opens fast on phones.",
    whatYouSee: "A live test link every week to check on your own phone.",
    icon: Code2,
  },
  {
    id: "seo",
    number: "03",
    role: "Google SEO Specialist",
    summary:
      "Sets up your headings, local Google Maps profile, and search pages so customers find your business ahead of competitors.",
    whatYouSee: "Real Google clicks, rankings, and calls in Search Console.",
    icon: Search,
  },
];

export default function AboutStudioPod() {
  const [activeIdx, setActiveIdx] = useState(0);
  const accentId = useId();
  const shouldReduceMotion = useReducedMotion();

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    playPodSelectTone(idx);
  };

  return (
    <div
      role="list"
      aria-label="Your project team"
      className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch"
    >
      {TEAM_ROLES.map((member, idx) => {
        const isActive = idx === activeIdx;
        const Icon = member.icon;

        return (
          <motion.button
            key={member.id}
            type="button"
            role="listitem"
            onClick={() => handleSelect(idx)}
            onMouseEnter={() => setActiveIdx(idx)}
            animate={
              shouldReduceMotion ? undefined : { y: isActive ? -4 : 0 }
            }
            transition={SPRING_APPLE_FAST}
            className={`group relative text-left rounded-[16px] p-6 sm:p-8 border flex flex-col justify-between transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
              isActive
                ? "bg-[#eeece7] border-[#17171c] shadow-[0_14px_30px_rgba(23,23,28,0.08)]"
                : "bg-white border-[#d9d9dd] hover:border-[#17171c]/60"
            }`}
          >
            {/* Gliding Top Accent Bar */}
            {isActive && (
              <motion.span
                layoutId={`team-active-accent-${accentId}`}
                transition={
                  shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                }
                className="absolute top-0 left-0 right-0 h-[3px] bg-[#ff7759]"
                aria-hidden="true"
              />
            )}

            <div>
              {/* Clean Top Row: Icon + Number */}
              <div className="flex items-center justify-between gap-3 mb-6">
                <span
                  className={`size-11 rounded-[12px] border flex items-center justify-center transition-colors duration-200 ${
                    isActive
                      ? "bg-[#003c33] border-[#003c33] text-[#ff7759]"
                      : "bg-[#eeece7] border-[#d9d9dd] text-[#003c33]"
                  }`}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-[#616161] tabular-nums">
                  {member.number}
                </span>
              </div>

              {/* Plain-English Role & Purpose */}
              <h3 className="card-heading text-2xl text-[#17171c] mb-3">
                {member.role}
              </h3>

              <p className="font-sans text-sm sm:text-[15px] text-[#616161] leading-relaxed mb-7">
                {member.summary}
              </p>
            </div>

            {/* Single Concrete Client Outcome */}
            <div className="pt-4 border-t border-[#d9d9dd]">
              <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#003c33] font-medium block mb-1">
                What you get
              </span>
              <span className="font-sans text-xs sm:text-sm font-medium text-[#17171c] leading-snug block">
                {member.whatYouSee}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
