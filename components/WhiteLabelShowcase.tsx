"use client";

import { useId, useState } from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Globe,
  GraduationCap,
  ShoppingBag,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import InteractiveButton from "@/components/InteractiveButton";
import {
  EASE_OUT_QUINT,
  SPRING_APPLE_FAST,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import {
  playFilterSwitch,
  playRowHoverTick,
  playSoftDetent,
  playSuccessChime,
} from "@/lib/book-sounds";

export interface WhiteLabelReason {
  num: string;
  title: string;
  description: string;
}

export interface WhiteLabelServiceCategory {
  id: string;
  shortLabel: string;
  title: string;
  icon: "wordpress" | "shopify" | "cms-lms" | "custom";
  items: string[];
}

export interface WhiteLabelStep {
  num: string;
  shortTitle: string;
  mobileTitle?: string;
  title: string;
  description: string;
}

/**
 * 01–06 Architectural Editorial Index for "Why Partner With Creative Realm Designs?"
 * Unframed hairline rows with a critically-damped shared-layout mineral-stone wash on hover.
 */
export function WhiteLabelReasonsList({
  reasons,
}: {
  reasons: WhiteLabelReason[];
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const hoverId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  return (
    <div
      onMouseLeave={() => setActiveIdx(null)}
      className="border-t border-[#d9d9dd]"
    >
      {reasons.map((reason, idx) => {
        const isHovered = activeIdx === idx;

        return (
          <div
            key={reason.num}
            onMouseEnter={() => {
              if (activeIdx !== idx) {
                setActiveIdx(idx);
                playRowHoverTick(idx);
              }
            }}
            className="relative border-b border-[#d9d9dd] py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-[12px]"
          >
            {isHovered && !shouldReduceMotion && (
              <motion.span
                layoutId={`wl-reason-${hoverId}`}
                transition={SPRING_SNAPPY}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#eeece7]/70 z-0"
              />
            )}

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline">
              <div className="sm:col-span-5 flex items-baseline gap-3.5">
                <span className="font-mono text-xs text-[#ff7759] tabular-nums shrink-0">
                  {reason.num}.
                </span>
                <h3 className="font-display text-lg sm:text-[21px] font-normal leading-[1.25] tracking-[-0.015em] text-[#17171c]">
                  {reason.title}
                </h3>
              </div>

              <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed pl-7 sm:pl-0">
                {reason.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ServiceIcon({ type }: { type: WhiteLabelServiceCategory["icon"] }) {
  switch (type) {
    case "wordpress":
      return <Globe size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "shopify":
      return <ShoppingBag size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "cms-lms":
      return <GraduationCap size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "custom":
      return <Code2 size={18} strokeWidth={1.8} aria-hidden="true" />;
  }
}

/**
 * Interactive Filterable Development Services Matrix
 * Displays all 4 agency service disciplines at once by default, with quick filter pills
 * so agency leads can inspect every capability or isolate one platform cleanly.
 */
export function WhiteLabelServicesMatrix({
  categories,
}: {
  categories: WhiteLabelServiceCategory[];
}) {
  const [selected, setSelected] = useState<string>("all");
  const tabGroupId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const filterTabs = [
    { id: "all", label: "All Capabilities", shortLabel: "All" },
    ...categories.map((c) => ({
      id: c.id,
      label: c.title,
      shortLabel: c.shortLabel,
    })),
  ];

  const visibleCategories =
    selected === "all"
      ? categories
      : categories.filter((c) => c.id === selected);

  return (
    <div>
      {/* Mobile-safe segmented filter bar */}
      <div className="mb-8 flex justify-start sm:justify-center">
        <div
          role="tablist"
          aria-label="Filter white-label development services"
          className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center gap-1.5 sm:gap-1 p-1.5 rounded-[18px] sm:rounded-full bg-white border border-[#d9d9dd]"
        >
          {filterTabs.map((tab, idx) => {
            const isActive = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (selected !== tab.id) {
                    setSelected(tab.id);
                    playFilterSwitch(idx);
                  }
                }}
                className={`relative px-3 sm:px-4 py-2 min-h-[40px] rounded-[12px] sm:rounded-full text-xs sm:text-[13px] font-sans font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isActive
                    ? "text-white"
                    : "text-[#4a4a52] hover:text-[#17171c]"
                } ${idx === 0 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`wl-service-tab-${tabGroupId}`}
                    transition={shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#17171c] z-0"
                  />
                )}
                <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                <span className="relative z-10 hidden sm:inline">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Discipline Cards */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selected}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
          className={`grid grid-cols-1 gap-5 sm:gap-6 ${
            visibleCategories.length === 1
              ? "max-w-3xl mx-auto"
              : "md:grid-cols-2"
          }`}
        >
          {visibleCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="rounded-[16px] bg-white border border-[#d9d9dd] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#17171c]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[#eeece7]">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="size-10 rounded-[10px] bg-[#003c33] text-white flex items-center justify-center shrink-0">
                      <ServiceIcon type={cat.icon} />
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#17171c] leading-tight">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#75758a] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#212121] font-sans">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="text-[#003c33] shrink-0 mt-0.5"
                      />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Bottom custom requirement strip */}
      <div className="mt-8 pt-6 border-t border-[#d9d9dd] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm sm:text-base text-[#212121] font-sans">
          Don&apos;t see the service you need? Get in touch and tell us about
          your project.
        </p>
        <InteractiveButton
          href="/contact"
          effect="editorial"
          variant="primary"
          size="md"
        >
          Tell us about your project
        </InteractiveButton>
      </div>
    </div>
  );
}

/**
 * Interactive 5-Step Partnership Workflow Band in Deep Forest Green (#003c33)
 * Mirrors the agency's signature delivery timeline with 5 connected workflow stages.
 */
export function WhiteLabelProcessSteps({
  steps,
}: {
  steps: WhiteLabelStep[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const progressScale = (activeIndex + 1) / steps.length;

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    playFilterSwitch(idx);
  };

  return (
    <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] p-6 sm:p-10 lg:p-14 text-white">
      <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
        <h2
          id="partnership-process-heading"
          className="section-display text-3xl sm:text-5xl text-white mb-4"
        >
          How Our Partnership Works
        </h2>
        <p className="text-[#d9ebe6] text-sm sm:text-base font-sans leading-relaxed">
          A straightforward process designed to fit into your agency&apos;s
          existing workflow.
        </p>
      </div>

      {/* Connected 5-Step Pill Rail */}
      <div className="relative mb-8">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[2px] bg-[#195d52] rounded-full overflow-hidden pointer-events-none"
        >
          <motion.div
            className="h-full w-full bg-[#ff7759] origin-left"
            initial={false}
            animate={{ scaleX: progressScale }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.36, ease: EASE_OUT_QUINT }
            }
          />
        </div>

        <div
          role="tablist"
          aria-label="Partnership workflow steps"
          className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3"
        >
          {steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`relative flex items-center justify-center gap-2 min-h-[42px] px-3 py-2 rounded-full text-xs sm:text-[13px] font-medium font-sans transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isActive
                    ? "text-[#17171c]"
                    : isCompleted
                      ? "bg-[#064a40] text-white border border-[#ff7759]/50 hover:border-[#ff7759]"
                      : "bg-[#064a40] text-[#cfe3dd] border border-[#195d52] hover:text-white hover:border-[#2a7a6c]"
                } ${idx === steps.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`wl-step-pill-${pillId}`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_6px_18px_rgba(0,0,0,0.22)] z-0"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-[11px] tabular-nums ${
                    isActive ? "text-[#b84229]" : "text-[#ffad9b]"
                  }`}
                >
                  {step.num}
                </span>
                <span className="relative z-10 sm:hidden">
                  {step.mobileTitle ?? step.shortTitle}
                </span>
                <span className="relative z-10 hidden sm:inline truncate">
                  {step.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5 Step Cards (All scannable at once, active step highlighted cleanly) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex;

          return (
            <motion.div
              key={step.num}
              onClick={() => handleSelect(idx)}
              onMouseEnter={() => {
                if (activeIndex !== idx) {
                  setActiveIndex(idx);
                }
              }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: isActive ? -3 : 0 }
              }
              transition={SPRING_APPLE_FAST}
              className={`rounded-[16px] p-5 sm:p-6 border flex flex-col justify-between transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0a5a4e] border-[#ffad9b]/70"
                  : "bg-[#064a40] border-[#195d52] hover:border-[#2a7a6c]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full font-mono text-[11px] tabular-nums ${
                      isActive
                        ? "bg-[#ff7759] text-[#17171c] font-medium"
                        : "bg-[#003c33] text-[#ffad9b] border border-[#195d52]"
                    }`}
                  >
                    {step.num}
                  </span>
                  {idx < activeIndex && (
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      aria-hidden="true"
                      className="text-[#ffad9b]"
                    />
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-[19px] font-normal leading-[1.25] tracking-[-0.01em] text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#d4e6e1] font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Inline email link with one-click copy confirmation for the closing agency CTA.
 */
export function WhiteLabelEmailCopy({
  email = "hello@creativerealmdesigns.com",
}: {
  email?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      playSuccessChime();
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      playSoftDetent(0.9);
    }
  };

  return (
    <div className="mt-7 pt-6 border-t border-[#195d52] flex flex-col sm:flex-row items-center justify-center gap-2.5 text-sm text-[#d4e6e1] font-sans">
      <span>Or email us directly at</span>
      <div className="inline-flex flex-wrap items-center justify-center gap-2">
        <a
          href={`mailto:${email}`}
          onClick={() => playSoftDetent(1.04)}
          className="font-medium text-white underline underline-offset-4 decoration-[#ffad9b]/70 hover:text-[#ffad9b] transition-colors break-all"
        >
          {email}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy studio email address"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/70 text-xs font-mono text-[#e5f2ee] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
        >
          {copied ? (
            <>
              <Check size={12} aria-hidden="true" className="text-[#ffad9b]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
