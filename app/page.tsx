import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  ShieldCheck,
  TrendingUp,
  Clock,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import HeroGallery from "@/components/HeroGallery";
import ProposalDialog from "@/components/ProposalDialog";
import PackagesShowcase from "@/components/PackagesShowcase";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import GrowthServicesSection from "@/components/GrowthServicesSection";
import PortfolioBookshelf from "@/components/PortfolioBookshelf";
import PreFooterCta from "@/components/PreFooterCta";
import ClientReviews from "@/components/ClientReviews";
import MobileSpeedProof from "@/components/MobileSpeedProof";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceIndexList, { type ServiceIndexItem } from "@/components/ServiceIndexList";
import { projects } from "@/lib/projects";
import { HOME_SHELF_SLUGS } from "@/lib/portfolio";
import {
  HeroEntrance,
  ScrollReveal,
  SplitHeadlineReveal,
  ScrollScaleBand,
  MagneticWrap,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Custom Websites, WordPress, Shopify & Mobile Apps | Creative Realm Designs",
  description:
    "We design and build fast custom websites, easy-to-edit WordPress, Shopify & Wix sites, and iOS & Android mobile apps that rank on Google and bring in more customers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Custom Websites, WordPress, Shopify & Mobile Apps | Creative Realm Designs",
    description:
      "We design and build fast custom websites, easy-to-edit WordPress, Shopify & Wix sites, and iOS & Android mobile apps that rank on Google and bring in more customers.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/clean-design.png",
        width: 1200,
        height: 630,
        alt: "Creative Realm Designs - Fast Websites, Online Stores & Mobile Apps",
      },
    ],
  },
};

const homeFaqs = [
  {
    q: "How much does a website or mobile app cost?",
    a: "As a guideline (not fixed pricing), custom websites and WordPress, Shopify, or Wix sites start around $300, with full growth sites and online stores around $1,200 and larger custom builds at $2,500+. Mobile app design starts around $700, full iPhone & Android apps around $2,000, and advanced products at $4,000+. Every quote is tailored to your exact scope.",
  },
  {
    q: "Should I pick WordPress, Shopify, Wix or a custom website?",
    a: "Pick Shopify for an online store, or WordPress or Wix if you want a familiar editor to update pages yourself. Pick a Custom Website if you want maximum speed, unique features, and zero monthly builder fees. We'll recommend the honest best fit on your free call.",
  },
  {
    q: "How long does it take to launch?",
    a: "WordPress and Wix websites usually launch in 1 to 2 weeks, while Shopify stores and custom websites take 2 to 5 weeks. Mobile app designs finish in 2 to 3 weeks, and full iPhone & Android apps launch in 5 to 8 weeks with weekly previews.",
  },
  {
    q: "Will I fully own my website, store, or app?",
    a: "Yes, 100%. Once complete, you own your domain, design files, code, and full admin logins for WordPress, Shopify, Wix, and app store accounts with zero lock-in.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const coreServices: ServiceIndexItem[] = [
  {
    title: "Custom websites",
    priceKey: "service-web-development",
    desc: "Hand-coded sites built around your brand so pages open in under a second with zero monthly builder fees.",
    href: "/services/websites",
    cta: "Explore Websites",
  },
  {
    title: "WordPress, Shopify & Wix",
    priceKey: "service-cms-website-design",
    desc: "Custom-branded stores and business sites your team can edit easily, delivered with short walkthrough videos.",
    href: "/services/websites",
    cta: "Explore Website Builds",
  },
  {
    title: "iOS & Android apps",
    priceKey: "service-mobile-app-design",
    desc: "Clickable phone prototypes before code, followed by full engineering and App Store / Google Play launch.",
    href: "/services/mobile-apps",
    cta: "Explore Mobile Apps",
  },
  {
    title: "SEO & AI search (GEO)",
    priceKey: "service-seo-services",
    desc: "Google Search, local maps, and AI citation optimization so buyers find you on Google, ChatGPT, and Copilot.",
    href: "/services/seo",
    cta: "Explore SEO & AI Search",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Hero: headline, two actions, then our work on a curved 3D wall */}
      <section
        className="relative text-center px-4 sm:px-10 md:px-20 overflow-hidden pt-12 pb-14 sm:pt-14 sm:pb-20 bg-white"
        aria-labelledby="hero-title"
      >
        <HeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-4xl min-w-0">
          <SplitHeadlineReveal
            id="hero-title"
            as="h1"
            className="hero-display text-[2.65rem] sm:text-6xl md:text-[4.5rem] lg:text-[5.25rem] text-[#17171c] tracking-[-0.035em] leading-[1.03] mb-6"
            lines={[
              { text: "Websites & apps" },
              { text: "built to rank fast", className: "text-[#ff7759]" },
              { text: "and win clients." },
            ]}
          />

          <HeroEntrance delay={0.2} y={10}>
            <p className="text-base sm:text-[17px] text-[#616161] max-w-[490px] mx-auto mb-7 sm:mb-8 font-normal leading-[1.5] font-sans">
              Custom websites, Shopify &amp; WordPress stores, and iOS &amp;
              Android apps engineered to open in under a second and bring in
              booked client calls.
            </p>
          </HeroEntrance>

          {/* Dual High-Craft CTA Row: Primary Pill + Interactive 15-Min Call Pill */}
          <HeroEntrance
            delay={0.26}
            y={12}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <MagneticWrap className="w-full sm:w-auto max-w-[320px]">
              <Link
                href="/portfolio"
                prefetch={false}
                className="inline-flex items-center justify-center w-full sm:w-auto h-[56px] px-8 rounded-full bg-[#17171c] text-white text-[15px] font-medium font-sans hover:bg-black hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(23,23,28,0.14)] active:scale-[0.97] transition-[background-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                Explore portfolio
              </Link>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto max-w-[320px]">
              <ProposalDialog>
                <button
                  type="button"
                  aria-label="Book a free call, takes 15 minutes"
                  className="group inline-flex items-center justify-center sm:justify-start gap-3 w-full sm:w-auto h-[56px] pl-2 pr-6 rounded-full bg-white border-[4px] border-[#f4f3ef] ring-1 ring-[#d9d9dd] hover:ring-[#17171c] hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(23,23,28,0.08)] active:scale-[0.97] transition-[transform,box-shadow] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <span
                    className="size-10 rounded-full bg-[#17171c] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 256 256"
                      className="size-5"
                      fill="none"
                    >
                      <path
                        fill="#ffffff"
                        fillRule="evenodd"
                        d="M 60 36 H 154 C 182.72 36 206 59.28 206 88 C 206 112.5 188.9 133.05 165.81 140 H 80 V 184 H 124 V 220 H 60 A 16 16 0 0 1 44 204 V 52 A 16 16 0 0 1 60 36 Z M 80 72 V 104 H 154 C 162.84 104 170 96.84 170 88 C 170 79.16 162.84 72 154 72 Z"
                      />
                      <path
                        fill="#ff7759"
                        d="M 165.81 140 L 212 220 H 165.81 L 119.62 140 Z"
                      />
                    </svg>
                  </span>
                  <span className="flex flex-col items-start text-left leading-tight">
                    <span className="text-[14px] font-semibold text-[#17171c] font-sans">
                      Book a free call
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#616161] font-sans mt-0.5">
                      <span
                        className="size-2 rounded-full bg-[#003c33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Takes 15 minutes</span>
                    </span>
                  </span>
                </button>
              </ProposalDialog>
            </MagneticWrap>
          </HeroEntrance>

        </div>

        {/* Edge to edge: cancels the section's side padding */}
        <HeroEntrance
          delay={0.32}
          y={16}
          className="relative z-10 mt-8 sm:mt-6 -mx-4 sm:-mx-10 md:-mx-20"
        >
          <HeroGallery />
        </HeroEntrance>

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* High-Contrast Trust Strip (#616161 text + #212121 icons) */}
          <HeroEntrance delay={0.4} y={10}>
            <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#d9d9dd] grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <Gauge
                className="text-[#212121] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Under-1s Load
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <TrendingUp
                className="text-[#212121] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Ranks on Google
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <ShieldCheck
                className="text-[#212121] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                100% Ownership
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <Clock
                className="text-[#212121] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Fixed Timelines
              </span>
            </div>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* 2. What We Build — Editorial Service Index + Soft Stone Speed Proof */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#d9d9dd] cv-auto"
        aria-labelledby="disciplines-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end mb-8 sm:mb-12">
            <div className="md:col-span-7">
              <span className="mono-label text-coral-ink mb-2.5 block">
                Core services
              </span>
              <h2
                id="disciplines-heading"
                className="section-display text-3xl sm:text-5xl text-[#212121]"
              >
                What we build
              </h2>
            </div>
            <p className="md:col-span-5 md:text-right text-[#616161] font-sans text-base sm:text-lg leading-relaxed">
              Everything you need to win customers online.
            </p>
          </ScrollReveal>

          <div className="mb-14">
            <ServiceIndexList items={coreServices} />
          </div>

          {/* Animated Mobile Speed Proof Strip — Soft Stone (#eeece7) 22px Band */}
          <ScrollReveal>
            <MobileSpeedProof />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Portfolio shelf: real work before the pitch */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#d9d9dd] cv-auto"
        aria-labelledby="portfolio-teaser-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 gap-6">
            <div className="max-w-xl">
              <span className="mono-label text-coral-ink mb-2.5 block">
                Selected Portfolio
              </span>
              <h2
                id="portfolio-teaser-heading"
                className="section-display text-3xl sm:text-5xl text-[#212121]"
              >
                Explore our portfolio shelf
              </h2>
            </div>
            <Link
              href="/portfolio"
              prefetch={false}
              className="btn-pill-outline shrink-0 whitespace-nowrap text-xs px-6 py-2.5 min-h-[44px] group flex items-center gap-2 font-medium"
              aria-label="View full portfolio"
            >
              <span>View full portfolio</span>
              <ArrowRight size={13} className="cr-arrow-nudge" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ScrollReveal>
            <PortfolioBookshelf
              items={HOME_SHELF_SLUGS.map(
                (slug) => projects.find((p) => p.slug === slug)!
              ).filter(Boolean)}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Dedicated Growth Services Section (Secondary — Right After Core, Above Packages) */}
      <GrowthServicesSection />

      {/* 5. How It Works + Transparent Pricing in Deep Green Band (#003c33) */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white cv-auto"
        aria-labelledby="milestones-heading"
      >
        <div className="max-w-7xl mx-auto">
          <DeliveryProcessSteps
            headingId="milestones-heading"
            eyebrow="How We Work"
            heading="From first call to live launch in three simple steps"
            description="No guesswork and no surprise bills. You review working progress every week until launch."
            className="!p-0 !border-0 !rounded-none"
          >
            {/* Flat White Pricing Container Inside Deep Green Band */}
            <ScrollScaleBand>
            <div
              className="px-4 py-8 sm:p-10 rounded-[22px] bg-white text-[#212121] border border-[#195d52]"
              aria-labelledby="pricing-heading"
            >
              <div className="text-center mb-8">
                <span className="mono-label text-coral-ink mb-2 block">
                  Transparent Pricing
                </span>
                <h3
                  id="pricing-heading"
                  className="section-heading text-2xl sm:text-4xl text-[#212121] mb-2"
                >
                  Clear starting prices, tailored to your goals
                </h3>
                <p className="text-[#616161] font-sans text-sm max-w-xl mx-auto">
                  Starting prices for websites, stores, apps, and SEO, shown in
                  your local currency.
                </p>
              </div>

              <PackagesShowcase
                initialCategory="custom-web"
                showComparison={false}
                compactDeliverables={true}
                showCategoryHeader={false}
                comparisonLinkLabelClassName="text-[#212121]"
              />

              <div className="mt-8 pt-6 border-t border-[#d9d9dd] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-sans text-[#616161]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Clear milestones
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  100% code &amp; asset ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Weekly visual previews
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Post-launch support
                </span>
              </div>
            </div>
            </ScrollScaleBand>
          </DeliveryProcessSteps>
        </div>
      </section>

      {/* 6. Client reviews, right after pricing */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#d9d9dd] cv-auto"
        aria-labelledby="reviews-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="mono-label text-coral-ink mb-2 block">
                Client Reviews
              </span>
              <h2 id="reviews-heading" className="section-heading text-3xl sm:text-5xl text-[#212121]">
                What our clients say
              </h2>
            </div>
            <ClientReviews />
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Top 4 FAQs */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-8 sm:mb-12">
            <span className="mono-label text-coral-ink mb-2 block">
              Quick Answers
            </span>
            <h2
              id="home-faq-heading"
              className="section-heading text-3xl sm:text-5xl text-[#212121]"
            >
              Common questions before getting started
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <FaqAccordion items={homeFaqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Unified Deep Green Pre-Footer CTA */}
      <PreFooterCta
        headingId="cta-heading"
        eyebrow="Start Your Project"
        headlineStart="Ready for a website or app "
        headlineAccent="that brings in more customers?"
        description="Book a free call. We'll listen to your goals and map out the clearest, fastest path to launch with a clear, tailored quote."
        secondaryHref="/packages"
        secondaryLabel="Compare all packages"
      />
    </div>
  );
}
