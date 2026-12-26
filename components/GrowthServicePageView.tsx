"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Maximize2,
  Play,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import {
  EASE_OUT_QUINT,
  HeroEntrance,
  MagneticWrap,
  SPRING_APPLE_FAST,
  SPRING_SNAPPY,
  ScrollReveal,
  ScrollScaleBand,
  SplitHeadlineReveal,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import type {
  GrowthSampleItem,
  GrowthServiceConfig,
} from "@/lib/growth-services";
import {
  playFilterSwitch,
  playNavTap,
  playRowHoverTick,
  playSoftDetent,
} from "@/lib/book-sounds";

/**
 * Click-to-play Video Facade — zero multi-MB MP4 download on page load.
 * Renders a lightweight WebP poster frame first; mounts <video> only on click.
 */
function LazyVideoSampleCard({ item }: { item: GrowthSampleItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="rounded-[16px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col">
      <div className="relative aspect-video w-full bg-[#17171c] overflow-hidden">
        {playing ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="w-full h-full object-contain bg-[#17171c]"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              playSoftDetent(1.08);
              setPlaying(true);
            }}
            aria-label={`Play ${item.title}`}
            className="group relative w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
          >
            {item.poster && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.poster}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
              />
            )}
            <span className="absolute inset-0 bg-[#17171c]/28 group-hover:bg-[#17171c]/18 transition-colors" />
            <span className="relative z-10 size-14 rounded-full bg-white text-[#17171c] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105">
              <Play
                size={20}
                fill="currentColor"
                aria-hidden="true"
                className="ml-0.5"
              />
            </span>
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#003c33]">
            {item.platform}
          </span>
          <h3 className="font-display text-lg text-[#17171c] mt-1">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#616161] font-sans leading-relaxed mt-1.5">
            {item.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function GrowthServicePageView({
  service,
}: {
  service: GrowthServiceConfig;
}) {
  const [hoveredDeliverable, setHoveredDeliverable] = useState<number | null>(
    null
  );
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const hoverPillId = useId();
  const stepPillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const stepProgress =
    service.processSteps.length > 0
      ? (activeStep + 1) / service.processSteps.length
      : 1;

  return (
    <div className="bg-white">
      {/* ================================================================= */}
      {/* 1. EDITORIAL SPLIT HERO ("WHAT IT IS")                            */}
      {/* ================================================================= */}
      <section
        className="pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-10 md:px-20 border-b border-[#eeece7]"
        aria-labelledby="growth-hero-heading"
      >
        <div className="max-w-7xl mx-auto">
          {/* Clean Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs font-sans text-[#616161]"
          >
            <Link
              href="/services"
              prefetch={false}
              onClick={() => playNavTap()}
              className="hover:text-[#17171c] transition-colors"
            >
              Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" className="text-[#93939f]" />
            <Link
              href="/#growth-services"
              prefetch={false}
              onClick={() => playNavTap()}
              className="hover:text-[#17171c] transition-colors"
            >
              Growth Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" className="text-[#93939f]" />
            <span className="text-[#17171c] font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Main Value Declaration */}
            <div className="lg:col-span-7">
              <HeroEntrance delay={0} y={8}>
                <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.06em] text-[#ff7759] mb-4">
                  {service.heroEyebrow}
                </p>
              </HeroEntrance>

              <SplitHeadlineReveal
                as="h1"
                id="growth-hero-heading"
                className="product-display text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] leading-[1.06] text-[#17171c] mb-6"
                lines={[
                  { text: service.heroHeadlineLine1 },
                  { text: service.heroHeadlineLine2, className: "text-[#003c33]" },
                ]}
              />

              <HeroEntrance delay={0.14} y={10}>
                <p className="text-lg sm:text-xl text-[#17171c] font-sans leading-[1.45] mb-4 max-w-[62ch]">
                  {service.whatItIsLead}
                </p>
                <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed mb-7 max-w-[64ch]">
                  {service.whatItIsBody}
                </p>
              </HeroEntrance>

              <HeroEntrance
                delay={0.22}
                y={12}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <MagneticWrap className="w-full sm:w-auto">
                  <ProposalDialog defaultPackage={service.title}>
                    <InteractiveButton
                      effect="roll"
                      variant="primary"
                      size="lg"
                      fullWidth
                      className="sm:w-auto"
                    >
                      Start Your Project
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>

                <InteractiveButton
                  href="#sample-work"
                  effect="sweep"
                  variant="outline"
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                >
                  View Sample Results
                </InteractiveButton>
              </HeroEntrance>
            </div>

            {/* Right: Architectural Service Snapshot Card */}
            <div className="lg:col-span-5">
              <HeroEntrance delay={0.18} y={14}>
                <div className="rounded-[22px] bg-[#003c33] border border-[#195d52] p-6 sm:p-8 text-white">
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#195d52]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#ffad9b]">
                      Growth Service Snapshot
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#064a40] border border-[#195d52] font-mono text-[11px] text-[#e4f2ee]">
                      <ShieldCheck
                        size={12}
                        aria-hidden="true"
                        className="text-[#ffad9b]"
                      />
                      100% Account Ownership
                    </span>
                  </div>

                  <dl className="space-y-3">
                    {service.scopeSummaryPoints.map((row) => (
                      <div
                        key={row.label}
                        className="rounded-[12px] bg-[#064a40] border border-[#195d52] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                      >
                        <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#bdd5ce]">
                          {row.label}
                        </dt>
                        <dd className="font-sans text-sm font-medium text-white sm:text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-5 pt-4 border-t border-[#195d52] text-xs text-[#cde3dc] font-sans leading-relaxed">
                    Designed to support your Core{" "}
                    <Link
                      href="/services"
                      prefetch={false}
                      className="text-white underline underline-offset-4 decoration-[#ffad9b]/70 hover:text-[#ffad9b] transition-colors"
                    >
                      Website, Mobile App &amp; SEO
                    </Link>{" "}
                    foundation — never locked into long-term agency contracts.
                  </p>
                </div>
              </HeroEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. WHAT IS INCLUDED (ARCHITECTURAL HAIRLINE INDEX)                */}
      {/* ================================================================= */}
      {service.included.length > 0 && (
        <section
          id="what-is-included"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20 cv-auto"
          aria-labelledby="included-heading"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <ScrollReveal>
                <span className="mono-label text-[#ff7759] mb-2.5 block">
                  Deliverables
                </span>
                <h2
                  id="included-heading"
                  className="section-heading text-3xl sm:text-[2.4rem] leading-[1.14] text-[#17171c] mb-5"
                >
                  What Is Included
                </h2>
                <p className="text-sm sm:text-[15.5px] text-[#616161] font-sans leading-relaxed mb-6">
                  Every detail required to launch cleanly, track real results,
                  and refine performance week by week without wasted spend.
                </p>

                <div className="rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#616161] mb-1">
                    Pricing Guideline
                  </div>
                  <div className="font-mono text-sm font-medium text-[#17171c] mb-2">
                    {service.priceLabel}
                  </div>
                  <p className="text-xs text-[#616161] font-sans leading-relaxed">
                    Tailored to your target channels, campaign complexity, and
                    monthly ad volume. Written scope sent within 24 hours.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-8">
              <div
                onMouseLeave={() => setHoveredDeliverable(null)}
                className="border-t border-[#d9d9dd]"
              >
                {service.included.map((item, idx) => {
                  const isHovered = hoveredDeliverable === idx;
                  return (
                    <div
                      key={item.num}
                      onMouseEnter={() => {
                        if (hoveredDeliverable !== idx) {
                          setHoveredDeliverable(idx);
                          playRowHoverTick(idx);
                        }
                      }}
                      className="relative border-b border-[#d9d9dd] py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-[12px]"
                    >
                      {isHovered && !shouldReduceMotion && (
                        <motion.span
                          layoutId={`growth-inc-${hoverPillId}`}
                          transition={SPRING_SNAPPY}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#eeece7]/70 z-0"
                        />
                      )}

                      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline">
                        <div className="sm:col-span-5 flex items-baseline gap-3.5">
                          <span className="font-mono text-xs text-[#ff7759] tabular-nums shrink-0">
                            {item.num}.
                          </span>
                          <h3 className="font-display text-lg sm:text-[21px] font-normal leading-[1.25] tracking-[-0.015em] text-[#17171c]">
                            {item.title}
                          </h3>
                        </div>
                        <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed pl-7 sm:pl-0">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 3. HOW IT WORKS (DEEP FOREST GREEN 4-STEP BAND)                   */}
      {/* ================================================================= */}
      {service.processSteps.length > 0 && (
        <section
          id="how-it-works"
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 cv-auto"
          aria-labelledby="growth-process-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollScaleBand>
              <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] p-6 sm:p-10 lg:p-14 text-white">
                <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
                  <span className="mono-label text-[#ffad9b] mb-2.5 block">
                    How It Works
                  </span>
                  <h2
                    id="growth-process-heading"
                    className="section-display text-3xl sm:text-5xl text-white mb-4"
                  >
                    From Audit to Measurable Growth
                  </h2>
                  <p className="text-[#d9ebe6] text-sm sm:text-base font-sans leading-relaxed">
                    {service.processIntro}
                  </p>
                </div>

                {/* Connected Step Pill Rail */}
                <div className="relative mb-8">
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[2px] bg-[#195d52] rounded-full overflow-hidden pointer-events-none"
                  >
                    <motion.div
                      className="h-full w-full bg-[#ff7759] origin-left"
                      initial={false}
                      animate={{ scaleX: stepProgress }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.36, ease: EASE_OUT_QUINT }
                      }
                    />
                  </div>

                  <div
                    role="tablist"
                    aria-label="Service workflow steps"
                    className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
                  >
                    {service.processSteps.map((step, idx) => {
                      const isActive = idx === activeStep;
                      const isDone = idx < activeStep;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveStep(idx);
                            playFilterSwitch(idx);
                          }}
                          className={`relative flex items-center justify-center gap-2 min-h-[42px] px-3 py-2 rounded-full text-xs sm:text-[13px] font-medium font-sans transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                            isActive
                              ? "text-[#17171c]"
                              : isDone
                                ? "bg-[#064a40] text-white border border-[#ff7759]/50 hover:border-[#ff7759]"
                                : "bg-[#064a40] text-[#cfe3dd] border border-[#195d52] hover:text-white hover:border-[#2a7a6c]"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId={`growth-step-${stepPillId}`}
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0 }
                                  : SPRING_SNAPPY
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

                {/* Step Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {service.processSteps.map((step, idx) => {
                    const isActive = idx === activeStep;
                    return (
                      <motion.div
                        key={step.num}
                        onClick={() => {
                          setActiveStep(idx);
                          playFilterSwitch(idx);
                        }}
                        onMouseEnter={() => {
                          if (activeStep !== idx) setActiveStep(idx);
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
                            {idx < activeStep && (
                              <Check
                                size={14}
                                strokeWidth={2.4}
                                aria-hidden="true"
                                className="text-[#ffad9b]"
                              />
                            )}
                          </div>
                          <h3 className="font-display text-lg sm:text-[19px] font-normal leading-[1.25] text-white mb-2.5">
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
            </ScrollScaleBand>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 4. SAMPLE WORK FROM PORTFOLIO (OPTIMIZED WEBP + LIGHTBOX)         */}
      {/* ================================================================= */}
      {service.sampleWork.length > 0 && (
        <section
          id="sample-work"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24 cv-auto"
          aria-labelledby="sample-work-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="max-w-2xl mx-auto text-center mb-12">
              <span className="mono-label text-[#ff7759] mb-2.5 block">
                Real Portfolio Proof
              </span>
              <h2
                id="sample-work-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c] mb-4"
              >
                {service.sampleWorkHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed">
                {service.sampleWorkSubtitle}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.sampleWork.map((item) =>
                item.kind === "video" ? (
                  <LazyVideoSampleCard key={item.id} item={item} />
                ) : (
                  <article
                    key={item.id}
                    className="rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c]/60 overflow-hidden flex flex-col transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          src: item.src,
                          title: item.title,
                          caption: item.metricHighlight
                            ? `${item.metricHighlight} — ${item.caption}`
                            : item.caption,
                          category: item.platform,
                        })
                      }
                      aria-label={`Expand ${item.title} screenshot`}
                      className="group relative w-full text-left bg-[#f8f7f5] border-b border-[#eeece7] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                    >
                      <div className="w-full p-3 sm:p-4 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto block rounded-[8px] border border-[#eeece7] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.012]"
                        />
                      </div>

                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#17171c]/88 text-white font-mono text-[10.5px] opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 size={11} aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    </button>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[10.5px] uppercase tracking-[0.04em]">
                            {item.platform}
                          </span>
                          {item.metricHighlight && (
                            <span className="font-mono text-[11px] text-[#17171c] bg-[#eeece7] px-2.5 py-0.5 rounded-full">
                              {item.metricHighlight}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-xl text-[#17171c] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#616161] font-sans leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </article>
                )
              )}
            </div>

            {service.sampleWorkNote && (
              <div className="mt-8 rounded-[14px] bg-white border border-[#d9d9dd] px-5 py-4 text-xs sm:text-[13px] text-[#616161] font-sans leading-relaxed max-w-4xl mx-auto text-center">
                {service.sampleWorkNote}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 5. RELATED CORE SERVICES BRIDGE (MANDATORY CORE BACK-LINKS)       */}
      {/* ================================================================= */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#eeece7] cv-auto"
        aria-labelledby="related-core-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="max-w-2xl mb-10">
            <span className="mono-label text-[#003c33] mb-2 block">
              Built on Core Services
            </span>
            <h2
              id="related-core-heading"
              className="section-heading text-3xl sm:text-4xl text-[#17171c] mb-3"
            >
              Pairs Best With Our Core Foundation
            </h2>
            <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed">
              {service.relatedCoreIntro}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.relatedCoreServices.map((core) => (
              <div
                key={core.title}
                className="rounded-[16px] bg-[#faf9f7] border border-[#d9d9dd] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[10px] uppercase tracking-[0.06em] mb-4">
                    Core Service
                  </span>
                  <h3 className="font-display text-2xl text-[#17171c] mb-2.5">
                    {core.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed">
                    {core.reason}
                  </p>
                </div>

                <div>
                  <InteractiveButton
                    href={core.href}
                    effect="editorial"
                    variant="forest"
                    size="md"
                  >
                    {core.cta}
                  </InteractiveButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. FREQUENTLY ASKED QUESTIONS                                     */}
      {/* ================================================================= */}
      {service.faqs.length > 0 && (
        <section
          id="faq"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="growth-faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-12">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Quick Answers
              </span>
              <h2
                id="growth-faq-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c]"
              >
                Frequently Asked Questions
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <AnimatedFaqList items={service.faqs} defaultOpenIndex={0} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 7. START YOUR PROJECT CLOSING CTA BAND                            */}
      {/* ================================================================= */}
      <section
        className="px-4 sm:px-10 md:px-20 pb-20 sm:pb-24 bg-white cv-auto"
        aria-labelledby="growth-cta-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollScaleBand>
            <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] px-6 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20 text-center text-white">
              <span className="mono-label text-[#ffad9b] mb-3 block">
                Start Your Project
              </span>
              <h2
                id="growth-cta-heading"
                className="section-display text-3xl sm:text-5xl text-white mb-4 max-w-2xl mx-auto"
              >
                {service.ctaHeadline}
              </h2>
              <p className="text-sm sm:text-base text-[#d9ebe6] font-sans leading-relaxed max-w-xl mx-auto mb-8">
                {service.ctaDescription}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticWrap>
                  <ProposalDialog defaultPackage={service.title}>
                    <InteractiveButton
                      effect="roll"
                      variant="light"
                      size="lg"
                    >
                      Start Your Project
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>

                <Link
                  href="/services"
                  prefetch={false}
                  onClick={() => playNavTap()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-sans font-medium text-[#e4f2ee] hover:text-white border border-[#195d52] hover:border-[#ffad9b]/70 transition-colors"
                >
                  <span>Explore Core Services</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </ScrollScaleBand>
        </div>
      </section>

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
