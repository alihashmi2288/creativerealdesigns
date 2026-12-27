import type { Metadata } from "next";
import Image from "next/image";
import { SOCIAL_URLS } from "@/lib/socials";
import { SocialIconButtonRow } from "@/components/SocialIcons";
import ProposalDialog from "@/components/ProposalDialog";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import PreFooterCta from "@/components/PreFooterCta";
import ValuesMeltShowcase from "@/components/ValuesMeltShowcase";
import AboutStudioPod from "@/components/AboutStudioPod";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import InteractiveButton from "@/components/InteractiveButton";
import {
  HeroEntrance,
  ScrollReveal,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Creative Realm Designs",
  description:
    "Meet Creative Realm Designs. We build fast custom websites, WordPress, Shopify, and Wix stores, mobile apps, and Google SEO for growing businesses.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Creative Realm Designs",
    description:
      "Meet Creative Realm Designs. We build fast custom websites, WordPress, Shopify, and Wix stores, mobile apps, and Google SEO for growing businesses.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Creative Realm Designs",
    description:
      "Meet Creative Realm Designs. We build fast custom websites, WordPress, Shopify, and Wix stores, mobile apps, and Google SEO for growing businesses.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const aboutFaqs = [
  {
    q: "Who will actually build my website or mobile app?",
    a: "Your project is designed and built directly by our senior designer and developer. You speak straight with the people doing the work from day one until launch.",
  },
  {
    q: "Do you work with clients outside your country?",
    a: "Yes. We work remotely with business owners across the United States, United Kingdom, Canada, Europe, the Middle East, Australia, and Pakistan, with regular video calls and weekly preview links.",
  },
  {
    q: "Can you build on WordPress, Shopify, or Wix as well as custom websites?",
    a: "Yes. We recommend Shopify for online stores, WordPress or Wix if your team likes editing pages often, and a custom website if you want the fastest mobile speed or custom features. We also design and build iPhone and Android mobile apps.",
  },
  {
    q: "Will I own my website, design files, and accounts?",
    a: "Yes, 100 percent. Once your project is finished, you receive full ownership of your domain, design files, website code, and admin logins for WordPress, Shopify, Wix, and app store accounts.",
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${baseUrl}/about/#webpage`,
      url: `${baseUrl}/about`,
      name: "About Creative Realm Designs",
      description:
        "Websites, online stores, mobile apps, and Google SEO built directly by senior designers and developers.",
      mainEntity: {
        "@type": "Organization",
        name: "Creative Realm Designs",
        url: baseUrl,
        logo: `${baseUrl}/brand/creative-realm-logo.svg`,
        description:
          "Independent digital studio building fast custom websites, WordPress, Shopify, and Wix stores, mobile apps, and Google SEO.",
        sameAs: SOCIAL_URLS,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: aboutFaqs.map((faq) => ({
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

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <div className="bg-white">
        <div className="pt-16 pb-20 sm:pt-20 px-4 sm:px-10 md:px-20">
          <div className="max-w-7xl mx-auto">
            {/* 1. Clear, Customer-Friendly Hero */}
            <header className="mb-20 lg:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <HeroEntrance delay={0} y={10}>
                  <span className="mono-label text-[#ff7759] mb-3 block">
                    About Creative Realm Designs
                  </span>
                </HeroEntrance>

                <SplitHeadlineReveal
                  as="h1"
                  className="product-display text-[2.15rem] sm:text-5xl lg:text-[3.05rem] xl:text-[3.3rem] leading-[1.12] text-[#17171c] mb-5"
                  lines={[
                    { text: "Websites, Stores & Apps" },
                    {
                      text: "Built to Win Customers",
                      className: "text-[#ff7759]",
                    },
                  ]}
                />

                <HeroEntrance delay={0.14} y={12}>
                  <p className="text-[#616161] text-base sm:text-lg font-sans leading-relaxed mb-8 max-w-xl">
                    Creative Realm Designs builds fast websites, WordPress,
                    Shopify, and Wix stores, mobile apps, and Google SEO for
                    growing businesses. You talk directly with the designer and
                    developer building your project, so your ideas get built
                    right the first time.
                  </p>
                </HeroEntrance>

                <HeroEntrance
                  delay={0.18}
                  y={12}
                  className="flex flex-wrap items-center gap-5 sm:gap-6"
                >
                  <ProposalDialog>
                    <InteractiveButton
                      effect="roll"
                      variant="primary"
                      size="lg"
                    >
                      Book a Free 15-Min Call
                    </InteractiveButton>
                  </ProposalDialog>
                  <InteractiveButton
                    href="/portfolio"
                    effect="editorial"
                    variant="primary"
                    size="lg"
                  >
                    See Our Work
                  </InteractiveButton>
                </HeroEntrance>
              </div>

              <HeroEntrance delay={0.1} y={14} className="lg:col-span-6">
                <div className="group p-3 rounded-[20px] bg-[#eeece7] border border-[#d9d9dd]">
                  <div className="relative aspect-[5/4] sm:aspect-[16/12] w-full rounded-[14px] overflow-hidden bg-[#17171c]">
                    <Image
                      src="/about-hero.png"
                      alt="Creative Realm studio workspace and design collaboration"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#17171c]/75 via-[#17171c]/15 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Crisp 3-Metric Studio Proof Strip */}
                    <div className="absolute bottom-4 left-4 right-4 rounded-[12px] bg-white/95 backdrop-blur-sm border border-[#d9d9dd] px-4 py-3.5 grid grid-cols-3 divide-x divide-[#d9d9dd] text-center">
                      <div className="px-2">
                        <div className="font-display text-base sm:text-xl whitespace-nowrap text-[#003c33] tabular-nums leading-none">
                          Under 1s
                        </div>
                        <div className="font-sans text-[11px] leading-tight text-[#616161] mt-1">
                          Phone load speed
                        </div>
                      </div>
                      <div className="px-2">
                        <div className="font-display text-base sm:text-xl whitespace-nowrap text-[#17171c] tabular-nums leading-none">
                          24 Hours
                        </div>
                        <div className="font-sans text-[11px] leading-tight text-[#616161] mt-1">
                          Written quote
                        </div>
                      </div>
                      <div className="px-2">
                        <div className="font-display text-base sm:text-xl whitespace-nowrap text-[#003c33] tabular-nums leading-none">
                          100%
                        </div>
                        <div className="font-sans text-[11px] leading-tight text-[#616161] mt-1">
                          Full ownership
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </HeroEntrance>
            </header>

            {/* 2. Studio Values — Interactive Melting Word Showcase (with D-Major Tones) */}
            <section
              className="mb-20 lg:mb-24 cv-auto"
              aria-labelledby="values-heading"
            >
              <ScrollReveal className="text-center mb-10">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  How We Work
                </span>
                <h2
                  id="values-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#17171c]"
                >
                  Why Business Owners Choose Us
                </h2>
              </ScrollReveal>

              <ValuesMeltShowcase />
            </section>

            {/* 3. Your Project Team (Balanced 3-Column Interactive Grid) */}
            <section
              className="mb-20 lg:mb-24 cv-auto"
              aria-labelledby="team-heading"
            >
              <ScrollReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Your Project Team
                </span>
                <h2
                  id="team-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#17171c] mb-3"
                >
                  Three Specialists Behind Every Project
                </h2>
                <p className="text-[#616161] font-sans text-sm sm:text-base leading-relaxed">
                  Every project includes a dedicated designer, developer, and
                  Google SEO specialist working directly with you from start to
                  launch.
                </p>
              </ScrollReveal>

              <AboutStudioPod />
            </section>

            {/* 4. Unified 3-Step Delivery Process (with D-Major Milestone Sounds) */}
            <section
              className="mb-20 lg:mb-24 cv-auto"
              aria-labelledby="about-process-heading"
            >
              <DeliveryProcessSteps
                headingId="about-process-heading"
                eyebrow="Step by Step"
                heading="From First Call to Launch in Three Simple Steps"
                description="You know what happens at every stage, review real progress each week, and launch with full ownership."
              />
            </section>

            {/* 5. Spring-Animated Studio FAQs */}
            <section
              className="max-w-4xl mx-auto mb-16 cv-auto"
              aria-labelledby="about-faq-heading"
            >
              <ScrollReveal className="text-center mb-10">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Quick Answers
                </span>
                <h2
                  id="about-faq-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#17171c]"
                >
                  Common Questions About Working With Us
                </h2>
              </ScrollReveal>

              <AnimatedFaqList items={aboutFaqs} defaultOpenIndex={0} />
            </section>

            {/* 6. Sleek Single-Row Studio Connect Strip */}
            <ScrollReveal>
              <div className="max-w-4xl mx-auto rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#ff7759] block">
                    Follow Our Studio
                  </span>
                  <span className="font-sans text-sm font-medium text-[#17171c]">
                    See recent launches, website tips, and design updates
                  </span>
                </div>
                <SocialIconButtonRow
                  className="flex items-center gap-2.5"
                  buttonClassName="cr-cupboard-social-btn"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 7. Unified Deep Green Pre-Footer CTA (Untouched Component for Homepage Consistency) */}
        <PreFooterCta
          headingId="about-cta-heading"
          eyebrow="Get Started"
          headlineStart="Ready for a Website "
          headlineAccent="That Brings In Real Calls?"
          description="Tell us what you want to build. We will suggest the clearest path forward and send a written quote within 24 hours."
          secondaryHref="/portfolio"
          secondaryLabel="See Our Portfolio"
        />
      </div>
    </>
  );
}
