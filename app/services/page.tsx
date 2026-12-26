import type { Metadata } from "next";
import { CORE_SERVICES_PAGES } from "@/lib/core-services";
import ServicesVisualOverview from "@/components/ServicesVisualOverview";
import ServiceComparisonDeck from "@/components/ServiceComparisonDeck";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import PreFooterCta from "@/components/PreFooterCta";
import InteractiveButton from "@/components/InteractiveButton";
import { ScrollReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Website Design & Development, Mobile Apps & SEO (GEO) Services",
  description:
    "Website design and development (Custom, WordPress, Shopify, Wix), iPhone and Android mobile apps, and Google plus AI Search (GEO) built by one senior team.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title:
      "Website Design & Development, Mobile Apps & SEO (GEO) | Creative Realm Designs",
    description:
      "Website design and development (Custom, WordPress, Shopify, Wix), iPhone and Android mobile apps, and Google plus AI Search (GEO) built by one senior team.",
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Website Design & Development, Mobile Apps & SEO (GEO) | Creative Realm Designs",
    description:
      "Website design and development (Custom, WordPress, Shopify, Wix), iPhone and Android mobile apps, and Google plus AI Search (GEO) built by one senior team.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export default function ServicesPage() {
  const serviceFaqs = [
    {
      q: "Should I pick WordPress, Shopify, Wix, or a Custom Website?",
      a: "Pick Shopify for an online store, or WordPress or Wix if your team edits pages often. Pick a Custom Website if you want under-1-second mobile speed and zero monthly website-builder fees.",
    },
    {
      q: "Can I hire you for Figma design only, or for the full build too?",
      a: "Both. Most clients hire us for design and development together so nothing gets lost in handoff, and we also take standalone Figma sprints or code-only projects.",
    },
    {
      q: "What is AI SEO (GEO), and is it included with SEO?",
      a: "Yes. GEO (Generative Engine Optimization) structures your site so ChatGPT, Perplexity, Microsoft Copilot, and Google AI Overviews cite and recommend your business alongside Google rankings.",
    },
    {
      q: "Will I own 100 percent of my website, store, or mobile app?",
      a: "Yes. You keep full ownership of your domain, Figma files, codebase, Google Search Console, and store accounts with zero lock-in.",
    },
  ];

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creative Realm Designs Core Services",
    description:
      "Website design and development, mobile app design and development, and Google plus AI Search (GEO) services.",
    itemListElement: CORE_SERVICES_PAGES.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.metaDescription,
        url: `${baseUrl}/services/${service.slug}`,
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
        {/* Visual-First A+C Hybrid Core Showcase + Running Reel + Growth Visuals */}
        <ServicesVisualOverview />

        {/* Compact Side-by-Side Website Platform Guide */}
        <section
          id="comparison"
          className="py-18 sm:py-20 px-4 sm:px-10 md:px-20 bg-white scroll-mt-24 cv-auto"
          aria-labelledby="comparison-table-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  id="comparison-table-heading"
                  className="section-heading text-3xl sm:text-4xl text-[#17171c]"
                >
                  WordPress, Shopify &amp; Wix vs. Custom Websites
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans mt-2">
                  Quick comparison on speed, daily editing, and Google search.
                </p>
              </div>

              <InteractiveButton
                href="/packages"
                effect="sweep"
                variant="forest"
                size="md"
                className="shrink-0 self-start md:self-auto"
              >
                Compare Local Packages
              </InteractiveButton>
            </ScrollReveal>

            <ServiceComparisonDeck />
          </div>
        </section>

        {/* Compact 4-Item FAQ */}
        <section
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#eeece7] cv-auto"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-10">
              <h2
                id="faq-heading"
                className="section-heading text-3xl sm:text-4xl text-[#17171c]"
              >
                Common Questions
              </h2>
            </ScrollReveal>

            <AnimatedFaqList items={serviceFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        {/* Unified Deep Green Pre-Footer CTA */}
        <PreFooterCta
          headingId="services-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Not sure which service fits? "
          headlineAccent="Let's map it out together."
          description="Book a free 15-minute call. We recommend the cleanest build and send a written quote in 24 hours."
          secondaryHref="/packages"
          secondaryLabel="Compare Packages"
        />
      </div>
    </>
  );
}
