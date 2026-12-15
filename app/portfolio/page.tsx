import type { Metadata } from "next";
import { Plus } from "lucide-react";
import PortfolioFilter from "@/components/PortfolioFilter";
import PreFooterCta from "@/components/PreFooterCta";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { projects, categories } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Client Case Studies & Results",
  description: "Explore verified client case studies. See how custom website design, sub-second speed, and Google SEO generated qualified inbound inquiries and revenue.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Client Case Studies & Results | Creative Realm Designs",
    description: "Explore verified client case studies. See how custom website design, sub-second speed, and Google SEO generated qualified inbound inquiries and revenue.",
    url: "/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Case Studies & Results | Creative Realm Designs",
    description: "Explore verified client case studies. See how custom website design, sub-second speed, and Google SEO generated qualified inbound inquiries and revenue.",
  },
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const caseStudyFaqs = [
  {
    q: "How do you verify the performance metrics in your case studies?",
    a: "We verify all metrics using Google Lighthouse mobile audits, live analytics data, and Google Search Console rankings. Every case study reflects real commercial outcomes measured before and after launch.",
  },
  {
    q: "Why do your custom websites generate more inquiries than templates?",
    a: "Custom websites load in under a second, removing the friction that causes mobile visitors to bounce. We design clear inquiry paths and prominent calls to action tailored to how your specific buyers make purchasing decisions.",
  },
  {
    q: "Can I review live examples and client references before hiring you?",
    a: "Yes. During our free strategy call, we share live client sites, review Google search ranking proof, and explain exactly how each project was planned and delivered.",
  },
  {
    q: "How quickly do new websites begin ranking on Google after launch?",
    a: "New pages typically index within 72 hours of launch because we submit structured search blueprints directly to Google. Meaningful ranking gains for competitive search terms typically emerge within 4 to 8 weeks.",
  },
];

const portfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      "name": "Verified Case Studies & Proven Commercial Results",
      "description": "Verified case studies highlighting custom website design, web engineering, and Google SEO outcomes.",
      "itemListElement": projects.map((project, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Article",
          "name": project.title,
          "headline": project.title,
          "url": `${baseUrl}/portfolio/${project.slug}`,
          "description": project.description,
          "image": `${baseUrl}${project.image}`,
        },
      })),
    },
    {
      "@type": "FAQPage",
      "mainEntity": caseStudyFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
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
        <div className="py-20 px-4 sm:px-10 md:px-20">
          <div className="max-w-7xl mx-auto">
            <header className="mb-16">
              <HeroEntrance className="max-w-3xl">
                <span className="mono-label text-[#ff7759] mb-3 block">
                  Verified Client Outcomes
                </span>
                <h1 className="product-display text-[#212121] mb-6">
                  Verified Case Studies &amp; <br />
                  <span className="text-[#ff7759]">Proven Commercial Results</span>
                </h1>
                <p className="body-large text-[#616161]">
                  Explore how custom design, sub-second speed, and targeted Google search optimization helped growing businesses replace slow, outdated websites with platforms that consistently generate qualified inquiries.
                </p>
              </HeroEntrance>
            </header>

            {/* Client Interactive Filter & Grid */}
            <section aria-labelledby="portfolio-cases-heading" className="mb-8">
              <div className="mb-8 sm:mb-10">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Industry Track Record
                </span>
                <h2 id="portfolio-cases-heading" className="section-heading text-[#212121]">
                  Proven Results Across High-Stakes Industries
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans mt-2 max-w-2xl leading-relaxed">
                  Filter by service discipline to inspect real client challenges, our custom solutions, and audited commercial metrics.
                </p>
              </div>

              <PortfolioFilter projects={projects} categories={categories} />
            </section>

            {/* Agency Performance Standards */}
            <section className="mt-20 py-20 border-y border-[#d9d9dd] cv-auto" aria-labelledby="standards-heading">
              <div className="text-center mb-12">
                <span className="mono-label text-[#ff7759] block mb-2">
                  Contractual Performance Standards
                </span>
                <h2 id="standards-heading" className="section-heading text-[#212121]">
                  Every Website We Build Delivers These Standards
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
                {[
                  {
                    title: "98+ Google PageSpeed",
                    value: "98+",
                    desc: "Sub-second load times on mobile devices so visitors never bounce while waiting for pages to open.",
                  },
                  {
                    title: "Day 1 Organic Search Architecture",
                    value: "Day 1",
                    desc: "Built from day one with structured search blueprints and automated site maps so Google indexes your pages immediately.",
                  },
                  {
                    title: "100% Code Ownership",
                    value: "100%",
                    desc: "Full transfer of all design files, source code, and assets upon completion. No recurring licensing fees or vendor lock-in.",
                  },
                ].map((stat) => (
                  <div key={stat.title} className="p-8 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] text-center">
                    <div className="text-5xl font-normal font-display tracking-tight text-[#003c33] mb-2 tabular-nums">{stat.value}</div>
                    <h3 className="text-[#212121] font-sans font-medium text-base mb-2">{stat.title}</h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Quote-Ready FAQ Section */}
            <section className="mt-20 max-w-4xl mx-auto cv-auto" aria-labelledby="portfolio-faq-heading">
              <div className="text-center mb-12">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Evidence &amp; Verification
                </span>
                <h2 id="portfolio-faq-heading" className="section-heading text-[#212121]">
                  Frequently Asked Questions About Our Case Studies
                </h2>
              </div>

              <div className="space-y-3.5">
                {caseStudyFaqs.map((faq, i) => (
                  <details key={i} className="group rounded-[8px] border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors">
                    <summary className="p-5 sm:p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[8px]">
                      <h3 className="text-[#212121] font-medium font-sans text-base sm:text-lg tracking-tight pr-4">
                        {faq.q}
                      </h3>
                      <div className="size-7 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#212121] group-open:bg-[#17171c] group-open:border-[#17171c] group-open:text-white flex items-center justify-center flex-shrink-0 transition-colors" aria-hidden="true">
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

        {/* Unified Deep Green Pre-Footer CTA */}
        <PreFooterCta
          headingId="portfolio-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Ready to Turn Visitors Into "
          headlineAccent="Qualified Client Inquiries?"
          description="Book a free strategy call with our senior team. We will review your current website or app goals and deliver a clear, tailored proposal."
          secondaryHref="/packages"
          secondaryLabel="View Packages & Pricing"
        />
      </div>
    </>
  );
}
