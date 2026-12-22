import type { Metadata } from "next";
import { servicesData } from "@/lib/services";
import ProposalDialog from "@/components/ProposalDialog";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import PreFooterCta from "@/components/PreFooterCta";
import InteractiveButton from "@/components/InteractiveButton";
import ServicesExplorer from "@/components/ServicesExplorer";
import ServiceComparisonDeck from "@/components/ServiceComparisonDeck";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import {
  HeroEntrance,
  ScrollReveal,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";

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
      a: "Pick Shopify for an online store, or WordPress or Wix if your team wants a familiar visual editor for frequent updates. Pick a Custom Website if you want under-1-second mobile speed, bespoke tools or motion, and zero monthly website-builder fees.",
    },
    {
      q: "Can I hire you just for Mobile App Design, or for the full app build too?",
      a: "Both. We can start with a dedicated UI/UX design sprint and clickable phone prototype you can test with users and investors—or handle full iPhone & Android engineering through Apple App Store and Google Play launch.",
    },
    {
      q: "How long does a typical project take to launch?",
      a: "WordPress and Wix websites usually launch in 1 to 2 weeks, while Shopify stores and custom websites take 2 to 5 weeks. Mobile app prototypes finish in 2 to 3 weeks, and full iPhone & Android apps launch in 5 to 8 weeks with weekly live previews.",
    },
    {
      q: "Will I own 100% of my website, store, or mobile app?",
      a: "Yes—100%. Once launched, you receive full ownership of your domain, Figma files, codebase, and admin logins for WordPress, Shopify, Wix, and app store accounts with zero lock-in.",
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
        {/* 1. Pure White Editorial Services Hero (Clean, Focused, Zero Clutter) */}
        <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-10 md:px-20 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <HeroEntrance delay={0} y={10}>
              <span className="mono-label text-[#ff7759] mb-4 block">
                Our Services
              </span>
            </HeroEntrance>

            <SplitHeadlineReveal
              as="h1"
              className="product-display text-[2.25rem] sm:text-6xl md:text-[4.35rem] text-[#17171c] mb-5"
              lines={[
                { text: "Websites, Stores & Apps" },
                {
                  text: "Engineered to Convert",
                  className: "text-[#ff7759]",
                },
              ]}
            />

            <HeroEntrance delay={0.14} y={12}>
              <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans leading-relaxed mb-9">
                We design and build fast custom websites, easy-to-edit
                WordPress, Shopify &amp; Wix stores, iPhone &amp; Android apps,
                and Google SEO—all with one senior team.
              </p>
            </HeroEntrance>

            <HeroEntrance
              delay={0.18}
              y={12}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7"
            >
              <ProposalDialog>
                <InteractiveButton
                  effect="roll"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Book a Free Strategy Call
                </InteractiveButton>
              </ProposalDialog>

              <InteractiveButton
                href="/packages"
                effect="editorial"
                variant="primary"
                size="lg"
              >
                Explore Packages &amp; Pricing
              </InteractiveButton>
            </HeroEntrance>
          </div>
        </section>

        {/* 2. Interactive 4-Discipline Service Explorer (Pure Capabilities, Zero Pricing) */}
        <ServicesExplorer />

        {/* 3. Interactive Side-by-Side Architecture Guide */}
        <section
          id="comparison"
          className="py-20 px-4 sm:px-10 md:px-20 bg-white scroll-mt-24 cv-auto"
          aria-labelledby="comparison-table-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="text-center mb-10 sm:mb-12">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Choosing the Right Build
              </span>
              <h2
                id="comparison-table-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                WordPress / Shopify / Wix vs. Custom Websites
              </h2>
              <p className="text-[#616161] text-sm sm:text-base font-sans max-w-2xl mx-auto mt-3">
                We build both—here is a simple look at how they compare on
                speed, daily editing, and Google visibility.
              </p>
            </ScrollReveal>

            <ServiceComparisonDeck />

            {/* Clean Pointer to the Dedicated Packages Page */}
            <ScrollReveal className="mt-12 p-6 sm:p-10 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Ready for Numbers?
                </span>
                <h3 className="card-heading text-2xl sm:text-3xl text-[#17171c] mb-2">
                  Compare Packages in Your Local Currency
                </h3>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                  See guideline ranges across websites, CMS stores, mobile apps,
                  and SEO on our dedicated Packages page.
                </p>
              </div>
              <InteractiveButton
                href="/packages"
                effect="sweep"
                variant="forest"
                size="lg"
                className="shrink-0"
              >
                Go to Packages &amp; Pricing
              </InteractiveButton>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. Unified 3-Step Delivery Process (with D-Major Milestone Sounds) */}
        <section
          className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="services-process-heading"
        >
          <div className="max-w-7xl mx-auto">
            <DeliveryProcessSteps
              headingId="services-process-heading"
              eyebrow="How We Work"
              heading="From First Call to Live Launch in Three Simple Steps"
              description="Clear milestones, weekly visual previews, and direct communication with the senior team building your project."
            />
          </div>
        </section>

        {/* 5. Spring-Animated FAQ Accordion */}
        <section
          className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-12">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Quick Answers
              </span>
              <h2
                id="faq-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                Common Questions About Our Services
              </h2>
            </ScrollReveal>

            <AnimatedFaqList items={serviceFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        {/* 6. Unified Deep Green Pre-Footer CTA (Untouched for Homepage Consistency) */}
        <PreFooterCta
          headingId="services-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Not sure which service fits? "
          headlineAccent="Let's map it out together."
          description="Book a free strategy call. We'll walk through your goals and recommend the cleanest build for your business."
          secondaryHref="/packages"
          secondaryLabel="Compare All Packages"
        />
      </div>
    </>
  );
}
