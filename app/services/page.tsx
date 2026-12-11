import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Cpu,
  Clock,
} from "lucide-react";
import {
  servicesData,
  cmsPlatforms,
  architectureComparisonRows,
} from "@/lib/services";
import ServicesCatalog from "@/components/ServicesCatalog";
import PackagesShowcase from "@/components/PackagesShowcase";
import ProposalDialog from "@/components/ProposalDialog";
import { RegionalPrice, LocalizedPriceText } from "@/components/RegionalPrice";
import { CMS_PLATFORM_ID_TO_PRICE_KEY } from "@/src/config/regionalPricing";

export const metadata: Metadata = {
  title: "Web, CMS (WordPress, Shopify, Wix) & Mobile App Services",
  description:
    "Custom websites, CMS website design (WordPress, Shopify, Wix, Webflow & more), mobile app UI/UX design, iOS & Android app development, and Google SEO built to win clients.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title:
      "Web, CMS (WordPress, Shopify, Wix) & Mobile App Services | Creative Realm Designs",
    description:
      "Custom websites, CMS website design (WordPress, Shopify, Wix, Webflow & more), mobile app UI/UX design, iOS & Android app development, and Google SEO built to win clients.",
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Web, CMS (WordPress, Shopify, Wix) & Mobile App Services | Creative Realm Designs",
    description:
      "Custom websites, CMS website design (WordPress, Shopify, Wix, Webflow & more), mobile app UI/UX design, iOS & Android app development, and Google SEO built to win clients.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export default function ServicesPage() {
  const serviceFaqs = [
    {
      q: "Which CMS platforms do you design and build websites on?",
      a: "We design and engineer custom websites across WordPress (including WooCommerce), Shopify & Shopify Plus, Wix & Wix Studio, Webflow, Squarespace, Framer, and Headless CMS platforms such as Sanity, Strapi, and Contentful. Every CMS build is custom-designed for your brand with clean performance and easy day-to-day self-editing.",
    },
    {
      q: "How do I decide between a CMS website (WordPress, Shopify, Wix) and a custom-coded website?",
      a: "Choose Shopify for rapid e-commerce operations and inventory management, or WordPress, Wix Studio, or Webflow if your team wants a familiar visual editor for frequent updates on a faster timeline (starting from $500, Growth/Shopify at $1,500, and Enterprise at $3,000+). Choose custom hand-coded development (starting from $500 for Starter, $1,500 for Growth, and $3,000+ for Scale) when sub-800ms load times, custom web portals, or zero mandatory builder subscriptions are top priorities.",
    },
    {
      q: "Do you handle both Mobile App UI/UX Design and full iOS & Android development?",
      a: "Yes. You can engage us for a standalone Mobile App UI/UX Design Sprint ($700) that delivers interactive Figma prototypes and Apple HIG / Material 3 design systems for your developers or investors—or choose our end-to-end MVP Mobile App Build ($2,000) and Full-Scale Mobile Product ($4,000+) tiers covering design, React Native / Flutter or native Swift/Kotlin engineering, backend APIs, and App Store & Google Play submission.",
    },
    {
      q: "What does Google SEO setup include across your custom and CMS builds?",
      a: "Whether we build on custom code, WordPress, Shopify, Wix, or Webflow, we structure semantic heading hierarchies, Schema.org rich markup, clean URL architecture, automated XML sitemaps, Core Web Vitals tuning, and direct Google Search Console verification so high-intent buyers find your business quickly.",
    },
    {
      q: "Do we own 100% of our website, CMS accounts, mobile app code, and Figma files?",
      a: "Yes. You receive full legal ownership of all Figma design systems, custom web and mobile source code, brand assets, and full admin control of your WordPress, Shopify, Wix, or App Store / Google Play developer accounts immediately upon final milestone payment.",
    },
    {
      q: "How long does it take to launch a CMS site, custom website, or mobile app?",
      a: "WordPress, Wix, and Squarespace launches typically take 1 to 2 weeks; Shopify stores and multi-page CMS sites take 2 to 4 weeks; custom hand-coded websites take 2 to 5 weeks. Mobile App UI/UX Design Sprints finish in 2 to 3 weeks, and full iOS & Android MVP mobile apps launch in 5 to 8 weeks with weekly working previews.",
    },
  ];

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creative Realm Designs Core Services",
    description:
      "Custom web design, CMS websites (WordPress, Shopify, Wix & more), mobile app UI/UX design, mobile app development, and Google SEO services.",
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

      <div className="py-12 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16 sm:mb-20 text-center">
            <div>
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
                Websites · CMS Platforms · Mobile Apps · Google SEO
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal font-display text-[#17171c] tracking-tight mb-6 max-w-5xl mx-auto">
                Custom Websites, CMS Platforms &amp; Mobile Apps Built to Convert
              </h1>
              <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed mb-8">
                From sub-second custom websites and tailored WordPress, Shopify,
                and Wix builds to iOS &amp; Android mobile app design and
                development—everything is crafted around measurable business
                growth.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#616161]">
                <a
                  href="#cms-platforms"
                  className="hover:text-[#17171c] underline underline-offset-4 transition-colors"
                >
                  WordPress, Shopify &amp; Wix CMS
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#mobile-apps"
                  className="hover:text-[#17171c] underline underline-offset-4 transition-colors"
                >
                  Mobile App Design &amp; Dev
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#packages-heading"
                  className="hover:text-[#17171c] underline underline-offset-4 transition-colors"
                >
                  Transparent Pricing
                </a>
              </div>
            </div>
          </header>

          {/* Interactive 9-Service Capability Catalog */}
          <section
            aria-labelledby="services-list-heading"
            className="mb-20 sm:mb-28"
          >
            <div className="text-center mb-10">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Full Scope Breakdown
              </span>
              <h2
                id="services-list-heading"
                className="text-3xl sm:text-4xl font-normal font-display text-[#17171c] tracking-tight"
              >
                Nine Specialized Disciplines. One Senior Team.
              </h2>
            </div>

            <ServicesCatalog />
          </section>

          {/* Dedicated CMS Platforms Section: WordPress, Shopify, Wix & Other CMS */}
          <section
            id="cms-platforms"
            className="mb-20 sm:mb-28 p-8 sm:p-12 md:p-14 rounded-[22px] bg-[#eeece7] border border-[#e5e7eb] scroll-mt-28 cv-auto"
            aria-labelledby="cms-platforms-heading"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                  CMS Website Design &amp; Engineering
                </span>
                <h2
                  id="cms-platforms-heading"
                  className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight mb-3"
                >
                  WordPress, Shopify, Wix &amp; Modern CMS Websites
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  Want the freedom to update pages, publish articles, or manage
                  inventory yourself without touching code? We design bespoke
                  brand layouts inside the CMS your business relies on—free of
                  bloated themes and fragile templates.
                </p>
              </div>
              <Link
                href="/packages?category=cms"
                className="btn-pill-outline bg-white text-xs px-5 py-3 min-h-[44px] whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Compare CMS Pricing</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {cmsPlatforms.map((platform) => (
                <div
                  key={platform.id}
                  id={platform.id}
                  className="p-7 sm:p-8 rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="text-[#003c33] font-mono text-xs font-semibold tracking-wider block mb-1">
                          {platform.badge}
                        </span>
                        <h3 className="text-2xl font-bold font-display text-[#17171c] tracking-tight">
                          {platform.name}
                        </h3>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="text-lg font-bold text-[#17171c]">
                          {CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id] ? (
                            <RegionalPrice
                              priceKey={CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id]}
                              prefix="From "
                            />
                          ) : (
                            <>From {platform.startingPrice}</>
                          )}
                        </div>
                        <div className="text-[11px] text-[#75758a] flex items-center justify-end gap-1">
                          <Clock size={11} aria-hidden="true" />
                          <span>{platform.turnaround}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#616161] text-sm font-sans leading-relaxed mb-5">
                      {platform.description}
                    </p>

                    <div className="mb-5 text-xs font-sans text-[#212121]">
                      <span className="font-semibold text-[#17171c]">
                        Best for:{" "}
                      </span>
                      <span className="text-[#616161]">{platform.bestFor}</span>
                    </div>

                    <ul className="space-y-2 pt-4 border-t border-[#e5e7eb] mb-6">
                      {platform.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#212121] font-sans"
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
                      <span>Discuss {platform.name}</span>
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
          </section>

          {/* Dedicated Mobile App Design & Development Band (Dark Navy from DESIGN.md) */}
          <section
            id="mobile-apps"
            className="mb-20 sm:mb-28 p-8 sm:p-12 md:p-14 rounded-[22px] bg-[#071829] text-white scroll-mt-28 cv-auto"
            aria-labelledby="mobile-apps-heading"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="text-[#ffad9b] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                  iOS &amp; Android Product Studio
                </span>
                <h2
                  id="mobile-apps-heading"
                  className="text-3xl sm:text-5xl font-normal font-display text-white tracking-tight mb-3"
                >
                  Mobile App Design &amp; End-to-End Development
                </h2>
                <p className="text-[#d9d9dd] text-sm sm:text-base font-sans leading-relaxed">
                  Turn your mobile product concept into a polished iOS and
                  Android experience users love returning to. Engage us for
                  standalone Figma UI/UX design or complete cross-platform and
                  native app engineering through App Store &amp; Google Play
                  approval.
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
              <div className="p-8 rounded-[16px] bg-[#0d243b] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="size-12 rounded-[8px] bg-white/10 border border-white/15 flex items-center justify-center text-[#ffad9b]">
                      <Smartphone className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div className="text-xl font-bold text-white">
                        <RegionalPrice priceKey="pkg-mobile-ui-ux" prefix="From " />
                      </div>
                      <div className="text-xs text-[#93939f]">2–3 Weeks</div>
                    </div>
                  </div>

                  <span className="text-[#ffad9b] font-mono text-xs tracking-wider block mb-1.5">
                    01. Product UX &amp; Visual Systems
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white tracking-tight mb-3">
                    Mobile App UI/UX Design
                  </h3>
                  <p className="text-[#d9d9dd] text-sm font-sans leading-relaxed mb-6">
                    Validate flows with real users and investors before writing
                    a line of production code. We craft complete iOS &amp;
                    Android journeys in Figma, interactive phone prototypes, and
                    tokenized component libraries following Apple HIG &amp;
                    Material 3.
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-white/10 mb-8">
                    {[
                      "Product discovery, user flows & wireframe blueprints",
                      "Up to 25+ custom iOS & Android screens in Figma",
                      "Interactive clickable prototype testable on smartphones",
                      "Complete component kit, icons & developer handoff specs",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#f0f0f3] font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#ffad9b] flex-shrink-0 mt-0.5"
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
                    <span>Book Mobile App Design Sprint</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>

              {/* Mobile App Development Card */}
              <div className="p-8 rounded-[16px] bg-[#0d243b] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="size-12 rounded-[8px] bg-white/10 border border-white/15 flex items-center justify-center text-[#c3eec0]">
                      <Cpu className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div className="text-xl font-bold text-white">
                        <RegionalPrice priceKey="pkg-mobile-mvp-build" prefix="From " />
                      </div>
                      <div className="text-xs text-[#93939f]">5–12 Weeks</div>
                    </div>
                  </div>

                  <span className="text-[#c3eec0] font-mono text-xs tracking-wider block mb-1.5">
                    02. React Native · Flutter · Swift · Kotlin
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white tracking-tight mb-3">
                    Mobile App Development (iOS &amp; Android)
                  </h3>
                  <p className="text-[#d9d9dd] text-sm font-sans leading-relaxed mb-6">
                    Full-cycle mobile engineering built for responsive 60fps
                    performance, secure authentication, real-time cloud APIs,
                    and smooth App Store &amp; Google Play publication—with 100%
                    source code ownership transferred to you.
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-white/10 mb-8">
                    {[
                      "Single-codebase React Native / Flutter or native Swift & Kotlin",
                      "Secure auth, push notifications, payments & cloud backend",
                      "Real-device QA testing across modern iPhone & Android models",
                      "Full Apple App Store & Google Play Store launch support",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#f0f0f3] font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#c3eec0] flex-shrink-0 mt-0.5"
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
                    <span>Scope Your Mobile App Build</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>
            </div>
          </section>

          {/* Architectural Comparison Table: Generic Templates vs Managed CMS vs Custom Code */}
          <section
            className="mb-20 sm:mb-28 p-8 sm:p-12 rounded-[22px] bg-[#fafaf9] border border-[#e5e7eb] cv-auto"
            aria-labelledby="comparison-table-heading"
          >
            <div className="text-center mb-12">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Honest Architecture Guide
              </span>
              <h2
                id="comparison-table-heading"
                className="text-3xl sm:text-4xl font-normal font-display text-[#17171c] tracking-tight"
              >
                Choosing the Right Build: Managed CMS vs. Custom Code
              </h2>
              <p className="text-[#616161] text-sm sm:text-base font-sans max-w-2xl mx-auto mt-2">
                We build both optimized CMS websites (WordPress, Shopify, Wix,
                Webflow) and hand-coded custom web platforms. Here is how each
                approach compares against off-the-shelf generic templates.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[16px] border border-[#d9d9dd] bg-white">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
                    <th
                      scope="col"
                      className="p-4 sm:p-5 text-xs font-mono uppercase tracking-wider text-[#17171c] w-[22%]"
                    >
                      Dimension
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 text-xs font-mono uppercase tracking-wider text-[#75758a] w-[24%]"
                    >
                      Generic Templates
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 text-xs font-mono uppercase tracking-wider text-[#17171c] w-[27%] bg-white/80 font-bold"
                    >
                      Creative Realm CMS (WP · Shopify · Wix)
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 text-xs font-mono uppercase tracking-wider text-[#003c33] w-[27%] bg-[#edfce9]/60 font-bold"
                    >
                      Creative Realm Custom Code
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] text-xs sm:text-sm">
                  {architectureComparisonRows.map((row) => (
                    <tr key={row.metric}>
                      <th
                        scope="row"
                        className="p-4 font-semibold text-[#17171c]"
                      >
                        {row.metric}
                      </th>
                      <td className="p-4 text-[#75758a]">
                        {row.genericTemplates}
                      </td>
                      <td className="p-4 text-[#17171c] font-medium bg-[#fafaf9]/70">
                        <LocalizedPriceText text={row.managedCms} />
                      </td>
                      <td className="p-4 text-[#003c33] font-semibold bg-[#edfce9]/20">
                        <LocalizedPriceText text={row.customCode} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4-Step Delivery Process */}
          <section
            className="mb-20 sm:mb-28 p-8 sm:p-14 rounded-[22px] bg-[#003c33] text-white cv-auto"
            aria-labelledby="process-heading"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[#edfce9] font-mono text-xs uppercase tracking-widest mb-2 block">
                  How We Deliver
                </span>
                <h2
                  id="process-heading"
                  className="text-3xl sm:text-4xl font-normal font-display text-white tracking-tight mb-4"
                >
                  Our Four-Step Delivery Process
                </h2>
                <p className="text-[#d9d9dd] mb-8 font-sans text-sm sm:text-base">
                  Clear milestones, direct senior collaboration, and firm
                  delivery dates across custom web, CMS platforms, and mobile
                  apps.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      step: "01",
                      title: "Strategy, Platform Selection & Scope",
                      desc: "We evaluate your business goals, recommend the ideal stack (Custom Code, WordPress, Shopify, Wix, or iOS/Android), and agree on tailored scope and transparent pricing.",
                    },
                    {
                      step: "02",
                      title: "Custom Interface & Product Design",
                      desc: "We design every web page or mobile app screen from scratch in Figma. You test interactive prototypes and approve every detail before building begins.",
                    },
                    {
                      step: "03",
                      title: "Clean Engineering & Integration",
                      desc: "We hand-code your website, assemble your lean CMS storefront, or engineer your iOS & Android app with clean architecture, payment flows, and APIs.",
                    },
                    {
                      step: "04",
                      title: "QA Verification, Launch & Handover",
                      desc: "We verify speed and device QA benchmarks, submit sitemaps to Google or builds to the App Store & Google Play, and transfer 100% ownership.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4 items-start">
                      <span
                        className="font-mono text-xs font-bold size-8 rounded-full bg-[#004d42] text-[#edfce9] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-white font-bold font-display text-sm mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[#d9d9dd] text-xs sm:text-sm font-sans">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-square bg-[#002b24] rounded-[16px] overflow-hidden border border-[#004d42]">
                <Image
                  src="/projects/process.png"
                  alt="Illustration of the collaborative four-step web, CMS, and mobile app delivery process"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover opacity-90"
                  loading="eager"
                />
              </div>
            </div>
          </section>

          {/* Flexible Investment Packages (Interactive across Custom Web, CMS & Mobile Apps) */}
          <section
            className="mb-20 sm:mb-28 cv-auto"
            aria-labelledby="packages-heading"
          >
            <div className="text-center mb-10">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Transparent Pricing · Flexible Scopes
              </span>
              <h2
                id="packages-heading"
                className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight scroll-mt-32"
              >
                Flexible Investment Packages
              </h2>
              <p className="text-[#616161] font-sans text-sm sm:text-base max-w-2xl mx-auto mt-2">
                Switch between Custom Coded Websites, CMS Websites (WordPress,
                Shopify, Wix &amp; more), and Mobile Apps. All prices are
                general regional guidelines—we are always open to discussing and
                tailoring scope to match your goals.
              </p>
            </div>

            <PackagesShowcase
              initialCategory="cms"
              showComparison={false}
              compactDeliverables={true}
            />
          </section>

          {/* Quote-Ready FAQs */}
          <section
            className="max-w-4xl mx-auto cv-auto"
            aria-labelledby="faq-heading"
          >
            <div className="text-center mb-16">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Clear Answers
              </span>
              <h2
                id="faq-heading"
                className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight"
              >
                Frequently Asked Questions About Our Services &amp; Process
              </h2>
            </div>

            <div className="space-y-4">
              {serviceFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-[12px] border border-[#e5e7eb] bg-white transition-all"
                >
                  <summary className="p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17171c] rounded-[12px]">
                    <h3 className="text-[#17171c] font-bold font-display text-sm sm:text-base tracking-tight pr-4">
                      {faq.q}
                    </h3>
                    <div
                      className="size-7 rounded-full bg-[#eeece7] flex items-center justify-center flex-shrink-0 group-open:rotate-45 transition-transform"
                      aria-hidden="true"
                    >
                      <svg
                        className="w-3.5 h-3.5 text-[#17171c]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </div>
                  </summary>
                  <div className="px-6 pb-6 text-[#616161] text-sm font-sans leading-relaxed border-t border-[#f0f0f0] pt-4">
                    <LocalizedPriceText text={faq.a} />
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* High-Contrast Closing Call-To-Action Section */}
          <section
            className="mt-20 sm:mt-28 p-10 sm:p-16 rounded-[22px] bg-[#003c33] text-white text-center shadow-xl cv-auto"
            aria-labelledby="services-cta-heading"
          >
            <div className="max-w-4xl mx-auto">
              <span className="text-[#edfce9] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
                Start Your Project
              </span>
              <h2
                id="services-cta-heading"
                className="text-3xl sm:text-5xl md:text-6xl font-normal font-display text-white tracking-tight mb-6 leading-tight"
              >
                Ready for a Website or App That <br className="hidden sm:inline" />
                <span className="text-[#ffad9b]">Generates Real Business?</span>
              </h2>
              <p className="text-[#d9d9dd] text-base sm:text-lg mb-8 max-w-2xl mx-auto font-sans leading-relaxed">
                Schedule a free 20-minute strategy call. We will help you choose
                the right platform—Custom Code, WordPress, Shopify, Wix, or
                iOS/Android—and deliver an honest, tailored proposal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-white-pill text-xs sm:text-sm px-8 py-3.5 cursor-pointer font-medium"
                    aria-label="Book a 20-minute strategy call: Free consultation with Creative Realm"
                  >
                    Book a 20-Minute Strategy Call
                  </button>
                </ProposalDialog>
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-secondary text-xs sm:text-sm px-7 py-3.5 cursor-pointer font-medium border border-white/20 bg-transparent text-white hover:bg-white/10"
                    aria-label="Request a project proposal"
                  >
                    Request a Proposal
                  </button>
                </ProposalDialog>
                <Link
                  href="/packages"
                  className="text-white hover:text-[#edfce9] text-xs sm:text-sm underline underline-offset-4 transition-colors font-medium ml-2 inline-flex items-center gap-1"
                  aria-label="Compare all packages and pricing"
                >
                  <span>Compare packages &amp; pricing</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
