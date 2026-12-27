import type { Metadata } from "next";
import { Plus } from "lucide-react";
import PortfolioArchive from "@/components/PortfolioArchive";
import GrowthPortfolioShowcase from "@/components/GrowthPortfolioShowcase";
import PreFooterCta from "@/components/PreFooterCta";
import { HeroEntrance } from "@/components/MotionPrimitives";
import {
  appShowcases,
  approvedWebsites,
  seoCaseStudies,
  uiMockups,
} from "@/lib/portfolio";
import { uiConcepts } from "@/lib/ui-concepts";

export const metadata: Metadata = {
  title: "Portfolio — Websites, UI Design, Mobile Apps & SEO",
  description:
    "Explore selected websites, UI mockups, mobile app screens, and SEO growth snapshots built by Creative Realm Designs, led by live client work like makeupbyandee.com.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio | Creative Realm Designs",
    description:
      "Selected live websites, UI design concepts, mobile apps, and verified SEO growth results.",
    url: "/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Creative Realm Designs",
    description:
      "Selected live websites, UI design concepts, mobile apps, and verified SEO growth results.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const portfolioFaqs = [
  {
    q: "Which projects are direct client websites vs. studio / white-label builds?",
    a: "Makeup by Andee (makeupbyandee.com) is labeled clearly as a direct Client Website. Other live websites and SEO results represent curated white-label builds and growth campaigns delivered across B2B, e-commerce, property, and local service sectors. The UI/UX designs are studio concepts for businesses we made up, and the mobile apps are shown as interface designs, not live app store listings.",
  },
  {
    q: "Can I click through and verify the live websites listed here?",
    a: "Yes. Every website listed in our portfolio includes a direct live link alongside clean desktop, mobile, and footer previews so you can test loading speed and layout quality yourself.",
  },
  {
    q: "How do you verify the SEO & AI search growth snapshots?",
    a: "Our SEO case studies pair live Google Search Console, Bing Webmaster Tools, Microsoft Copilot AI citation charts, and before-and-after Semrush & Ahrefs snapshots with real target query performance.",
  },
  {
    q: "Will my project be built to the same speed and ownership standards?",
    a: "Yes. Every website and app is built for clean mobile performance, clear SEO structure, and 100% client ownership of domains, code, and admin logins upon completion.",
  },
];

const portfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Creative Realm Designs Portfolio",
      description:
        "Selected live websites, UI design mockups, mobile apps, and SEO growth snapshots.",
      itemListElement: approvedWebsites.map((site, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: site.title,
          url: `${baseUrl}/portfolio/${site.slug}`,
          description: site.summary,
          image: `${baseUrl}${site.images.hero}`,
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: portfolioFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <div className="bg-white">
        <div className="py-16 sm:py-20 px-4 sm:px-10 md:px-20">
          <div className="max-w-7xl mx-auto">
            <header className="mb-12 sm:mb-16">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <HeroEntrance className="max-w-3xl">
                  <span className="mono-label text-coral-ink mb-3 block">
                    Selected Work &amp; Proof
                  </span>
                  <h1 className="product-display text-[#212121] mb-5">
                    Real websites, apps &amp;{" "}
                    <span className="text-[#ff7759]">SEO results</span>
                  </h1>
                  <p className="body-large text-[#616161]">
                    Live client sites, white-label builds, interface designs, ten
                    mobile apps, and before-and-after search results. Open any
                    piece to look closer.
                  </p>
                </HeroEntrance>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
                  {[
                    { value: `${approvedWebsites.length}`, label: "Live Websites" },
                    {
                      value: `${uiConcepts.length + uiMockups.length}`,
                      label: "UI/UX Designs",
                    },
                    { value: `${appShowcases.length}`, label: "Mobile Apps" },
                    { value: `${seoCaseStudies.length}`, label: "SEO Studies" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] px-4 py-3 min-w-[118px]"
                    >
                      <div className="font-display text-2xl font-normal text-[#003c33] tabular-nums leading-none mb-1">
                        {stat.value}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </header>

            {/* Spotlight + Multi-Discipline Interactive Core Archive */}
            <PortfolioArchive />

            {/* Dedicated Growth Services Portfolio with Discipline Switcher */}
            <GrowthPortfolioShowcase />

            {/* Agency Standards */}
            <section
              className="mt-20 py-16 sm:py-20 border-y border-[#d9d9dd] cv-auto"
              aria-labelledby="standards-heading"
            >
              <div className="text-center mb-12">
                <span className="mono-label text-coral-ink block mb-2">
                  Build Standards
                </span>
                <h2
                  id="standards-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121]"
                >
                  Every website we deliver includes
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
                {[
                  {
                    title: "Fast mobile performance",
                    value: "98+",
                    desc: "Optimized images and lean layouts so pages open quickly on everyday phone connections.",
                  },
                  {
                    title: "Google-Ready Structure",
                    value: "Day 1",
                    desc: "Clean semantic HTML, sitemaps, and structured metadata set up before launch.",
                  },
                  {
                    title: "100% Ownership",
                    value: "100%",
                    desc: "Full handover of your domain, design files, code, and admin logins with zero lock-in.",
                  },
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="p-8 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] text-center"
                  >
                    <div className="text-5xl font-normal font-display tracking-tight text-[#003c33] mb-2 tabular-nums">
                      {stat.value}
                    </div>
                    <h3 className="text-[#212121] font-sans font-medium text-base mb-2">
                      {stat.title}
                    </h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Portfolio FAQ */}
            <section
              className="mt-20 max-w-4xl mx-auto cv-auto"
              aria-labelledby="portfolio-faq-heading"
            >
              <div className="text-center mb-12">
                <span className="mono-label text-coral-ink mb-2 block">
                  Questions &amp; Transparency
                </span>
                <h2
                  id="portfolio-faq-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121]"
                >
                  Frequently asked questions
                </h2>
              </div>

              <div className="space-y-3.5">
                {portfolioFaqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-[8px] border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors"
                  >
                    <summary className="p-5 sm:p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[8px]">
                      <h3 className="text-[#212121] font-medium font-sans text-base sm:text-lg tracking-tight pr-4">
                        {faq.q}
                      </h3>
                      <div
                        className="size-7 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#212121] group-open:bg-[#17171c] group-open:border-[#17171c] group-open:text-white flex items-center justify-center flex-shrink-0 transition-colors"
                        aria-hidden="true"
                      >
                        <Plus className="size-3.5 text-current group-open:rotate-45 transition-transform duration-200" />
                      </div>
                    </summary>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#616161] text-sm sm:text-base font-sans leading-relaxed border-t border-[#d9d9dd] pt-4">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>

        <PreFooterCta
          headingId="portfolio-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Want a website like these "
          headlineAccent="built for your brand?"
          description="Book a free 15-minute call. We'll walk through your goals and send a clear, tailored quote within 24 hours."
          secondaryHref="/packages"
          secondaryLabel="View packages & pricing"
        />
      </div>
    </>
  );
}
