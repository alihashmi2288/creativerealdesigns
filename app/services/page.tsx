import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Cpu,
  Clock,
  Plus,
  Search,
  MapPin,
  TrendingUp,
} from "lucide-react";
import {
  servicesData,
  cmsPlatforms,
  architectureComparisonRows,
} from "@/lib/services";
import ProposalDialog from "@/components/ProposalDialog";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import PreFooterCta from "@/components/PreFooterCta";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { RegionalPrice, LocalizedPriceText } from "@/components/RegionalPrice";
import { CMS_PLATFORM_ID_TO_PRICE_KEY } from "@/src/config/regionalPricing";

export const metadata: Metadata = {
  title: "Websites, WordPress, Shopify, Wix & Mobile App Services",
  description:
    "Fast custom websites, WordPress, Shopify & Wix builds, iPhone & Android mobile app design and development, and Google SEO built to bring in more customers.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title:
      "Websites, WordPress, Shopify, Wix & Mobile App Services | Creative Realm Designs",
    description:
      "Fast custom websites, WordPress, Shopify & Wix builds, iPhone & Android mobile app design and development, and Google SEO built to bring in more customers.",
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Websites, WordPress, Shopify, Wix & Mobile App Services | Creative Realm Designs",
    description:
      "Fast custom websites, WordPress, Shopify & Wix builds, iPhone & Android mobile app design and development, and Google SEO built to bring in more customers.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export default function ServicesPage() {
  const serviceFaqs = [
    {
      q: "Should I pick WordPress / Shopify / Wix or a Custom Website?",
      a: "Pick Shopify for an online store, or WordPress or Wix if your team wants a familiar editor for frequent updates (starting around $300, Shopify stores around $1,200). Pick a Custom Website ($300, $1,200, or $2,500+ guideline ranges) if you want under-1-second speed, custom tools, and zero monthly builder fees.",
    },
    {
      q: "Can I hire you just for Mobile App Design, or for the full app build too?",
      a: "Both. Our Mobile App Design Sprint ($700) delivers complete iPhone & Android screens plus a clickable phone prototype in 2 to 3 weeks. If you want a ready-to-download app on the Apple App Store and Google Play, our MVP Build ($2,000) and Full-Scale Product ($4,000+) cover design, build, and launch.",
    },
    {
      q: "How long does it take to launch?",
      a: "WordPress and Wix websites usually launch in 1 to 2 weeks, while Shopify stores and custom websites take 2 to 5 weeks. Mobile app designs finish in 2 to 3 weeks, and full iPhone & Android apps launch in 5 to 8 weeks with weekly previews.",
    },
    {
      q: "Will I own 100% of my website, store, or mobile app?",
      a: "Yes—100%. Once complete, you receive full ownership of your domain, design files, code, and admin logins for WordPress, Shopify, Wix, and app store accounts with zero lock-in.",
    },
  ];

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creative Realm Designs Core Services",
    description:
      "Fast custom websites, WordPress, Shopify & Wix builds, iPhone & Android mobile app design and development, and Google SEO services.",
    itemListElement: servicesData.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.desc,
        serviceType: service.subtitle,
        provider: {
          "@type": "ProfessionalService",
          name: "Creative Realm Designs",
          url: baseUrl,
        },
        areaServed: "Worldwide",
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: serviceFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([servicesSchema, faqSchema]),
        }}
      />

      <div className="bg-white">
        {/* 1. Pure White Services Hero */}
        <section className="py-20 px-4 sm:px-10 md:px-20 bg-white">
          <div className="max-w-5xl mx-auto text-center">
            <HeroEntrance delay={0} y={10}>
              <span className="mono-label text-[#ff7759] mb-4 block">
                Websites · WordPress, Shopify &amp; Wix · Mobile Apps · Google SEO
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.05} y={14}>
              <h1 className="product-display text-[2.25rem] sm:text-6xl md:text-[4.5rem] text-[#212121] mb-6">
                Websites, Online Stores &amp;{" "}
                <span className="text-[#ff7759]">Mobile Apps</span> Built to Win
                Customers
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.1} y={12}>
              <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed mb-8">
                From fast custom websites and easy-to-edit WordPress, Shopify, and
                Wix builds to iPhone &amp; Android mobile apps, every engagement is
                engineered to convert visitors into paying customers.
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.15} y={12} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <ProposalDialog>
                <button
                  type="button"
                  className="btn-primary w-full sm:w-auto text-sm px-8 py-3 font-medium cursor-pointer"
                >
                  Book a Free Strategy Call
                </button>
              </ProposalDialog>
              <Link
                href="/packages"
                prefetch={false}
                className="btn-secondary group text-sm inline-flex items-center gap-1.5"
              >
                <span>Compare Packages &amp; Pricing</span>
                <ArrowRight size={14} className="cr-arrow-nudge" aria-hidden="true" />
              </Link>
            </HeroEntrance>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <a
                href="#cms-platforms"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d9d9dd] bg-white hover:border-[#17171c] hover:bg-[#eeece7] text-xs font-mono uppercase tracking-[0.02em] text-[#212121] transition-colors"
              >
                <span>WordPress, Shopify &amp; Wix</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#mobile-apps"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d9d9dd] bg-white hover:border-[#17171c] hover:bg-[#eeece7] text-xs font-mono uppercase tracking-[0.02em] text-[#212121] transition-colors"
              >
                <span>Mobile Apps</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#seo-growth"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d9d9dd] bg-white hover:border-[#17171c] hover:bg-[#eeece7] text-xs font-mono uppercase tracking-[0.02em] text-[#212121] transition-colors"
              >
                <span>SEO &amp; Growth</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#comparison"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d9d9dd] bg-white hover:border-[#17171c] hover:bg-[#eeece7] text-xs font-mono uppercase tracking-[0.02em] text-[#212121] transition-colors"
              >
                <span>CMS vs. Custom</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Soft Stone Band (#eeece7): WordPress, Shopify, Wix & More */}
        <section
          id="cms-platforms"
          className="py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24 cv-auto"
          aria-labelledby="cms-platforms-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Easy-to-Edit Website Platforms
                </span>
                <h2
                  id="cms-platforms-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121] mb-3"
                >
                  WordPress, Shopify, Wix &amp; More
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  Custom-designed websites and online stores built on platforms
                  your team can update anytime—clean, fast, and easy to manage.
                </p>
              </div>
              <Link
                href="/packages?category=cms"
                className="btn-pill-outline bg-white text-xs px-5 py-2.5 min-h-[44px] whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Compare Platform Pricing</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {cmsPlatforms.map((platform) => (
                <div
                  key={platform.id}
                  id={platform.id}
                  className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors flex flex-col justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                      <div className="min-w-0">
                        <span className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.02em] text-[#212121] bg-white border border-[#ffad9b] px-2.5 py-0.5 rounded-[8px] mb-2">
                          {platform.badge}
                        </span>
                        <h3 className="card-heading text-2xl sm:text-[26px] text-[#212121]">
                          {platform.name}
                        </h3>
                      </div>
                      <div className="sm:text-right font-mono tabular-nums flex flex-wrap items-baseline justify-between sm:block gap-x-3 gap-y-0.5 sm:shrink-0 pt-1 sm:pt-0">
                        <div className="text-base sm:text-lg font-medium text-[#212121]">
                          {CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id] ? (
                            <RegionalPrice
                              priceKey={CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id]}
                              prefix="From "
                            />
                          ) : (
                            <>From {platform.startingPrice}</>
                          )}
                        </div>
                        <div className="text-[11px] text-[#616161] flex items-center sm:justify-end gap-1">
                          <Clock size={11} aria-hidden="true" />
                          <span>{platform.turnaround}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#616161] text-sm font-sans leading-relaxed mb-5 line-clamp-2">
                      {platform.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[#d9d9dd] mb-6">
                      {platform.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#212121] font-sans"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-[#003c33] flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProposalDialog defaultPackage={platform.proposalValue}>
                    <button
                      type="button"
                      aria-label={`Request proposal for ${platform.name}`}
                      className="btn-pill-outline w-full justify-between min-h-[44px] py-2.5 px-5 text-xs font-medium cursor-pointer group"
                    >
                      <span>Book a Free Strategy Call</span>
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                  </ProposalDialog>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Deep Green Band (#003c33): Mobile App Design & Full Development */}
        <section
          id="mobile-apps"
          className="py-20 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white scroll-mt-24 cv-auto"
          aria-labelledby="mobile-apps-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="mono-label text-[#ffad9b] mb-3 block">
                  iPhone &amp; Android Apps
                </span>
                <h2
                  id="mobile-apps-heading"
                  className="section-display text-3xl sm:text-5xl md:text-[3.5rem] text-white mb-4"
                >
                  Mobile App Design &amp; Full Development
                </h2>
                <p className="text-white/80 text-base sm:text-lg font-sans leading-relaxed">
                  Start with a clickable phone prototype to validate your idea,
                  or partner with us end-to-end through Apple App Store and
                  Google Play launch.
                </p>
              </div>
              <Link
                href="/packages?category=mobile"
                className="btn-white-pill text-xs px-6 py-3 min-h-[44px] whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Compare Mobile App Pricing</span>
                <ArrowRight size={14} className="ml-1.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Mobile App Design Card */}
              <div className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-[#064a40] border border-[#195d52] hover:border-white/40 transition-colors flex flex-col justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                    <div className="size-11 rounded-[8px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-white shrink-0">
                      <Smartphone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums ml-auto">
                      <div className="text-xl sm:text-2xl font-normal font-display text-white">
                        <RegionalPrice priceKey="pkg-mobile-ui-ux" prefix="From " />
                      </div>
                      <div className="text-xs text-white/70">2–3 Weeks</div>
                    </div>
                  </div>

                  <span className="mono-label text-[#ffad9b] block mb-2">
                    01. Design &amp; Clickable Prototype
                  </span>
                  <h3 className="card-heading text-2xl sm:text-[30px] text-white mb-3">
                    Mobile App UI/UX Design
                  </h3>
                  <p className="text-white/80 text-sm sm:text-base font-sans leading-relaxed mb-6 line-clamp-2">
                    Test every screen with real users and investors on your phone
                    before spending a dollar on engineering.
                  </p>

                  <ul className="space-y-3 pt-5 border-t border-[#195d52] mb-8">
                    {[
                      "Complete user flow & up to 25 custom app screens",
                      "Clickable prototype testable on your own phone",
                      "Developer-ready design system & App Store graphics",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-white flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ProposalDialog defaultPackage="App UI/UX Design Sprint ($700)">
                  <button
                    type="button"
                    className="btn-white-pill w-full justify-between min-h-[44px] px-6 text-xs font-medium cursor-pointer"
                  >
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>

              {/* Mobile App Development Card */}
              <div className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-[#064a40] border border-[#195d52] hover:border-white/40 transition-colors flex flex-col justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                    <div className="size-11 rounded-[8px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-white shrink-0">
                      <Cpu className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums ml-auto">
                      <div className="text-xl sm:text-2xl font-normal font-display text-white">
                        <RegionalPrice priceKey="pkg-mobile-mvp-build" prefix="From " />
                      </div>
                      <div className="text-xs text-white/70">5–12 Weeks</div>
                    </div>
                  </div>

                  <span className="mono-label text-[#ffad9b] block mb-2">
                    02. Full iPhone &amp; Android Build
                  </span>
                  <h3 className="card-heading text-2xl sm:text-[30px] text-white mb-3">
                    Mobile App Development
                  </h3>
                  <p className="text-white/80 text-sm sm:text-base font-sans leading-relaxed mb-6 line-clamp-2">
                    End-to-end iPhone and Android builds covering accounts,
                    payments, alerts, and full App Store &amp; Google Play launch.
                  </p>

                  <ul className="space-y-3 pt-5 border-t border-[#195d52] mb-8">
                    {[
                      "One smooth app engineered for both iPhone & Android",
                      "User logins, push notifications, payments & bookings",
                      "Full Apple App Store & Google Play launch submission",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-white flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ProposalDialog defaultPackage="MVP Mobile App Build ($2,000)">
                  <button
                    type="button"
                    className="btn-white-pill w-full justify-between min-h-[44px] px-6 text-xs font-medium cursor-pointer"
                  >
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Soft Stone Band (#eeece7): Dedicated Google SEO & Organic Growth Section */}
        <section
          id="seo-growth"
          className="py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-b border-[#d9d9dd] scroll-mt-24 cv-auto"
          aria-labelledby="seo-growth-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Organic Search Visibility
                </span>
                <h2
                  id="seo-growth-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121] mb-3"
                >
                  Google SEO &amp; Organic Growth
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  Rank ahead of local and national competitors when high-intent
                  buyers search Google—backed by clean technical foundations,
                  fast mobile speed, and conversion-focused pages.
                </p>
              </div>
              <Link
                href="/packages?category=seo"
                className="btn-pill-outline bg-white text-xs px-5 py-2.5 min-h-[44px] whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Compare SEO Packages</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  number: "01. Foundation",
                  title: "Technical & Speed SEO",
                  icon: Search,
                  proposalValue: "Local SEO Foundation ($350/mo)",
                  desc: "Clean crawlable architecture, Core Web Vitals speed tuning, and rich schema markup so Google indexes and rewards every page.",
                  bullets: [
                    "Core Web Vitals & mobile speed optimization",
                    "Clean site structure, XML sitemaps & crawl fixes",
                    "Schema.org rich snippet markup for services & FAQs",
                  ],
                },
                {
                  number: "02. Regional Demand",
                  title: "Local & Service SEO",
                  icon: MapPin,
                  proposalValue: "Local SEO Foundation ($350/mo)",
                  desc: "Capture high-intent local buyers searching in your service areas across Google Maps and organic search results.",
                  bullets: [
                    "Google Business Profile setup & local map ranking",
                    "High-intent local buyer keyword & area mapping",
                    "Dedicated local landing pages & citation alignment",
                  ],
                },
                {
                  number: "03. Compounding Leads",
                  title: "On-Page & Conversion SEO",
                  icon: TrendingUp,
                  proposalValue: "Growth SEO Retainer ($750/mo)",
                  desc: "Service and collection page optimization crafted to turn qualified organic search traffic into booked calls and orders.",
                  bullets: [
                    "High-intent service & e-commerce collection copy",
                    "Competitor keyword gap & content blueprints",
                    "Clear calls-to-action & organic inquiry tracking",
                  ],
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="size-11 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#003c33] mb-5">
                      <pillar.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#ff7759] block mb-1.5">
                      {pillar.number}
                    </span>
                    <h3 className="card-heading text-2xl text-[#212121] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed mb-5">
                      {pillar.desc}
                    </p>
                    <ul className="space-y-2.5 pt-4 border-t border-[#d9d9dd] mb-6">
                      {pillar.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#212121] font-sans"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-[#003c33] flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProposalDialog defaultPackage={pillar.proposalValue}>
                    <button
                      type="button"
                      className="btn-pill-outline w-full justify-between min-h-[44px] py-2.5 px-5 text-xs font-medium cursor-pointer group"
                    >
                      <span>Book a Free Strategy Call</span>
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                  </ProposalDialog>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Side-by-Side Comparison Table (Cohere Research Table) + Compact Pricing CTA Banner */}
        <section
          id="comparison"
          className="py-20 px-4 sm:px-10 md:px-20 bg-white scroll-mt-24 cv-auto"
          aria-labelledby="comparison-table-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Honest Side-by-Side Guide
              </span>
              <h2
                id="comparison-table-heading"
                className="section-heading text-3xl sm:text-5xl text-[#212121]"
              >
                WordPress / Shopify / Wix vs. Custom Websites
              </h2>
              <p className="text-[#616161] text-sm sm:text-base font-sans max-w-2xl mx-auto mt-3">
                We build both—here is a clear, honest look at how each option
                compares so you can pick the right fit for your business.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[8px] border border-[#d9d9dd] bg-white mb-14">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
                    <th
                      scope="col"
                      className="p-4 sm:p-5 font-mono text-xs uppercase tracking-[0.02em] font-medium text-[#212121] w-[20%]"
                    >
                      What Matters
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#616161] w-[24%] border-l border-[#d9d9dd]"
                    >
                      Generic Templates
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 font-mono text-xs uppercase tracking-[0.02em] font-medium text-white w-[28%] bg-[#17171c] border-l border-[#2b2b33]"
                    >
                      WordPress, Shopify &amp; Wix
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 font-mono text-xs uppercase tracking-[0.02em] font-medium text-white w-[28%] bg-[#003c33] border-l border-[#195d52]"
                    >
                      Custom Websites
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d9d9dd] text-sm">
                  {architectureComparisonRows.map((row) => (
                    <tr
                      key={row.metric}
                      className="hover:bg-[#eeece7]/30 transition-colors"
                    >
                      <th
                        scope="row"
                        className="p-4 font-medium text-[#212121] bg-white"
                      >
                        {row.metric}
                      </th>
                      <td className="p-4 text-[#616161] bg-[#f8f7f5] border-l border-[#d9d9dd]">
                        {row.genericTemplates}
                      </td>
                      <td className="p-4 text-[#212121] bg-white border-l border-[#d9d9dd]">
                        <LocalizedPriceText text={row.managedCms} />
                      </td>
                      <td className="p-4 text-[#003c33] font-medium bg-white border-l border-[#003c33]/30">
                        <LocalizedPriceText text={row.customCode} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Compact High-Impact Pricing Banner — Soft Stone (#eeece7) 22px Band */}
            <div className="p-6 sm:p-10 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Guideline Ranges &amp; Local Currency
                </span>
                <h3 className="card-heading text-2xl sm:text-3xl text-[#212121] mb-2">
                  Want a Ballpark Estimate Before We Talk?
                </h3>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  Compare guideline ranges (not fixed prices) across Custom
                  Websites, WordPress/Shopify/Wix, Mobile Apps, and Google
                  SEO—then finalize exact scope and a tailored quote on a quick
                  call or message.
                </p>
              </div>
              <Link
                href="/packages"
                prefetch={false}
                className="btn-primary text-sm px-7 py-3.5 min-h-[48px] whitespace-nowrap shrink-0 inline-flex items-center gap-2"
              >
                <span>View All Packages &amp; Pricing</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Unified 3-Step Delivery Process */}
        <section
          className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="services-process-heading"
        >
          <div className="max-w-7xl mx-auto">
            <DeliveryProcessSteps
              headingId="services-process-heading"
              eyebrow="How It Works"
              heading="From First Call to Live Launch in Three Simple Steps"
              description="Clear milestones, weekly visual previews, and tailored quotes across Custom Websites, WordPress/Shopify/Wix, Mobile Apps, and Google SEO."
            />
          </div>
        </section>

        {/* 6. FAQs */}
        <section
          className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Quick Answers
              </span>
              <h2
                id="faq-heading"
                className="section-heading text-3xl sm:text-5xl text-[#212121]"
              >
                Common Questions About Our Services
              </h2>
            </div>

            <div className="space-y-3.5">
              {serviceFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-[8px] border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors"
                >
                  <summary className="p-5 sm:p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[8px]">
                    <h3 className="text-[#212121] font-medium font-sans text-base sm:text-lg pr-4">
                      {faq.q}
                    </h3>
                    <div
                      className="size-7 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#212121] group-open:bg-[#17171c] group-open:border-[#17171c] group-open:text-white flex items-center justify-center flex-shrink-0 transition-colors"
                      aria-hidden="true"
                    >
                      <Plus className="size-3.5 text-current group-open:rotate-45 transition-transform duration-200" />
                    </div>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#616161] text-sm font-sans leading-relaxed border-t border-[#d9d9dd] pt-4">
                    <LocalizedPriceText text={faq.a} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Unified Deep Green Pre-Footer CTA */}
        <PreFooterCta
          headingId="services-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Not sure which platform fits? "
          headlineAccent="Let's map it out together."
          description="Book a free strategy call. We'll help you choose the best fit—Custom Website, WordPress, Shopify, Wix, Mobile App, or Google SEO—and send a clear, tailored quote."
          secondaryHref="/packages"
          secondaryLabel="Compare All Packages"
        />
      </div>
    </>
  );
}
