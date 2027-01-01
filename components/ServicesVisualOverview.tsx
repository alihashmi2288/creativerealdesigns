"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import {
  HeroEntrance,
  MagneticWrap,
  ScrollReveal,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";
import {
  MobileAppPhoneFan,
  SeoGeoCitationStage,
  WebsiteLayeredStage,
  WorkReelMarquee,
} from "@/components/ServiceVisualStages";
import { AI_PAGE_HREF, AI_SERVICES } from "@/lib/ai-services";
import { playNavTap } from "@/lib/book-sounds";

const GROWTH_VISUAL_CARDS = [
  {
    slug: "paid-ads",
    title: "Paid Ads",
    subtitle: "Google & Meta lead funnels",
    metric: "49.7K tracked conversions",
    src: "/portfolio/growth/paid-ads/google-ads-541k-spend.webp",
    alt: "Google Ads verified dashboard showing 49.7K conversions",
    width: 1400,
    height: 467,
    isVideo: false,
  },
  {
    slug: "social-media",
    title: "Social Media",
    subtitle: "Custom feeds & carousels",
    metric: "Monthly content systems",
    src: "/portfolio/growth/social-media/editorial-content-grid.webp",
    alt: "Editorial Instagram social media content grid",
    width: 1080,
    height: 720,
    isVideo: false,
  },
  {
    slug: "2d-animation",
    title: "2D Animation",
    subtitle: "Explainers & logo reveals",
    metric: "Web-fast motion exports",
    src: "/portfolio/growth/2d-animation/eco-energy-explainer-poster.webp",
    alt: "2D vector explainer video frame",
    width: 960,
    height: 540,
    isVideo: true,
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    subtitle: "Logos, packaging & guidelines",
    metric: "Complete visual kits",
    src: "/portfolio/growth/brand-identity/gillain-kollia-stationery.webp",
    alt: "Gillain and Kollia corporate stationery brand identity",
    width: 1280,
    height: 967,
    isVideo: false,
  },
];

export default function ServicesVisualOverview() {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  return (
    <>
      {/* ================================================================= */}
      {/* 1. DIRECTION A HERO: CONCISE COPY + LIVE LAYERED WEBSITE STAGE    */}
      {/* ================================================================= */}
      <section
        className="pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-10 md:px-20 bg-white"
        aria-labelledby="services-hero-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <SplitHeadlineReveal
              as="h1"
              id="services-hero-heading"
              className="product-display text-[2.35rem] sm:text-[3.2rem] lg:text-[3.6rem] leading-[1.03] text-[#17171c] mb-5"
              lines={[
                { text: "Websites, apps" },
                { text: "and search.", className: "text-[#003c33]" },
              ]}
            />

            <HeroEntrance delay={0.12} y={10}>
              <p className="text-base sm:text-[17px] text-[#616161] font-sans leading-[1.5] max-w-[40ch] mb-7">
                One senior team designing and building fast websites, iOS &amp;
                Android apps, and Google plus AI search visibility.
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.18} y={12}>
              <div className="flex flex-wrap items-center gap-3 mb-7">
                <MagneticWrap>
                  <ProposalDialog>
                    <InteractiveButton
                      effect="roll"
                      variant="primary"
                      size="md"
                      className="whitespace-nowrap"
                    >
                      Book a free call
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>

                <InteractiveButton
                  href="/packages"
                  effect="sweep"
                  variant="outline"
                  size="md"
                  className="whitespace-nowrap"
                >
                  View packages
                </InteractiveButton>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11.5px] text-[#616161] tabular-nums">
                <span>
                  <strong className="text-[#17171c] font-semibold">0.8s</strong>{" "}
                  load target
                </span>
                <span>
                  <strong className="text-[#17171c] font-semibold">12+</strong>{" "}
                  live builds
                </span>
                <span>
                  <strong className="text-[#17171c] font-semibold">3.6K</strong>{" "}
                  AI citations
                </span>
              </div>
            </HeroEntrance>
          </div>

          <div className="lg:col-span-7">
            <HeroEntrance delay={0.14} y={12}>
              <WebsiteLayeredStage onInspect={setLightboxItem} />
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. DIRECTION C RUNNING REAL-WORK CAROUSEL (PAUSES ON HOVER)       */}
      {/* ================================================================= */}
      <WorkReelMarquee onInspect={setLightboxItem} />

      {/* ================================================================= */}
      {/* 3. CHAPTER 01 · WEBSITE DESIGN & DEVELOPMENT (SPLIT STUDIO)       */}
      {/* ================================================================= */}
      <section
        id="custom-websites"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#eeece7] scroll-mt-24 cv-auto"
        aria-labelledby="ch-websites-heading"
      >
        <span id="cms-platforms" className="sr-only" aria-hidden="true" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal className="lg:col-span-5">
            <div className="font-mono text-xs text-coral-ink mb-2.5">
              01 · Core Service
            </div>
            <h2
              id="ch-websites-heading"
              className="section-display text-3xl sm:text-[2.75rem] leading-[1.08] text-[#17171c] mb-3.5"
            >
              Website design &amp; development
            </h2>
            <p className="text-[15.5px] text-[#616161] font-sans leading-relaxed max-w-[40ch] mb-5">
              Approve a clickable Figma preview first. Then we build it cleanly
              on Next.js, WordPress, Shopify, or Wix.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {[
                "Custom Next.js",
                "WordPress & Wix",
                "Shopify Stores",
                "Figma Only Option",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-[#eeece7] text-[#17171c] text-xs font-sans font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <InteractiveButton
                href="/services/websites"
                effect="roll"
                variant="primary"
                size="md"
              >
                Explore websites
              </InteractiveButton>
              <ProposalDialog defaultPackage="Growth Engine ($1,200)">
                <InteractiveButton
                  effect="editorial"
                  variant="forest"
                  size="md"
                >
                  Get a quote
                </InteractiveButton>
              </ProposalDialog>
            </div>
          </ScrollReveal>

          {/* Asymmetric 3-Frame Real Website Visual Collage */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    src: "/portfolio/websites/block-a1/hero.webp",
                    title: "Block A1",
                    category: "Custom B2B SaaS Website",
                    caption:
                      "Dark editorial architecture with clear audit booking flow.",
                  })
                }
                aria-label="Inspect Block A1 website"
                className="sm:col-span-7 rounded-[16px] overflow-hidden border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/portfolio/websites/block-a1/hero.webp"
                  alt="Block A1 custom website build"
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-left-top block transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: "/portfolio/websites/the-ladies-room/hero.webp",
                      title: "The Ladies Room / ThomKat",
                      category: "Custom E-Commerce Store",
                      caption:
                        "Editorial boutique storefront built for fast search and filtering.",
                    })
                  }
                  aria-label="Inspect The Ladies Room website"
                  className="rounded-[16px] overflow-hidden border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio/websites/the-ladies-room/hero.webp"
                    alt="The Ladies Room online boutique"
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: "/portfolio/ui-ux/burrowe/1-2400.webp",
                      title: "Burrowe",
                      category: "Studio concept, website design",
                      caption:
                        "Home page for a camper trailer workshop, with the product as the hero.",
                      landscape: true,
                    })
                  }
                  aria-label="View the Burrowe home page design"
                  className="rounded-[16px] overflow-hidden border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio/ui-ux/burrowe/1-1200.webp"
                    alt="Burrowe camper trailer home page design"
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. CHAPTER 02 · MOBILE APPS (DEEP FOREST GREEN + 3-PHONE FAN)     */}
      {/* ================================================================= */}
      <section
        id="mobile-apps"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white scroll-mt-24 cv-auto"
        aria-labelledby="ch-apps-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal className="lg:col-span-7 order-2 lg:order-1">
            <MobileAppPhoneFan
              onInspect={setLightboxItem}
              surface="dark-inset"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-5 order-1 lg:order-2">
            <div className="font-mono text-xs text-[#ffad9b] mb-2.5">
              02 · Core Service
            </div>
            <h2
              id="ch-apps-heading"
              className="section-display text-3xl sm:text-[2.75rem] leading-[1.08] text-white mb-3.5"
            >
              Mobile app design &amp; development
            </h2>
            <p className="text-[15.5px] text-[#d4e6e1] font-sans leading-relaxed max-w-[40ch] mb-5">
              Tap through a real phone prototype in 2 weeks. Ship one smooth
              codebase to Apple App Store and Google Play.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {["Clickable Prototype", "iOS & Android", "Store Launch"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#064a40] border border-[#195d52] text-white text-xs font-sans font-medium"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <InteractiveButton
              href="/services/mobile-apps"
              effect="roll"
              variant="light"
              size="md"
            >
              Explore mobile apps
            </InteractiveButton>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. CHAPTER 03 · SEO & AI SEARCH (GEO) + KINETIC CITATION DIAGRAM  */}
      {/* ================================================================= */}
      <section
        id="seo-growth"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#eeece7] scroll-mt-24 cv-auto"
        aria-labelledby="ch-seo-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal className="lg:col-span-5">
            <div className="font-mono text-xs text-coral-ink mb-2.5">
              03 · Core Service
            </div>
            <h2
              id="ch-seo-heading"
              className="section-display text-3xl sm:text-[2.75rem] leading-[1.08] text-[#17171c] mb-3.5"
            >
              SEO &amp; AI search (GEO)
            </h2>
            <p className="text-[15.5px] text-[#616161] font-sans leading-relaxed max-w-[40ch] mb-5">
              Rank on Google and local maps while getting cited inside ChatGPT,
              Perplexity, Microsoft Copilot, and AI Overviews.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {["Google Search", "Local Maps", "ChatGPT & Copilot (GEO)"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#eeece7] text-[#17171c] text-xs font-sans font-medium"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <InteractiveButton
              href="/services/seo"
              effect="roll"
              variant="primary"
              size="md"
            >
              Explore SEO &amp; AI search
            </InteractiveButton>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <SeoGeoCitationStage onInspect={setLightboxItem} />
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. GROWTH SERVICES VISUAL GALLERY (SEPARATE · AFTER LAUNCH)       */}
      {/* ================================================================= */}
      <section
        id="growth-services"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-b border-[#d9d9dd] scroll-mt-24 cv-auto"
        aria-labelledby="services-growth-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <div className="font-mono text-xs text-coral-ink mb-2">
                After Launch · Growth Services
              </div>
              <h2
                id="services-growth-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c]"
              >
                Keep growing once you go live
              </h2>
            </div>
            <p className="text-sm text-[#616161] font-sans max-w-sm">
              Optional post-launch services that support your website, app, and
              SEO. Each one is quoted per project.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GROWTH_VISUAL_CARDS.map((card) => (
              <Link
                key={card.slug}
                href={`/services/${card.slug}`}
                prefetch={false}
                onClick={() => playNavTap()}
                className="group rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] overflow-hidden flex flex-col transition-[border-color,transform] duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                <div className="relative aspect-[16/10] bg-[#17171c] overflow-hidden border-b border-[#eeece7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.src}
                    alt={card.alt}
                    width={card.width}
                    height={card.height}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover block transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] ${
                      card.slug === "paid-ads" ? "object-[24%_100%]" : ""
                    }`}
                  />
                  {card.isVideo && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto size-11 rounded-full bg-[#ff7759] text-[#17171c] flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                    >
                      <Play size={16} fill="currentColor" className="ml-0.5" />
                    </span>
                  )}
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <h3 className="font-display text-lg text-[#17171c] leading-snug group-hover:text-[#003c33] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#616161] font-sans mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#eeece7] flex items-center justify-between text-[11.5px] font-sans">
                    <span className="font-mono text-[11px] text-[#003c33]">
                      {card.metric}
                    </span>
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="text-[#17171c] transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AI SERVICES */}
      <section
        id="ai-services"
        className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#d9d9dd] scroll-mt-24 cv-auto"
        aria-labelledby="services-ai-heading"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <ScrollReveal className="lg:col-span-5">
            <div className="font-mono text-xs text-coral-ink mb-2">
              AI Services
            </div>
            <h2
              id="services-ai-heading"
              className="section-display text-3xl sm:text-5xl text-[#17171c]"
            >
              Hand over the repeat work
            </h2>
            <ul className="my-7 border-t border-[#d9d9dd]">
              {AI_SERVICES.map((service) => (
                <li key={service.id} className="border-b border-[#d9d9dd]">
                  <Link
                    href={`${AI_PAGE_HREF}#${service.id}`}
                    prefetch={false}
                    onClick={() => playNavTap()}
                    className="group flex items-center justify-between gap-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                  >
                    <span>
                      <span className="block font-display text-lg leading-snug text-[#17171c] group-hover:text-[#003c33] transition-colors">
                        {service.title}
                      </span>
                      <span className="block text-sm text-[#616161]">
                        {service.navDesc}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-[#17171c] transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <InteractiveButton
              href={AI_PAGE_HREF}
              effect="roll"
              variant="primary"
              size="md"
            >
              Explore AI services
            </InteractiveButton>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <Link
              href={`${AI_PAGE_HREF}#products`}
              prefetch={false}
              onClick={() => playNavTap()}
              className="group block rounded-[22px] bg-[#003c33] p-5 sm:p-9 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-2"
            >
              <span className="block font-display text-2xl sm:text-3xl leading-tight tracking-[-0.02em]">
                12 business products, live to try
              </span>
              <span className="block mt-2 mb-7 text-sm sm:text-[15px] leading-relaxed text-[#d9ebe6]">
                CRM, ERP, HR, booking, clinic, school, property and more. Pick
                one and make it yours.
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ai/products/crm-900.webp"
                srcSet="/ai/products/crm-900.webp 900w, /ai/products/crm.webp 1800w"
                sizes="(min-width: 1024px) 700px, 100vw"
                alt="CRM dashboard with sample data"
                width={900}
                height={563}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto rounded-[12px] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
              />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </>
  );
}
