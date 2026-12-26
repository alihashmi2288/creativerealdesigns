"use client";

import { useId, useState } from "react";
import { ArrowRight, Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import type { LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import { RegionalPrice } from "@/components/RegionalPrice";
import {
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

export interface ReelSlide {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: "top" | "center";
}

export const STUDIO_REEL_SLIDES: ReelSlide[] = [
  {
    id: "reel-andee",
    label: "Custom Website",
    title: "Makeup by Andee",
    src: "/portfolio/websites/makeup-by-andee/hero.webp",
    alt: "Makeup by Andee custom bridal beauty website",
    width: 1440,
    height: 900,
    objectPosition: "top",
  },
  {
    id: "reel-exode",
    label: "3.6K AI Citations",
    title: "Exode20 — AI Search (GEO)",
    src: "/portfolio/seo/case-studies/exode20/ai-citations.webp",
    alt: "Exode20 AI Search citations chart showing 3.6K citations",
    width: 1400,
    height: 760,
    objectPosition: "center",
  },
  {
    id: "reel-block",
    label: "B2B SaaS Web",
    title: "Block A1",
    src: "/portfolio/websites/block-a1/hero.webp",
    alt: "Block A1 dark B2B SaaS website",
    width: 1440,
    height: 900,
    objectPosition: "top",
  },
  {
    id: "reel-ludo",
    label: "Mobile App UI",
    title: "Ludo Safari — Mobile App",
    src: "/portfolio/apps/ludo-safari/screen-01.webp",
    alt: "Ludo Safari mobile game interface",
    width: 720,
    height: 1280,
    objectPosition: "center",
  },
  {
    id: "reel-smartkoshk",
    label: "Shopify Store",
    title: "SmartKoshk",
    src: "/portfolio/websites/smartkoshk/hero.webp",
    alt: "SmartKoshk live Shopify online store",
    width: 1440,
    height: 900,
    objectPosition: "top",
  },
  {
    id: "reel-salwa",
    label: "WordPress Portal",
    title: "Salwa Real Estate",
    src: "/portfolio/websites/salwa-real-estate/hero.webp",
    alt: "Salwa Real Estate WordPress property website",
    width: 1440,
    height: 900,
    objectPosition: "top",
  },
  {
    id: "reel-2d",
    label: "2D Animation",
    title: "Eco Energy 2D Explainer",
    src: "/portfolio/growth/2d-animation/eco-energy-explainer-poster.webp",
    alt: "2D vector explainer video poster frame",
    width: 960,
    height: 540,
    objectPosition: "center",
  },
  {
    id: "reel-brand",
    label: "Brand Identity",
    title: "Gillain & Kollia Stationery",
    src: "/portfolio/growth/brand-identity/gillain-kollia-stationery.webp",
    alt: "Gillain and Kollia corporate stationery brand system",
    width: 1280,
    height: 967,
    objectPosition: "center",
  },
];

const WEBSITE_STAGE_MODES = [
  {
    id: "custom",
    label: "Custom Web",
    metric: "0.7s Custom Load",
    title: "Makeup by Andee",
    desktopSrc: "/portfolio/websites/makeup-by-andee/hero.webp",
    mobileSrc: "/portfolio/websites/makeup-by-andee/mobile.webp",
    alt: "Makeup by Andee custom website desktop and mobile preview",
  },
  {
    id: "wordpress",
    label: "WordPress",
    metric: "WordPress Portal",
    title: "Salwa Real Estate",
    desktopSrc: "/portfolio/websites/salwa-real-estate/hero.webp",
    mobileSrc: "/portfolio/websites/salwa-real-estate/mobile.webp",
    alt: "Salwa Real Estate WordPress property website preview",
  },
  {
    id: "shopify",
    label: "Shopify",
    metric: "Shopify Store",
    title: "SmartKoshk",
    desktopSrc: "/portfolio/websites/smartkoshk/hero.webp",
    mobileSrc: "/portfolio/websites/smartkoshk/mobile.webp",
    alt: "SmartKoshk Shopify online store preview",
  },
] as const;

/**
 * Interactive layered Desktop + floating Mobile live stage (Direction A hero focal).
 */
export function WebsiteLayeredStage({
  onInspect,
  compact = false,
}: {
  onInspect?: (item: LightboxItem) => void;
  compact?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const pillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();
  const current = WEBSITE_STAGE_MODES[activeIdx];

  return (
    <div
      className={`relative rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] px-4 sm:px-6 pt-4 sm:pt-5 pb-0 overflow-hidden flex flex-col justify-between ${
        compact ? "min-h-[360px] sm:min-h-[410px]" : "min-h-[380px] sm:min-h-[445px]"
      }`}
    >
      {/* Top interactive platform tabs + live status badge */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
        <div
          role="tablist"
          aria-label="Preview website platform"
          className="inline-flex items-center gap-0.5 p-1 rounded-full bg-white border border-[#d9d9dd]"
        >
          {WEBSITE_STAGE_MODES.map((mode, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (activeIdx !== idx) {
                    playSoftDetent(1 + idx * 0.06);
                    setActiveIdx(idx);
                  }
                }}
                className={`relative px-3 py-1.5 rounded-full text-[11.5px] sm:text-xs font-sans font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isActive
                    ? "text-white"
                    : "text-[#616161] hover:text-[#17171c]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`web-stage-pill-${pillId}`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#17171c] z-0"
                  />
                )}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#003c33] text-white font-mono text-[11px] tabular-nums">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#ff7759] cr-pulse-dot"
          />
          <span>{current.metric}</span>
        </span>
      </div>

      {/* Layered Desktop + Floating Mobile Capture */}
      <div className="relative h-[280px] sm:h-[345px] group">
        <button
          type="button"
          onClick={() =>
            onInspect?.({
              src: current.desktopSrc,
              title: current.title,
              category: current.metric,
              caption: `${current.title} (${current.label})`,
            })
          }
          aria-label={`Inspect ${current.title} full preview`}
          className="block w-[86%] sm:w-[84%] h-full rounded-t-[14px] border border-b-0 border-[#d9d9dd] bg-white overflow-hidden shadow-[0_18px_44px_rgba(23,23,28,0.12)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current.desktopSrc}
            src={current.desktopSrc}
            alt={current.alt}
            width={1440}
            height={900}
            className="w-full h-full object-cover object-top block"
          />
        </button>

        {/* Gently levitating real mobile screenshot */}
        <div
          aria-hidden="true"
          className="absolute right-1 sm:right-2 bottom-[-4px] w-[31%] sm:w-[29%] h-[230px] sm:h-[285px] rounded-t-[18px] border-[3px] sm:border-[4px] border-b-0 border-[#17171c] bg-white overflow-hidden shadow-[0_20px_42px_rgba(23,23,28,0.24)] cr-phone-float pointer-events-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={current.mobileSrc}
            src={current.mobileSrc}
            alt=""
            width={390}
            height={844}
            className="w-full h-full object-cover object-top block"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * 3-Phone Levitating Mobile Showcase inside Deep Forest Green frame (Direction A).
 */
export function MobileAppPhoneFan({
  onInspect,
  surface = "forest",
}: {
  onInspect?: (item: LightboxItem) => void;
  surface?: "forest" | "dark-inset";
}) {
  const phones = [
    {
      title: "Ludo Safari — Lobby",
      category: "Multiplayer Mobile UI",
      src: "/portfolio/apps/ludo-safari/screen-01.webp",
      alt: "Ludo Safari mobile app lobby screen",
      elevated: false,
    },
    {
      title: "Test Master — Guided Quiz",
      category: "Education Android App",
      src: "/portfolio/apps/test-master/screen-01.webp",
      alt: "Test Master mobile app quiz screen",
      elevated: true,
    },
    {
      title: "Ludo Safari — Live Match",
      category: "Real-Time Gameplay UI",
      src: "/portfolio/apps/ludo-safari/screen-05.webp",
      alt: "Ludo Safari live gameplay screen",
      elevated: false,
    },
  ];

  return (
    <div
      className={`rounded-[22px] border px-4 sm:px-7 pt-8 sm:pt-10 pb-6 sm:pb-8 flex items-end justify-center gap-3 sm:gap-5 overflow-hidden min-h-[340px] sm:min-h-[410px] ${
        surface === "forest"
          ? "bg-[#003c33] border-[#195d52]"
          : "bg-[#064a40] border-[#195d52]"
      }`}
    >
      {phones.map((phone) => (
        <button
          key={phone.src}
          type="button"
          onClick={() =>
            onInspect?.({
              src: phone.src,
              title: phone.title,
              category: phone.category,
              caption: phone.alt,
            })
          }
          aria-label={`Inspect ${phone.title}`}
          className={`group relative rounded-[18px] overflow-hidden border-2 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer shadow-[0_18px_38px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
            phone.elevated
              ? "w-[36%] max-w-[185px] -translate-y-3 sm:-translate-y-4 border-[#ffad9b] hover:-translate-y-6"
              : "w-[30%] max-w-[162px] border-white/20 hover:-translate-y-3"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={phone.src}
            alt={phone.alt}
            width={720}
            height={1280}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        </button>
      ))}
    </div>
  );
}

/**
 * Animated Kinetic Google + AI Search (GEO) Signal Diagram + Real Exode20 Proof Card.
 */
export function SeoGeoCitationStage({
  onInspect,
}: {
  onInspect?: (item: LightboxItem) => void;
}) {
  return (
    <div className="rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] p-4 sm:p-5 space-y-3.5">
      {/* Live Kinetic SVG Signal Flow (Zero heavy Lottie runtime overhead!) */}
      <div className="rounded-[16px] bg-[#17171c] p-4 sm:p-5 text-white overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#ffad9b]">
            Live Citation Signal · Google + AI Search
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#9cd3c5]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#7dd3c0] cr-pulse-dot"
            />
            GEO Active
          </span>
        </div>

        <svg
          viewBox="0 0 600 144"
          fill="none"
          role="img"
          aria-label="Diagram showing your fast server-rendered website feeding citations into Google Search, AI Overviews, ChatGPT, Microsoft Copilot, Perplexity, and Local Maps"
          className="w-full h-auto block"
        >
          <path
            className="cr-geo-flow-line"
            d="M 164 72 C 235 72, 245 26, 356 26"
            stroke="#ff7759"
            strokeWidth="2"
          />
          <path
            className="cr-geo-flow-line"
            d="M 164 72 C 235 72, 250 72, 356 72"
            stroke="#7dd3c0"
            strokeWidth="2"
          />
          <path
            className="cr-geo-flow-line"
            d="M 164 72 C 235 72, 245 118, 356 118"
            stroke="#ffad9b"
            strokeWidth="2"
          />

          <rect
            x="10"
            y="42"
            width="154"
            height="60"
            rx="13"
            fill="#003c33"
            stroke="#195d52"
            strokeWidth="1.5"
          />
          <text
            x="87"
            y="68"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-display), sans-serif"
          >
            Your Fast Site
          </text>
          <text
            x="87"
            y="87"
            textAnchor="middle"
            fill="#9cd3c5"
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
          >
            SSR · Schema · Proof
          </text>

          <rect
            x="360"
            y="9"
            width="230"
            height="34"
            rx="17"
            fill="#23232a"
            stroke="rgba(255,255,255,0.16)"
          />
          <circle cx="380" cy="26" r="5" fill="#ff7759" />
          <text
            x="395"
            y="30"
            fill="#ffffff"
            fontSize="12"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            Google Search &amp; AI Overviews
          </text>

          <rect
            x="360"
            y="55"
            width="230"
            height="34"
            rx="17"
            fill="#23232a"
            stroke="rgba(255,255,255,0.16)"
          />
          <circle cx="380" cy="72" r="5" fill="#7dd3c0" />
          <text
            x="395"
            y="76"
            fill="#ffffff"
            fontSize="12"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            ChatGPT &amp; Microsoft Copilot
          </text>

          <rect
            x="360"
            y="101"
            width="230"
            height="34"
            rx="17"
            fill="#23232a"
            stroke="rgba(255,255,255,0.16)"
          />
          <circle cx="380" cy="118" r="5" fill="#ffad9b" />
          <text
            x="395"
            y="122"
            fill="#ffffff"
            fontSize="12"
            fontWeight="500"
            fontFamily="var(--font-sans), sans-serif"
          >
            Perplexity &amp; Local Maps
          </text>
        </svg>
      </div>

      {/* Real Exode20 Verified Proof Card */}
      <button
        type="button"
        onClick={() =>
          onInspect?.({
            src: "/portfolio/seo/case-studies/exode20/ai-citations.webp",
            title: "Exode20 — Verified AI Citations",
            category: "AI Search (GEO) · Bing Webmaster Tools",
            caption:
              "3.6K citations across Microsoft Copilot & partner AI answers · 45% top share · 3.7x Bing lift.",
          })
        }
        aria-label="Inspect Exode20 3.6K AI citations proof chart"
        className="group w-full text-left rounded-[14px] bg-white border border-[#d9d9dd] hover:border-[#17171c] p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
      >
        <div className="sm:col-span-7 relative rounded-[9px] overflow-hidden border border-[#eeece7]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/portfolio/seo/case-studies/exode20/ai-citations.webp"
            alt="Exode20 Bing Webmaster AI citations chart showing 3.6K citations"
            width={1400}
            height={760}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
          <span className="absolute top-2 right-2 size-6 rounded-full bg-[#17171c]/85 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 size={11} aria-hidden="true" />
          </span>
        </div>

        <div className="sm:col-span-5">
          <div className="font-display text-3xl sm:text-4xl leading-none text-[#003c33] tabular-nums mb-1.5">
            3.6K
          </div>
          <div className="text-xs sm:text-[13px] font-medium text-[#17171c] font-sans">
            Verified AI Citations
          </div>
          <div className="text-xs text-[#616161] font-sans mt-0.5 leading-snug">
            Exode20 · 45% top share &amp; 3.7x Bing lift.
          </div>
        </div>
      </button>
    </div>
  );
}

/**
 * Direction C's Signature Smooth Running Real-Work Visual Carousel.
 * Pauses cleanly on hover/focus, zero layout shift, click any card to inspect.
 */
export function WorkReelMarquee({
  slides = STUDIO_REEL_SLIDES,
  onInspect,
}: {
  slides?: ReelSlide[];
  onInspect?: (item: LightboxItem) => void;
}) {
  const doubled = [...slides, ...slides];

  return (
    <div
      className="cr-reel-mask overflow-hidden py-6 sm:py-8 bg-white border-b border-[#eeece7]"
      aria-label="Recent client work showcase"
    >
      <div className="cr-reel-track gap-4 sm:gap-5 px-4">
        {doubled.map((slide, idx) => {
          const isDuplicate = idx >= slides.length;
          return (
            <button
              key={`${slide.id}-${idx}`}
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              aria-hidden={isDuplicate ? true : undefined}
              onClick={() =>
                onInspect?.({
                  src: slide.src,
                  title: slide.title,
                  category: slide.label,
                  caption: slide.alt,
                })
              }
              className="group relative w-[250px] sm:w-[310px] h-[168px] sm:h-[200px] rounded-[16px] overflow-hidden border border-[#d9d9dd] hover:border-[#17171c] bg-[#eeece7] shrink-0 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={isDuplicate ? "" : slide.alt}
                width={slide.width}
                height={slide.height}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover block transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] ${
                  slide.objectPosition === "center"
                    ? "object-center"
                    : "object-top"
                }`}
              />
              <span className="absolute left-2.5 bottom-2.5 inline-flex items-center px-2.5 py-1 rounded-full bg-[#17171c]/88 text-white font-mono text-[10.5px]">
                {slide.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Mobile Apps Concept 2: Animated "One Codebase · Both Stores" SVG Flow Band.
 */
export function MobileOneCodebaseBand() {
  return (
    <section
      className="py-14 sm:py-18 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-b border-[#d9d9dd] cv-auto"
      aria-labelledby="one-codebase-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[22px] bg-[#17171c] border border-white/10 p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ff7759] mb-2.5">
              One Codebase · Both Stores
            </div>
            <h2
              id="one-codebase-heading"
              className="section-display text-3xl sm:text-[2.35rem] leading-[1.08] text-white mb-3.5"
            >
              Never Pay Twice for iOS &amp; Android.
            </h2>
            <p className="text-sm sm:text-[15px] text-[#b8b8c5] font-sans leading-relaxed mb-6 max-w-[40ch]">
              One clean React Native or Flutter codebase ships smooth native
              performance to both app stores with weekly phone test builds and
              100% source ownership.
            </p>
            <ProposalDialog defaultPackage="MVP Mobile App Build ($2,000)">
              <InteractiveButton
                effect="roll"
                variant="light"
                size="md"
                className="whitespace-nowrap"
              >
                Get MVP Estimate
              </InteractiveButton>
            </ProposalDialog>
          </div>

          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 560 176"
              fill="none"
              role="img"
              aria-label="Animated diagram showing one single React Native or Flutter codebase deploying to both Apple App Store and Google Play Store"
              className="w-full h-auto block"
            >
              <path
                className="cr-geo-flow-line"
                d="M 188 88 C 254 88, 264 42, 354 42"
                stroke="#ff7759"
                strokeWidth="2.2"
              />
              <path
                className="cr-geo-flow-line"
                d="M 188 88 C 254 88, 264 134, 354 134"
                stroke="#7dd3c0"
                strokeWidth="2.2"
              />

              {/* Single Codebase Source Hub */}
              <rect
                x="8"
                y="46"
                width="180"
                height="84"
                rx="16"
                fill="#003c33"
                stroke="#195d52"
                strokeWidth="1.5"
              />
              <text
                x="98"
                y="82"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="600"
                fontFamily="var(--font-display), sans-serif"
              >
                Single Codebase
              </text>
              <text
                x="98"
                y="104"
                textAnchor="middle"
                fill="#9cd3c5"
                fontSize="10.5"
                fontFamily="var(--font-mono), monospace"
              >
                React Native / Flutter
              </text>

              {/* Apple App Store Node */}
              <rect
                x="358"
                y="14"
                width="194"
                height="56"
                rx="14"
                fill="#23232a"
                stroke="rgba(255,255,255,0.16)"
              />
              <circle cx="380" cy="42" r="5.5" fill="#ff7759" />
              <text
                x="398"
                y="39"
                fill="#ffffff"
                fontSize="14"
                fontWeight="500"
                fontFamily="var(--font-display), sans-serif"
              >
                Apple App Store
              </text>
              <text
                x="398"
                y="56"
                fill="#a8a8b6"
                fontSize="11"
                fontFamily="var(--font-sans), sans-serif"
              >
                TestFlight + iOS Review
              </text>

              {/* Google Play Store Node */}
              <rect
                x="358"
                y="106"
                width="194"
                height="56"
                rx="14"
                fill="#23232a"
                stroke="rgba(255,255,255,0.16)"
              />
              <circle cx="380" cy="134" r="5.5" fill="#7dd3c0" />
              <text
                x="398"
                y="131"
                fill="#ffffff"
                fontSize="14"
                fontWeight="500"
                fontFamily="var(--font-display), sans-serif"
              >
                Google Play Store
              </text>
              <text
                x="398"
                y="148"
                fill="#a8a8b6"
                fontSize="11"
                fontFamily="var(--font-sans), sans-serif"
              >
                Weekly APK + Release
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

const WEBSITE_SCOPE_MODES = [
  {
    id: "both",
    label: "Design + Build",
    title: "Complete Website End-to-End",
    summary:
      "We design your clickable Figma preview first, then build and launch it on Custom Code, WordPress, Shopify, or Wix.",
    detail: "Typical timeline: 1 to 5 weeks · Zero handoff loss",
    proposal: "Growth Engine ($1,200)",
  },
  {
    id: "design-only",
    label: "Design Only",
    title: "Figma UI/UX Only for Your Team",
    summary:
      "Already have developers in-house? Book a focused Figma sprint and get clean desktop + mobile screens ready to code.",
    detail: "Typical timeline: 1 to 2 weeks · Full editable Figma kit",
    proposal: "Starter Showcase ($300)",
  },
  {
    id: "build-only",
    label: "Build Only",
    title: "Development From Your Figma",
    summary:
      "Already have finished designs? Send your Figma link and we engineer it for under-1s speed and clean responsive motion.",
    detail: "Custom Next.js, WordPress, Shopify, or Wix · 100% code ownership",
    proposal: "Growth Engine ($1,200)",
  },
] as const;

/**
 * Websites Page Animated Enhancement:
 * Live Performance Benchmark (98/100 Animated Gauge) + Interactive "Design Only or Build Only?" Card.
 */
export function WebsiteBenchmarkAndScopeBand() {
  const [scopeIdx, setScopeIdx] = useState(0);
  const pillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();
  const activeScope = WEBSITE_SCOPE_MODES[scopeIdx];

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Live Performance Benchmark Animated Gauge (#003c33) */}
      <div className="lg:col-span-5 rounded-[18px] bg-[#003c33] border border-[#195d52] p-6 sm:p-7 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#ffad9b]">
            Live Performance Benchmark
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#9cd3c5]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#ff7759] cr-pulse-dot"
            />
            Mobile Ready
          </span>
        </div>

        <div className="flex flex-col items-center justify-center py-2">
          <svg
            width="176"
            height="104"
            viewBox="0 0 180 108"
            fill="none"
            role="img"
            aria-label="Mobile performance gauge showing 98 out of 100 speed target"
          >
            <path
              d="M 20 94 A 70 70 0 0 1 160 94"
              stroke="#064a40"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              className="cr-gauge-arc"
              d="M 20 94 A 70 70 0 0 1 160 94"
              stroke="#ff7759"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
          <div className="font-display text-4xl sm:text-[44px] leading-none text-white tabular-nums -mt-2">
            98
            <span className="text-lg text-[#ffad9b] font-normal">/100</span>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#ffad9b] mt-2">
            Under-0.8s Mobile Load Target
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#195d52] grid grid-cols-2 gap-3">
          <div className="rounded-[12px] bg-[#064a40] border border-[#195d52] px-3.5 py-2.5">
            <div className="font-display text-lg text-white tabular-nums leading-tight">
              <RegionalPrice
                priceKey="service-web-development"
                prefix="From "
                suffix="+"
              />
            </div>
            <div className="text-[11px] text-[#bdd5ce] font-sans mt-0.5">
              Guideline start
            </div>
          </div>
          <div className="rounded-[12px] bg-[#064a40] border border-[#195d52] px-3.5 py-2.5">
            <div className="font-display text-lg text-white tabular-nums leading-tight">
              1 to 5 Wks
            </div>
            <div className="text-[11px] text-[#bdd5ce] font-sans mt-0.5">
              To live launch
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interactive "Design Only or Build Only?" Card (#17171c) */}
      <div className="lg:col-span-7 rounded-[18px] bg-[#17171c] border border-white/10 p-6 sm:p-8 text-white flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#ff7759]">
              Flexible Scope
            </span>

            <div
              role="tablist"
              aria-label="Choose website engagement scope"
              className="inline-flex items-center gap-0.5 p-1 rounded-full bg-white/[0.06] border border-white/12"
            >
              {WEBSITE_SCOPE_MODES.map((mode, idx) => {
                const isActive = idx === scopeIdx;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      if (scopeIdx !== idx) {
                        playSoftDetent(1 + idx * 0.06);
                        setScopeIdx(idx);
                      }
                    }}
                    className={`relative px-3 py-1.5 rounded-full text-[11.5px] font-sans font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                      isActive
                        ? "text-[#17171c]"
                        : "text-[#c4c4d0] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`web-scope-pill-${pillId}`}
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-white z-0"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {mode.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <h3 className="font-display text-2xl sm:text-[30px] leading-[1.15] text-white mb-2.5">
            Design Only or Build Only?
          </h3>
          <p className="text-sm sm:text-[15.5px] text-[#d4d4dc] font-sans leading-relaxed mb-4 max-w-[52ch]">
            {activeScope.summary}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[11px] text-[#ffad9b]">
            <span>{activeScope.title}</span>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs text-[#a8a8b6] font-sans">
            {activeScope.detail}
          </span>
          <ProposalDialog defaultPackage={activeScope.proposal}>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#17171c] hover:bg-[#eeece7] active:scale-[0.97] text-xs sm:text-sm font-medium font-sans transition-[background-color,transform] duration-150 cursor-pointer shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
            >
              <span>Ask About Scope</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </ProposalDialog>
        </div>
      </div>
    </div>
  );
}
