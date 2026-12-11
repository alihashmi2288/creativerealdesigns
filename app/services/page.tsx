import type { Metadata } from "next";
import Link from "next/link";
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

const deliverySteps = [
  {
    step: "Step 01",
    timeline: "Week 1",
    title: "Plan & Clear Quote",
    desc: "We hop on a free 20-minute call, learn your goals, recommend the best platform, and agree on a clear timeline and price.",
    deliverables: [
      "Free 20-minute strategy call",
      "Honest platform & page plan",
      "Fixed timeline & transparent quote",
    ],
  },
  {
    step: "Step 02",
    timeline: "Weeks 2–3",
    title: "Design & Build",
    desc: "You review visual previews before anything is built, share feedback each week, and watch your site, store, or app take shape.",
    deliverables: [
      "Visual previews approved by you first",
      "Clean, fast website, store, or app build",
      "Tested on real iPhone & Android devices",
    ],
  },
  {
    step: "Step 03",
    timeline: "Launch Week",
    title: "Go Live & Handover",
    desc: "We connect your domain and Google tools (or launch to the App Store & Google Play), hand over 100% ownership, and stay on hand to help.",
    deliverables: [
      "Speed & mobile quality check",
      "Connected to Google & analytics",
      "100% ownership + short video guides",
    ],
  },
];

export default function ServicesPage() {
  const serviceFaqs = [
    {
      q: "Should I pick WordPress / Shopify / Wix or a Custom Website?",
      a: "Pick Shopify for an online store, or WordPress or Wix if your team wants a familiar editor for frequent updates (starting at $500, Shopify stores at $1,500). Pick a Custom Website ($500, $1,500, or $3,000+) if you want under-1-second speed, custom tools, and zero monthly builder fees.",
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
        {/* 1. White Canvas Services Hero */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-10 md:px-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <header className="mb-14 sm:mb-16 text-center">
              <span className="mono-label text-xs text-[#003c33] mb-4 block">
                Websites · WordPress, Shopify &amp; Wix · Mobile Apps · Google SEO
              </span>
              <h1 className="product-display text-[2.25rem] sm:text-6xl md:text-[4.5rem] text-[#17171c] mb-6 max-w-5xl mx-auto">
                Websites, Online Stores &amp; Mobile Apps Built to Win Customers
              </h1>
              <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed mb-7">
                From fast custom websites and easy-to-edit WordPress, Shopify, and
                Wix builds to iPhone &amp; Android mobile apps—everything is built
                around helping your business grow.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-sans text-[#1863dc]">
                <a
                  href="#cms-platforms"
                  className="hover:text-[#000000] underline underline-offset-4 transition-colors"
                >
                  WordPress, Shopify &amp; Wix
                </a>
                <span className="text-[#93939f]" aria-hidden="true">·</span>
                <a
                  href="#mobile-apps"
                  className="hover:text-[#000000] underline underline-offset-4 transition-colors"
                >
                  Mobile Apps (iOS &amp; Android)
                </a>
                <span className="text-[#93939f]" aria-hidden="true">·</span>
                <a
                  href="#packages-heading"
                  className="hover:text-[#000000] underline underline-offset-4 transition-colors"
                >
                  Transparent Pricing
                </a>
              </div>
            </header>

            {/* 2. Interactive Service Catalog */}
            <section
              aria-labelledby="services-list-heading"
              className="pt-12 border-t border-[#d9d9dd]"
            >
              <div className="text-center mb-9">
                <span className="mono-label text-xs text-[#003c33] mb-2 block">
                  Full Service Menu
                </span>
                <h2
                  id="services-list-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#17171c]"
                >
                  Filter by What You Need
                </h2>
              </div>

              <ServicesCatalog />
            </section>
          </div>
        </section>

        {/* 3. Full-Width Soft Stone Band: WordPress, Shopify, Wix & Other Platforms */}
        <section
          id="cms-platforms"
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24 cv-auto"
          aria-labelledby="cms-platforms-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="mono-label text-xs text-[#003c33] mb-2 block">
                  Easy-to-Edit Website Platforms
                </span>
                <h2
                  id="cms-platforms-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#17171c] mb-3"
                >
                  WordPress, Shopify, Wix &amp; More
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  Want to update pages, add blog posts, or manage store orders
                  yourself? We build custom-looking sites on the platform you
                  prefer—fast, clean, and easy to edit.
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
                        <span className="mono-label text-xs text-[#003c33] block mb-1">
                          {platform.badge}
                        </span>
                        <h3 className="card-heading text-2xl sm:text-[28px] text-[#17171c]">
                          {platform.name}
                        </h3>
                      </div>
                      <div className="sm:text-right font-mono tabular-nums flex flex-wrap items-baseline justify-between sm:block gap-x-3 gap-y-0.5 sm:shrink-0 pt-1 sm:pt-0">
                        <div className="text-base sm:text-lg font-medium text-[#17171c]">
                          {CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id] ? (
                            <RegionalPrice
                              priceKey={CMS_PLATFORM_ID_TO_PRICE_KEY[platform.id]}
                              prefix="From "
                            />
                          ) : (
                            <>From {platform.startingPrice}</>
                          )}
                        </div>
                        <div className="text-[11px] text-[#75758a] flex items-center sm:justify-end gap-1">
                          <Clock size={11} aria-hidden="true" />
                          <span>{platform.turnaround}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#616161] text-sm font-sans leading-relaxed mb-4">
                      {platform.description}
                    </p>

                    <div className="mb-4 text-xs font-sans text-[#212121]">
                      <span className="font-medium text-[#17171c]">
                        Best for:{" "}
                      </span>
                      <span className="text-[#616161]">{platform.bestFor}</span>
                    </div>

                    <ul className="space-y-2 pt-4 border-t border-[#e5e7eb] mb-6">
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
          </div>
        </section>

        {/* 4. Full-Width Dark Navy Band (#071829): Mobile App Design & Development (Exact DESIGN.md Dark Product Field) */}
        <section
          id="mobile-apps"
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#071829] text-white scroll-mt-24 cv-auto"
          aria-labelledby="mobile-apps-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="mono-label text-xs text-[#ffad9b] mb-3 block">
                  iPhone &amp; Android Apps
                </span>
                <h2
                  id="mobile-apps-heading"
                  className="section-display text-3xl sm:text-5xl md:text-[3.75rem] text-white mb-4"
                >
                  Mobile App Design &amp; Full Development
                </h2>
                <p className="text-[#d9d9dd] text-base sm:text-lg font-sans leading-relaxed">
                  Turn your app idea into a real product customers love using.
                  Start with a clickable design prototype, or let us handle the
                  full build through Apple App Store and Google Play launch.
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
              {/* Mobile App Design Card — Translucent Dark Surface + Pale Hairline Border per DESIGN.md */}
              <div className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-white/[0.04] border border-white/15 hover:border-white/30 transition-colors flex flex-col justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                    <div className="size-11 rounded-[4px] bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#ffad9b] shrink-0">
                      <Smartphone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums ml-auto">
                      <div className="text-xl sm:text-2xl font-normal font-display text-white">
                        <RegionalPrice priceKey="pkg-mobile-ui-ux" prefix="From " />
                      </div>
                      <div className="text-xs text-[#93939f]">2–3 Weeks</div>
                    </div>
                  </div>

                  <span className="mono-label text-xs text-[#ffad9b] block mb-2">
                    01. Design &amp; Clickable Prototype
                  </span>
                  <h3 className="card-heading text-2xl sm:text-[32px] text-white mb-3">
                    Mobile App UI/UX Design
                  </h3>
                  <p className="text-[#d9d9dd] text-sm sm:text-base font-sans leading-relaxed mb-6">
                    Test your app flow with real users and investors before
                    paying for coding. You get every screen designed cleanly and
                    a clickable prototype you can tap through on your phone.
                  </p>

                  <ul className="space-y-3 pt-5 border-t border-white/15 mb-8">
                    {[
                      "Complete user flow & screen-by-screen planning",
                      "Up to 25 custom iPhone & Android screens",
                      "Clickable prototype testable on your own phone",
                      "Clean design files ready for smooth development",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90 font-sans"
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
                    <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>

              {/* Mobile App Development Card — Translucent Dark Surface + Pale Hairline Border per DESIGN.md */}
              <div className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-white/[0.04] border border-white/15 hover:border-white/30 transition-colors flex flex-col justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                    <div className="size-11 rounded-[4px] bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#edfce9] shrink-0">
                      <Cpu className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-right font-mono tabular-nums ml-auto">
                      <div className="text-xl sm:text-2xl font-normal font-display text-white">
                        <RegionalPrice priceKey="pkg-mobile-mvp-build" prefix="From " />
                      </div>
                      <div className="text-xs text-[#93939f]">5–12 Weeks</div>
                    </div>
                  </div>

                  <span className="mono-label text-xs text-[#edfce9] block mb-2">
                    02. Full iPhone &amp; Android Build
                  </span>
                  <h3 className="card-heading text-2xl sm:text-[32px] text-white mb-3">
                    Mobile App Development
                  </h3>
                  <p className="text-[#d9d9dd] text-sm sm:text-base font-sans leading-relaxed mb-6">
                    Complete app development built to run smoothly on both
                    iPhone and Android—covering accounts, notifications,
                    payments, and App Store &amp; Google Play launch.
                  </p>

                  <ul className="space-y-3 pt-5 border-t border-white/15 mb-8">
                    {[
                      "One smooth app built for both iPhone & Android",
                      "User logins, push notifications, payments & bookings",
                      "Tested on real smartphones before launch",
                      "Full Apple App Store & Google Play submission support",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90 font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#edfce9] flex-shrink-0 mt-0.5"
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
                    <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                  </button>
                </ProposalDialog>
              </div>
            </div>
          </div>
        </section>

        {/* 5. White Canvas Honest Comparison Table (DESIGN.md research-table) */}
        <section
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="comparison-table-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <span className="mono-label text-xs text-[#003c33] mb-2 block">
                Honest Side-by-Side Guide
              </span>
              <h2
                id="comparison-table-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                WordPress / Shopify / Wix vs. Custom Websites
              </h2>
              <p className="text-[#616161] text-sm sm:text-base font-sans max-w-2xl mx-auto mt-3">
                We build both—here is a quick, honest look at how each option
                compares so you can pick the right fit for your business.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[8px] border border-[#d9d9dd] bg-white">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
                    <th
                      scope="col"
                      className="p-4 sm:p-5 mono-label text-xs text-[#17171c] w-[20%]"
                    >
                      What Matters
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 mono-label text-xs text-[#75758a] w-[24%]"
                    >
                      Generic Templates
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 mono-label text-xs text-[#17171c] w-[28%] bg-white"
                    >
                      WordPress, Shopify &amp; Wix
                    </th>
                    <th
                      scope="col"
                      className="p-4 sm:p-5 mono-label text-xs text-[#003c33] w-[28%] bg-[#edfce9]"
                    >
                      Custom Websites
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb] text-sm">
                  {architectureComparisonRows.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#f2f2f2]/50 transition-colors">
                      <th
                        scope="row"
                        className="p-4 font-medium text-[#17171c]"
                      >
                        {row.metric}
                      </th>
                      <td className="p-4 text-[#75758a]">
                        {row.genericTemplates}
                      </td>
                      <td className="p-4 text-[#212121] bg-white">
                        <LocalizedPriceText text={row.managedCms} />
                      </td>
                      <td className="p-4 text-[#003c33] font-medium bg-[#edfce9]/40">
                        <LocalizedPriceText text={row.customCode} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Full-Width Deep Enterprise Green Band (#003c33): 3 Simple Steps + White Pricing Container */}
        <section
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white cv-auto"
          aria-labelledby="process-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="mono-label text-xs text-[#edfce9] mb-2 block">
                How It Works
              </span>
              <h2
                id="process-heading"
                className="section-display text-3xl sm:text-5xl md:text-[3.5rem] text-white mb-4"
              >
                From First Call to Live Launch in Three Simple Steps
              </h2>
              <p className="text-[#d9d9dd] font-sans text-base max-w-xl mx-auto">
                Clear milestones, weekly previews, and fixed dates across custom
                websites, WordPress/Shopify/Wix, and mobile apps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14">
              {deliverySteps.map((item) => (
                <div
                  key={item.step}
                  className="p-6 sm:p-8 flex flex-col justify-between rounded-[8px] bg-black/20 border border-white/15 text-white transition-colors duration-200 hover:border-white/30"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/15">
                      <span className="mono-label text-xs text-[#edfce9]">
                        {item.step}
                      </span>
                      <span className="text-xs font-mono text-[#d9d9dd] py-1 px-2.5 rounded-[30px] bg-white/[0.06] border border-white/15">
                        {item.timeline}
                      </span>
                    </div>
                    <h3 className="feature-heading text-2xl text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[#d9d9dd] text-sm leading-relaxed font-sans mb-5">
                      {item.desc}
                    </p>
                    <ul className="space-y-2 pt-4 border-t border-white/15">
                      {item.deliverables.map((deliv) => (
                        <li
                          key={deliv}
                          className="flex items-center gap-2 text-xs text-[#edfce9] font-sans"
                        >
                          <CheckCircle2
                            size={13}
                            className="text-[#edfce9] flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Flat White Pricing Container Inside the Deep Green Band */}
            <div
              id="packages-heading"
              className="p-5 sm:p-10 rounded-[22px] bg-white text-[#212121] border border-[#d9d9dd] scroll-mt-28"
            >
              <div className="text-center mb-8">
                <span className="mono-label text-xs text-[#003c33] mb-2 block">
                  Transparent Pricing
                </span>
                <h3 className="section-heading text-2xl sm:text-4xl text-[#17171c] mb-2">
                  Clear Starting Prices—Tailored to Your Goals
                </h3>
                <p className="text-[#616161] font-sans text-sm max-w-xl mx-auto">
                  Not sure which option fits? Pick your goal below or switch
                  tabs to compare starting prices in your local currency.
                </p>
              </div>

              <PackagesShowcase
                initialCategory="cms"
                showComparison={false}
                compactDeliverables={true}
                showCategoryHeader={false}
                showQuickGuide={true}
              />

              <div className="mt-8 pt-6 border-t border-[#e5e7eb] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-sans text-[#616161]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Under-1-second mobile speed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Ready for Google on launch day
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  100% ownership of files &amp; accounts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#003c33]" aria-hidden="true" />
                  Fixed timelines agreed upfront
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. White Canvas FAQs + Flat Deep Green Closing CTA */}
        <section
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto mb-16 sm:mb-20">
            <div className="text-center mb-10">
              <span className="mono-label text-xs text-[#003c33] mb-2 block">
                Quick Answers
              </span>
              <h2
                id="faq-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                Common Questions About Our Services
              </h2>
            </div>

            <div className="space-y-3.5">
              {serviceFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-[8px] border border-[#d9d9dd] bg-white transition-colors"
                >
                  <summary className="p-5 sm:p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6ee6] rounded-[8px]">
                    <h3 className="text-[#17171c] font-normal font-sans text-base sm:text-lg pr-4">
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
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#616161] text-sm font-sans leading-relaxed border-t border-[#f2f2f2] pt-4">
                    <LocalizedPriceText text={faq.a} />
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Closing Call-To-Action — Flat Deep Green Band */}
          <div
            className="max-w-5xl mx-auto p-8 sm:p-14 rounded-[22px] bg-[#003c33] text-white text-center cv-auto"
            aria-labelledby="services-cta-heading"
          >
            <div className="max-w-4xl mx-auto">
              <span className="mono-label text-xs text-[#edfce9] mb-3 block">
                Start Your Project
              </span>
              <h2
                id="services-cta-heading"
                className="section-heading text-3xl sm:text-5xl text-white mb-5"
              >
                Ready for a Website or App{" "}
                <span className="text-[#ffad9b] block sm:inline">
                  That Brings In More Customers?
                </span>
              </h2>
              <p className="text-[#d9d9dd] text-base sm:text-lg mb-8 max-w-xl mx-auto font-sans leading-relaxed">
                Book a free 20-minute call. We&apos;ll help you pick the right
                platform—Custom Website, WordPress, Shopify, Wix, or Mobile
                App—and give you a clear quote.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-white-pill text-sm px-9 py-3.5 cursor-pointer font-medium"
                    aria-label="Book a 20-minute strategy call: Free consultation with Creative Realm"
                  >
                    Book a 20-Minute Strategy Call
                  </button>
                </ProposalDialog>
                <Link
                  href="/packages"
                  className="text-white hover:text-[#edfce9] text-sm underline underline-offset-4 transition-colors font-normal inline-flex items-center gap-1 px-2 py-2"
                  aria-label="Compare all packages and pricing"
                >
                  <span>Compare All Packages</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
