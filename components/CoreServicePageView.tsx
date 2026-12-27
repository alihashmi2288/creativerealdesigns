"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { motion } from "motion/react";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import { RegionalPrice } from "@/components/RegionalPrice";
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
import {
  MobileOneCodebaseBand,
  SeoGeoCitationStage,
  WebsiteBenchmarkAndScopeBand,
  WebsiteLayeredStage,
  WorkReelMarquee,
  type ReelSlide,
} from "@/components/ServiceVisualStages";
import type { CoreServiceConfig } from "@/lib/core-services";
import {
  playDeliveryStep,
  playNavTap,
  playRowHoverTick,
} from "@/lib/book-sounds";

const SERVICE_REEL_MAP: Record<string, ReelSlide[]> = {
  websites: [
    {
      id: "w-andee",
      label: "Custom Bridal",
      title: "Makeup by Andee",
      src: "/portfolio/websites/makeup-by-andee/hero.webp",
      alt: "Makeup by Andee custom website",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
    {
      id: "w-block",
      label: "B2B SaaS",
      title: "Block A1",
      src: "/portfolio/websites/block-a1/hero.webp",
      alt: "Block A1 SaaS website",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
    {
      id: "w-salwa",
      label: "WordPress Portal",
      title: "Salwa Real Estate",
      src: "/portfolio/websites/salwa-real-estate/hero.webp",
      alt: "Salwa Real Estate WordPress website",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
    {
      id: "w-smartkoshk",
      label: "Shopify Store",
      title: "SmartKoshk",
      src: "/portfolio/websites/smartkoshk/hero.webp",
      alt: "SmartKoshk Shopify store",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
    {
      id: "w-lroom",
      label: "Custom Store",
      title: "The Ladies Room / ThomKat",
      src: "/portfolio/websites/the-ladies-room/hero.webp",
      alt: "The Ladies Room online boutique",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
    {
      id: "w-fluid",
      label: "Industrial B2B",
      title: "Fluid Fill Matic",
      src: "/portfolio/websites/fluid-fill-matic/hero.webp",
      alt: "Fluid Fill Matic WordPress website",
      width: 1440,
      height: 900,
      objectPosition: "top",
    },
  ],
  "mobile-apps": [
    {
      id: "m-marisol-key",
      label: "Digital Room Key",
      title: "Marisol Bay hotel app",
      src: "/portfolio/apps/marisol-bay/05-digital-key.webp",
      alt: "Marisol Bay hotel app digital key screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 38%",
    },
    {
      id: "m-oriel-spending",
      label: "Spending View",
      title: "Oriel banking app",
      src: "/portfolio/apps/oriel/02-spending.webp",
      alt: "Oriel banking app spending screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 34%",
    },
    {
      id: "m-nocto-seats",
      label: "Seat Picker",
      title: "Nocto events app",
      src: "/portfolio/apps/nocto/03-choose-seats.webp",
      alt: "Nocto events app seat map screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 40%",
    },
    {
      id: "m-halden-product",
      label: "Product Page",
      title: "Halden shopping app",
      src: "/portfolio/apps/halden/03-product.webp",
      alt: "Halden shopping app product screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 22%",
    },
    {
      id: "m-ampwell-live",
      label: "Live Charging",
      title: "Ampwell EV app",
      src: "/portfolio/apps/ampwell/05-live-charging.webp",
      alt: "Ampwell EV charging app live charging screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 26%",
    },
    {
      id: "m-saffra-dish",
      label: "Dish Builder",
      title: "Saffra restaurant app",
      src: "/portfolio/apps/saffra/02-dish.webp",
      alt: "Saffra restaurant app dish screen",
      width: 720,
      height: 1565,
      objectPosition: "50% 12%",
    },
  ],
  seo: [
    {
      id: "s-exode",
      label: "3.6K AI Citations",
      title: "Exode20: AI Search (GEO)",
      src: "/portfolio/seo/case-studies/exode20/ai-citations.webp",
      alt: "Exode20 3.6K AI citations proof",
      width: 1400,
      height: 760,
      objectPosition: "center",
    },
    {
      id: "s-baba",
      label: "11.7K Google Clicks",
      title: "Baba Even: Search Console",
      src: "/portfolio/seo/case-studies/babaeven/gsc-performance.webp",
      alt: "Baba Even 11.7K Google clicks chart",
      width: 1400,
      height: 760,
      objectPosition: "center",
    },
    {
      id: "s-tesvo",
      label: "3-Day First Index",
      title: "TesvoTech: New Domain Launch",
      src: "/portfolio/seo/case-studies/tesvotech/gsc-indexing.webp",
      alt: "TesvoTech new domain Google indexing chart",
      width: 1400,
      height: 760,
      objectPosition: "center",
    },
    {
      id: "s-vet",
      label: "25.9K Visits/Mo",
      title: "Veteran Garage Door: Local SEO",
      src: "/portfolio/seo/case-studies/veteran-garage-door/after.webp",
      alt: "Veteran Garage Door Semrush authority growth",
      width: 1200,
      height: 675,
      objectPosition: "top",
    },
    {
      id: "s-gsc-212k",
      label: "212K Total Clicks",
      title: "Long-Term Organic Scale",
      src: "/portfolio/seo/analytics/gsc-212k-clicks.webp",
      alt: "Google Search Console 212K clicks snapshot",
      width: 1400,
      height: 760,
      objectPosition: "center",
    },
    {
      id: "s-gbp",
      label: "23.7K Map Actions",
      title: "Google Business Profile Growth",
      src: "/portfolio/seo/analytics/gbp-23k-interactions.webp",
      alt: "Google Business Profile 23.7K interactions snapshot",
      width: 1400,
      height: 760,
      objectPosition: "center",
    },
  ],
};

export default function CoreServicePageView({
  service,
}: {
  service: CoreServiceConfig;
}) {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const hoverPillId = useId();
  const stepPillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const stepProgress = (activeStep + 1) / service.steps.length;
  const reelSlides = SERVICE_REEL_MAP[service.slug];

  return (
    <div className="bg-white">
      {/* ================================================================= */}
      {/* 1. HERO (MOBILE APPS = CONCEPT 2 DEEP FOREST 3-PHONE CINEMA;      */}
      {/*          WEBSITES & SEO = UNTOUCHED SPLIT VISUAL STAGE)           */}
      {/* ================================================================= */}
      {service.slug === "mobile-apps" ? (
        <section
          className="pt-10 pb-0 sm:pt-14 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white overflow-hidden"
          aria-labelledby="core-hero-heading"
        >
          <div className="max-w-7xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center justify-center gap-1.5 text-xs font-sans text-[#bdd5ce]"
            >
              <Link
                href="/services"
                prefetch={false}
                onClick={() => playNavTap()}
                className="hover:text-white transition-colors"
              >
                Services
              </Link>
              <ChevronRight
                size={13}
                aria-hidden="true"
                className="text-[#78a69a]"
              />
              <span className="text-[#bdd5ce]">Core Services</span>
              <ChevronRight
                size={13}
                aria-hidden="true"
                className="text-[#78a69a]"
              />
              <span className="text-white font-medium">
                {service.breadcrumbLabel}
              </span>
            </nav>

            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
              <SplitHeadlineReveal
                as="h1"
                id="core-hero-heading"
                className="product-display text-[2.35rem] sm:text-[3.35rem] lg:text-[4rem] leading-[1.03] text-white mb-4"
                lines={[
                  { text: "iPhone & Android Apps." },
                  { text: "Built to Feel Native.", className: "text-[#ffad9b]" },
                ]}
              />

              <HeroEntrance delay={0.12} y={10}>
                <p className="text-base sm:text-[17px] text-[#d4e6e1] font-sans leading-[1.5] max-w-[46ch] mx-auto mb-5">
                  Clickable phone prototype in 2 weeks. Full iOS &amp; Android
                  engineering with weekly TestFlight and APK builds.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.15} y={10}>
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#064a40] border border-[#195d52] text-white font-mono text-xs tabular-nums">
                    <RegionalPrice
                      priceKey={service.priceKey}
                      prefix="From "
                      suffix={service.priceSuffix ?? ""}
                    />
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#064a40] border border-[#195d52] text-[#e4f2ee] font-sans text-xs font-medium">
                    {service.timeline}
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#064a40] border border-[#195d52] text-[#e4f2ee] font-sans text-xs font-medium">
                    100% Ownership
                  </span>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.19} y={12}>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <MagneticWrap>
                    <ProposalDialog defaultPackage={service.proposalPackage}>
                      <InteractiveButton
                        effect="roll"
                        variant="light"
                        size="md"
                        className="whitespace-nowrap"
                      >
                        {service.primaryCtaLabel}
                      </InteractiveButton>
                    </ProposalDialog>
                  </MagneticWrap>

                  <Link
                    href="#real-work"
                    onClick={() => playNavTap()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-sans font-medium text-[#e4f2ee] hover:text-white border border-[#195d52] hover:border-[#ffad9b]/70 transition-colors whitespace-nowrap"
                  >
                    <span>{service.secondaryCtaLabel}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <p className="mt-3 text-xs text-[#bdd5ce] font-sans">
                  {service.ctaRiskReversal}
                </p>
              </HeroEntrance>
            </div>

            {/* Concept 2 Dramatic 3-Phone Levitating Showcase Rising From Bottom */}
            <HeroEntrance delay={0.18} y={16}>
              <div className="flex items-end justify-center gap-3.5 sm:gap-6 pt-2 px-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: "/portfolio/apps/pulsehaus/01-today.webp",
                      title: "Pulsehaus: Today",
                      category: "Gym and training app",
                      portrait: true,
                      caption:
                        "Today's workout and next class, one tap away.",
                    })
                  }
                  aria-label="View Pulsehaus gym app screen"
                  className="w-[30%] max-w-[205px] rounded-t-[24px] border-[3px] sm:border-[4px] border-b-0 border-white/20 overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio/apps/pulsehaus/01-today.webp"
                    alt="Pulsehaus gym app home screen"
                    width={720}
                    height={1565}
                    className="w-full h-auto block"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: "/portfolio/apps/marisol-bay/04-my-stay.webp",
                      title: "Marisol Bay: My stay",
                      category: "Hotel and resort app",
                      portrait: true,
                      caption:
                        "The room, the key and the day's plan on one screen.",
                    })
                  }
                  aria-label="View Marisol Bay hotel app screen"
                  className="w-[36%] max-w-[240px] rounded-t-[26px] border-[3px] sm:border-[4px] border-b-0 border-[#ffad9b] overflow-hidden shadow-[0_-16px_48px_rgba(0,0,0,0.38)] cr-phone-float cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio/apps/marisol-bay/04-my-stay.webp"
                    alt="Marisol Bay hotel app my stay screen"
                    width={720}
                    height={1565}
                    className="w-full h-auto block"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: "/portfolio/apps/oriel/01-home.webp",
                      title: "Oriel: Home",
                      category: "Personal banking app",
                      portrait: true,
                      caption:
                        "Balance, card and latest payments at a glance.",
                    })
                  }
                  aria-label="View Oriel banking app screen"
                  className="w-[30%] max-w-[205px] rounded-t-[24px] border-[3px] sm:border-[4px] border-b-0 border-white/20 overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio/apps/oriel/01-home.webp"
                    alt="Oriel banking app home screen"
                    width={720}
                    height={1565}
                    className="w-full h-auto block"
                  />
                </button>
              </div>
            </HeroEntrance>
          </div>
        </section>
      ) : (
        <section
          className="pt-8 pb-12 sm:pt-12 sm:pb-16 px-4 sm:px-10 md:px-20"
          aria-labelledby="core-hero-heading"
        >
          <div className="max-w-7xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-sans text-[#616161]"
            >
              <Link
                href="/services"
                prefetch={false}
                onClick={() => playNavTap()}
                className="hover:text-[#17171c] transition-colors"
              >
                Services
              </Link>
              <ChevronRight
                size={13}
                aria-hidden="true"
                className="text-[#93939f]"
              />
              <span className="text-[#616161]">Core Services</span>
              <ChevronRight
                size={13}
                aria-hidden="true"
                className="text-[#93939f]"
              />
              <span className="text-[#17171c] font-medium">
                {service.breadcrumbLabel}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              {/* Left: Ultra-Clean Headline + 1 Sentence + Compact Meta + Primary Action */}
              <div className="lg:col-span-5">
                <SplitHeadlineReveal
                  as="h1"
                  id="core-hero-heading"
                  className="product-display text-[2.15rem] sm:text-[2.85rem] lg:text-[3.15rem] leading-[1.04] text-[#17171c] mb-3.5"
                  lines={[
                    { text: service.headlineLine1 },
                    { text: service.headlineLine2, className: "text-[#003c33]" },
                  ]}
                />

                <HeroEntrance delay={0.12} y={10}>
                  <p className="text-[15.5px] sm:text-[16px] text-[#616161] font-sans leading-[1.5] mb-5 max-w-[42ch]">
                    {service.body}
                  </p>
                </HeroEntrance>

                {/* Compact Localized Key Specs Strip (Replaces Tall Text Box) */}
                <HeroEntrance delay={0.15} y={10}>
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#003c33] text-white font-mono text-xs tabular-nums">
                      <RegionalPrice
                        priceKey={service.priceKey}
                        prefix="From "
                        suffix={service.priceSuffix ?? ""}
                      />
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#eeece7] text-[#17171c] font-sans text-xs font-medium">
                      {service.timeline}
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#eeece7] text-[#17171c] font-sans text-xs font-medium">
                      100% Ownership
                    </span>
                  </div>
                </HeroEntrance>

                <HeroEntrance delay={0.19} y={12}>
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticWrap>
                      <ProposalDialog defaultPackage={service.proposalPackage}>
                        <InteractiveButton
                          effect="roll"
                          variant="primary"
                          size="md"
                          className="whitespace-nowrap"
                        >
                          {service.primaryCtaLabel}
                        </InteractiveButton>
                      </ProposalDialog>
                    </MagneticWrap>

                    <InteractiveButton
                      href="#real-work"
                      effect="sweep"
                      variant="outline"
                      size="md"
                      className="whitespace-nowrap"
                    >
                      {service.secondaryCtaLabel}
                    </InteractiveButton>
                  </div>

                  <p className="mt-3 text-xs text-[#616161] font-sans">
                    {service.ctaRiskReversal}
                  </p>
                </HeroEntrance>
              </div>

              {/* Right: Service-Specific Interactive Visual Stage (Show, Do Not Describe!) */}
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.14} y={12}>
                  {service.slug === "websites" && (
                    <WebsiteLayeredStage onInspect={setLightboxItem} compact />
                  )}
                  {service.slug === "seo" && (
                    <SeoGeoCitationStage onInspect={setLightboxItem} />
                  )}
                </HeroEntrance>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 2. SERVICE-SPECIFIC RUNNING REAL-WORK CAROUSEL (DIRECTION C)      */}
      {/* ================================================================= */}
      {reelSlides && (
        <WorkReelMarquee slides={reelSlides} onInspect={setLightboxItem} />
      )}

      {/* ================================================================= */}
      {/* 2b. MOBILE APPS CONCEPT 2: ONE CODEBASE -> BOTH STORES FLOW       */}
      {/* ================================================================= */}
      {service.slug === "mobile-apps" && <MobileOneCodebaseBand />}

      {/* ================================================================= */}
      {/* 3. TAILORED TWO-TRACK DECISION MODULE (TIGHT & SCANNABLE)         */}
      {/* ================================================================= */}
      <section
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-b border-[#d9d9dd] cv-auto"
        aria-labelledby="core-tracks-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2
              id="core-tracks-heading"
              className="section-display text-3xl sm:text-5xl text-[#17171c] max-w-xl"
            >
              {service.tracksSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed max-w-md">
              {service.tracksSection.intro}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {service.tracksSection.tracks.map((track) => {
              const isForest = track.emphasis === "forest";
              return (
                <article
                  key={track.id}
                  className={`rounded-[16px] p-6 sm:p-8 border flex flex-col justify-between transition-colors duration-200 ${
                    isForest
                      ? "bg-[#003c33] border-[#195d52] text-white"
                      : "bg-white border-[#d9d9dd] text-[#17171c]"
                  }`}
                >
                  <div>
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b ${
                        isForest ? "border-[#195d52]" : "border-[#eeece7]"
                      }`}
                    >
                      <span
                        className={`text-xs font-sans font-medium ${
                          isForest ? "text-[#ffad9b]" : "text-[#003c33]"
                        }`}
                      >
                        {track.badge}
                      </span>
                      {track.priceKey && (
                        <span
                          className={`font-mono text-xs tabular-nums px-2.5 py-1 rounded-full ${
                            isForest
                              ? "bg-[#064a40] border border-[#195d52] text-[#e4f2ee]"
                              : "bg-[#eeece7] text-[#17171c]"
                          }`}
                        >
                          <RegionalPrice
                            priceKey={track.priceKey}
                            prefix="From "
                            suffix={track.priceSuffix ?? ""}
                          />
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-display text-2xl sm:text-[26px] leading-[1.18] tracking-[-0.015em] mb-2 ${
                        isForest ? "text-white" : "text-[#17171c]"
                      }`}
                    >
                      {track.title}
                    </h3>

                    <p
                      className={`text-sm font-sans leading-relaxed mb-5 ${
                        isForest ? "text-[#d9ebe6]" : "text-[#616161]"
                      }`}
                    >
                      {track.subtitle}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {track.points.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2.5 text-sm font-sans leading-snug ${
                            isForest ? "text-white/95" : "text-[#212121]"
                          }`}
                        >
                          <CheckCircle2
                            size={15}
                            strokeWidth={2}
                            aria-hidden="true"
                            className={`shrink-0 mt-0.5 ${
                              isForest ? "text-[#ffad9b]" : "text-[#003c33]"
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProposalDialog defaultPackage={track.proposalPackage}>
                    <InteractiveButton
                      effect="sweep"
                      variant={isForest ? "light" : "outline"}
                      size="md"
                      fullWidth
                    >
                      {track.ctaLabel}
                    </InteractiveButton>
                  </ProposalDialog>
                </article>
              );
            })}
          </div>

          {/* Websites gets Animated Live Performance Benchmark + Design Only / Build Only; SEO & Mobile keep standard flexibility strip */}
          {service.slug === "websites" ? (
            <WebsiteBenchmarkAndScopeBand />
          ) : (
            <div className="mt-5 rounded-[14px] bg-white border border-[#d9d9dd] px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#212121] font-sans leading-relaxed max-w-4xl">
                <strong className="font-semibold text-[#17171c]">
                  {service.tracksSection.flexibilityLabel}
                </strong>{" "}
                <span className="text-[#616161]">
                  {service.tracksSection.flexibilityNote}
                </span>
              </p>
              <ProposalDialog defaultPackage={service.proposalPackage}>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 min-h-11 -my-2 text-sm font-medium font-sans text-[#003c33] hover:text-[#ff7759] transition-colors shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded"
                >
                  <span>Ask about your scope</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </ProposalDialog>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. REAL PORTFOLIO PROOF (MOVED HIGHER — SHOW PROOF EARLY!)        */}
      {/* ================================================================= */}
      <section
        id="real-work"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white scroll-mt-24 cv-auto"
        aria-labelledby="core-work-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <h2
                id="core-work-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c] mb-2"
              >
                {service.workHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#616161] font-sans">
                {service.workIntro}
              </p>
            </div>

            <InteractiveButton
              href={service.slug === "websites" ? "/portfolio" : `/portfolio#${service.slug}`}
              effect="editorial"
              variant="forest"
              size="md"
              className="shrink-0 self-start md:self-auto"
            >
              View Full Portfolio
            </InteractiveButton>
          </div>

          <div
            className={`grid ${
              service.workItems[0]?.aspect === "portrait"
                ? "grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
                : "grid-cols-1 gap-6 md:grid-cols-2"
            }`}
          >
            {service.workItems.map((item) => (
              <article
                key={item.id}
                className="rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c]/60 overflow-hidden flex flex-col transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: item.image,
                      title: item.title,
                      caption: item.metricBadge
                        ? `${item.metricBadge} - ${item.summary}`
                        : item.summary,
                      category: item.tag,
                      portrait: item.aspect === "portrait",
                    })
                  }
                  aria-label={`Inspect ${item.title}`}
                  className="group relative w-full text-left bg-[#f8f7f5] border-b border-[#eeece7] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <div
                    className={
                      item.aspect === "portrait"
                        ? "p-3 sm:p-5 bg-[#f4f3ef] flex items-center justify-center"
                        : "p-3 sm:p-4 bg-[#f8f7f5]"
                    }
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className={
                        item.aspect === "portrait"
                          ? "w-full max-w-[210px] h-auto rounded-[14px] sm:rounded-[18px] border border-[#d9d9dd] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                          : "w-full h-auto block rounded-[8px] border border-[#eeece7] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.012]"
                      }
                    />
                  </div>
                  {item.aspect !== "portrait" && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#17171c]/88 text-white font-sans text-[11px]">
                      <Maximize2 size={11} aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  )}
                </button>

                <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-sans text-[11px] font-medium">
                        {item.tag}
                      </span>
                      {item.metricBadge && (
                        <span className="font-mono text-[11px] tabular-nums text-[#17171c] bg-[#eeece7] px-2.5 py-0.5 rounded-full">
                          {item.metricBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-base sm:text-xl text-[#17171c] mb-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className={`text-[13px] sm:text-sm text-[#616161] font-sans leading-relaxed ${item.aspect === "portrait" ? "max-sm:hidden" : ""}`}>
                      {item.summary}
                    </p>
                  </div>

                  {(item.liveUrl || item.caseHref) && (
                    <div className="pt-3 border-t border-[#eeece7] flex items-center justify-between gap-3 text-xs font-sans font-medium">
                      {item.caseHref ? (
                        <Link
                          href={item.caseHref}
                          prefetch={false}
                          onClick={() => playNavTap()}
                          className="min-h-11 -my-3 text-[#17171c] hover:text-[#ff7759] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Project Details</span>
                          <ArrowRight size={12} aria-hidden="true" />
                        </Link>
                      ) : (
                        <span />
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-11 -my-3 text-[#003c33] hover:text-[#ff7759] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Visit Live</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. SIMPLE 3-STEP PROCESS BAND (DEEP FOREST GREEN + SOUND)         */}
      {/* ================================================================= */}
      <section
        className="py-10 sm:py-14 px-4 sm:px-10 md:px-20 bg-white cv-auto"
        aria-labelledby="core-process-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollScaleBand>
            <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] p-6 sm:p-10 lg:p-12 text-white">
              <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
                <h2
                  id="core-process-heading"
                  className="section-display text-3xl sm:text-5xl text-white mb-3"
                >
                  {service.processHeading}
                </h2>
                <p className="text-[#d9ebe6] text-sm font-sans">
                  {service.processIntro}
                </p>
              </div>

              <div className="relative mb-7 max-sm:hidden">
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-14 right-14 top-1/2 -translate-y-1/2 h-[2px] bg-[#195d52] rounded-full overflow-hidden pointer-events-none"
                >
                  <motion.div
                    className="h-full w-full bg-[#ff7759] origin-left"
                    initial={false}
                    animate={{ scaleX: stepProgress }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.32, ease: EASE_OUT_QUINT }
                    }
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Delivery steps"
                  className="relative z-10 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto"
                >
                  {service.steps.map((step, idx) => {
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
                          playDeliveryStep(idx, "select");
                        }}
                        className={`relative flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] px-2.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium font-sans transition-colors duration-150 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                          isActive
                            ? "text-[#17171c]"
                            : isDone
                              ? "bg-[#064a40] text-white border border-[#ff7759]/50"
                              : "bg-[#064a40] text-[#cfe3dd] border border-[#195d52] hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`core-step-${stepPillId}`}
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : SPRING_SNAPPY
                            }
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-white z-0"
                          />
                        )}
                        <span
                          className={`relative z-10 hidden font-mono text-[11px] tabular-nums sm:inline ${
                            isActive ? "text-[#b84229]" : "text-[#ffad9b]"
                          }`}
                        >
                          {step.num}
                        </span>
                        <span className="relative z-10 truncate">
                          {step.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {service.steps.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <motion.div
                      key={step.num}
                      onClick={() => {
                        setActiveStep(idx);
                        playDeliveryStep(idx, "select");
                      }}
                      onMouseEnter={() => {
                        if (activeStep !== idx) {
                          setActiveStep(idx);
                          playDeliveryStep(idx, "hover");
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
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full font-mono text-[11px] tabular-nums ${
                              isActive
                                ? "bg-[#ff7759] text-[#17171c] font-medium"
                                : "bg-[#003c33] text-[#ffad9b] border border-[#195d52]"
                            }`}
                          >
                            Step {step.num}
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
                        <h3 className="font-display text-lg sm:text-xl font-normal leading-snug text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#d4e6e1] font-sans leading-relaxed">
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

      {/* ================================================================= */}
      {/* 6. COMPACT DELIVERABLES HAIRLINE LIST + FAQ + CLOSING CTA         */}
      {/* ================================================================= */}
      <section
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
        aria-labelledby="what-you-get-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <ScrollReveal>
              <h2
                id="what-you-get-heading"
                className="section-heading text-3xl sm:text-[2.25rem] leading-[1.14] text-[#17171c] mb-3"
              >
                {service.whatYouGetHeading}
              </h2>
              <p className="text-sm text-[#616161] font-sans leading-relaxed">
                {service.whatYouGetIntro}
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-8">
            <div
              onMouseLeave={() => setHoveredItem(null)}
              className="border-t border-[#d9d9dd]"
            >
              {service.deliverables.map((item, idx) => {
                const isHovered = hoveredItem === idx;
                return (
                  <div
                    key={item.num}
                    onMouseEnter={() => {
                      if (hoveredItem !== idx) {
                        setHoveredItem(idx);
                        playRowHoverTick(idx);
                      }
                    }}
                    className="relative border-b border-[#d9d9dd] py-5 sm:py-6 px-3 sm:px-4 -mx-3 sm:-mx-4"
                  >
                    {isHovered && !shouldReduceMotion && (
                      <motion.span
                        layoutId={`core-inc-${hoverPillId}`}
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#eeece7]/70 z-0"
                      />
                    )}

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline">
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#ff7759] tabular-nums shrink-0">
                          {item.num}.
                        </span>
                        <h3 className="font-display text-lg font-normal leading-snug text-[#17171c]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="sm:col-span-7 text-sm text-[#616161] font-sans leading-relaxed pl-7 sm:pl-0">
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

      <section
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#eeece7] cv-auto"
        aria-labelledby="core-faq-heading"
      >
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-10">
            <h2
              id="core-faq-heading"
              className="section-display text-3xl sm:text-5xl text-[#17171c]"
            >
              Common Questions
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <AnimatedFaqList items={service.faqs} defaultOpenIndex={0} />
          </ScrollReveal>

          <div className="mt-10 rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="max-w-xl">
              <div className="text-xs font-sans font-medium text-[#003c33] mb-1">
                {service.companionPrompt}
              </div>
              <h3 className="font-display text-xl text-[#17171c] mb-1">
                {service.companionTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#616161] font-sans leading-relaxed">
                {service.companionReason}
              </p>
            </div>
            <InteractiveButton
              href={service.companionHref}
              effect="sweep"
              variant="forest"
              size="md"
              className="shrink-0 self-start sm:self-auto"
            >
              {service.companionCta}
            </InteractiveButton>
          </div>
        </div>
      </section>

      <section
        className="px-4 sm:px-10 md:px-20 pb-20 sm:pb-24 bg-white cv-auto"
        aria-labelledby="core-cta-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollScaleBand>
            <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] px-6 sm:px-12 lg:px-16 py-14 sm:py-16 text-center text-white">
              <h2
                id="core-cta-heading"
                className="section-display text-3xl sm:text-5xl lg:text-[3.5rem] text-white mb-4 max-w-3xl mx-auto"
              >
                {service.ctaHeadline}
              </h2>
              <p className="text-sm sm:text-base text-[#d9ebe6] font-sans leading-relaxed max-w-xl mx-auto mb-8">
                {service.ctaDescription}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticWrap>
                  <ProposalDialog defaultPackage={service.proposalPackage}>
                    <InteractiveButton
                      effect="roll"
                      variant="light"
                      size="lg"
                    >
                      {service.primaryCtaLabel}
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>

                <Link
                  href="/packages"
                  prefetch={false}
                  onClick={() => playNavTap()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-sans font-medium text-[#e4f2ee] hover:text-white border border-[#195d52] hover:border-[#ffad9b]/70 transition-colors"
                >
                  <span>View Packages &amp; Pricing</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-4 text-xs text-[#bdd5ce] font-sans">
                {service.ctaRiskReversal}
              </p>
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
