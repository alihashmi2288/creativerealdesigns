import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Palette,
  Code2,
  Search,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Plus,
} from "lucide-react";
import { SOCIAL_URLS } from "@/lib/socials";
import { SocialCardGrid } from "@/components/SocialIcons";
import ProposalDialog from "@/components/ProposalDialog";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import PreFooterCta from "@/components/PreFooterCta";
import { HeroEntrance } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Our Studio & Approach",
  description:
    "Meet Creative Realm Designs—an independent digital agency crafting custom websites, WordPress/Shopify/Wix stores, mobile apps, and Google SEO systems.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Studio & Approach | Creative Realm Designs",
    description:
      "Meet Creative Realm Designs—an independent digital agency crafting custom websites, WordPress/Shopify/Wix stores, mobile apps, and Google SEO systems.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Our Studio & Approach | Creative Realm Designs",
    description:
      "Meet Creative Realm Designs—an independent digital agency crafting custom websites, WordPress/Shopify/Wix stores, mobile apps, and Google SEO systems.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const aboutFaqs = [
  {
    q: "Who builds my website or mobile app at Creative Realm Designs?",
    a: "Every project is designed and built directly by senior specialists. We eliminated middle management and account executives—you speak directly with the senior design and technical leads shaping your product.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work remotely with ambitious founders and business owners across the United Kingdom, North America, Europe, the Middle East, and Australia with scheduled milestone reviews and transparent updates.",
  },
  {
    q: "Do you build CMS websites (WordPress, Shopify, Wix) as well as custom-coded sites and mobile apps?",
    a: "Yes. We recommend the right architecture for your goals: bespoke builds on WordPress, Shopify, Wix Studio, Webflow, or Squarespace when easy self-editing or e-commerce operations matter most; custom hand-coded websites when sub-800ms speed and tailored portals are essential; and end-to-end iOS & Android mobile app design and development.",
  },
  {
    q: "What is your policy on code, CMS account, and design ownership?",
    a: "You own 100% of all intellectual property, Figma design files, web or mobile source code, and full admin control of your WordPress, Shopify, Wix, and app store accounts the moment final payment is complete.",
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
        "Custom websites, WordPress/Shopify/Wix stores, and mobile apps built to win clients and build authority.",
      mainEntity: {
        "@type": "Organization",
        name: "Creative Realm Designs",
        url: baseUrl,
        logo: `${baseUrl}/brand/creative-realm-logo.svg`,
        description:
          "Independent digital studio building custom websites, CMS stores, mobile apps, and Google SEO systems.",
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
        <div className="py-20 px-4 sm:px-10 md:px-20">
          <div className="max-w-7xl mx-auto">
            {/* 1. Full-Agency Positioned Hero */}
            <header className="mb-20 flex flex-col md:flex-row gap-12 items-center">
              <HeroEntrance className="w-full md:w-1/2">
                <span className="mono-label text-[#ff7759] mb-3 block">
                  Direct Studio Partnership
                </span>
                <h1 className="product-display text-[2.25rem] sm:text-5xl lg:text-[3.75rem] text-[#212121] mb-6">
                  Websites, Stores &amp; Mobile Apps{" "}
                  <span className="text-[#ff7759]">
                    Built to Win Clients and Authority
                  </span>
                </h1>
                <p className="text-[#616161] text-base sm:text-lg font-sans leading-relaxed mb-5">
                  Creative Realm Designs is an independent digital product
                  agency specializing in Custom Websites, WordPress, Shopify &amp;
                  Wix platforms, and iOS &amp; Android Mobile Apps. We partner
                  directly with founders and growing businesses to replace slow,
                  cluttered digital experiences with fast, conversion-ready
                  platforms.
                </p>
                <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed mb-8">
                  We stripped away typical agency bloat. You will never deal
                  with commission-driven account managers or junior handoffs. You
                  collaborate directly with the senior designers and engineers
                  focused on your commercial growth.
                </p>

                <div className="flex flex-wrap gap-5 items-center">
                  <ProposalDialog>
                    <button
                      type="button"
                      className="btn-primary text-sm px-8 py-3 min-h-[44px] font-medium cursor-pointer"
                    >
                      Book a Free Strategy Call
                    </button>
                  </ProposalDialog>
                  <Link
                    href="/portfolio"
                    className="btn-secondary group text-sm inline-flex items-center gap-1.5"
                  >
                    <span>View Case Studies</span>
                    <ArrowRight size={13} className="inline cr-arrow-nudge" aria-hidden="true" />
                  </Link>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.08} className="w-full md:w-1/2 md:pl-8">
                <div className="p-3 aspect-[4/5] relative rounded-[16px] overflow-hidden bg-[#eeece7] border border-[#d9d9dd]">
                  <div className="relative w-full h-full rounded-[12px] overflow-hidden">
                    <Image
                      src="/about-hero.png"
                      alt="Creative Realm studio workspace and design collaboration"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-6 left-6 right-6 p-5 rounded-[8px] bg-white border border-[#d9d9dd] text-[#212121]">
                      <div className="font-mono text-xs uppercase tracking-[0.02em] text-[#ff7759] mb-1">
                        Our Studio Benchmark
                      </div>
                      <div className="text-[#212121] font-sans text-xs sm:text-sm">
                        Every interface, store, and mobile flow is purposefully
                        crafted to convert visitors into booked client inquiries.
                      </div>
                    </div>
                  </div>
                </div>
              </HeroEntrance>
            </header>

            {/* 2. Values Grid: Core Principles */}
            <section
              className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 py-20 border-y border-[#d9d9dd] mb-20 cv-auto"
              aria-labelledby="values-heading"
            >
              <div className="md:col-span-3 text-center mb-4">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Why Founders Choose Us
                </span>
                <h2
                  id="values-heading"
                  className="section-heading text-3xl sm:text-4xl text-[#212121]"
                >
                  Why Business Owners Work With Us Directly
                </h2>
              </div>

              {[
                {
                  title: "Direct Senior Collaboration",
                  desc: "You collaborate directly with the senior designers and engineers building your website, store, or mobile app. No account reps and no junior handoffs.",
                },
                {
                  title: "Right Platform & 100% Ownership",
                  desc: "Whether you need a custom sub-second website, Shopify/WordPress store, or iOS & Android app, you own 100% of your files, code, and accounts.",
                },
                {
                  title: "Day-1 Google Search Visibility",
                  desc: "We build structured search blueprints, clean mobile ergonomics, and fast loading from day one so buyers find your business ahead of competitors.",
                },
              ].map((principle) => (
                <div
                  key={principle.title}
                  className="p-7 sm:p-8 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] transition-colors"
                >
                  <h3 className="feature-heading text-2xl text-[#212121] mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-[#616161] text-sm leading-relaxed font-sans">
                    {principle.desc}
                  </p>
                </div>
              ))}
            </section>

            {/* 3. Standardized 3-Step Delivery Process */}
            <section
              className="mb-20 cv-auto"
              aria-labelledby="about-process-heading"
            >
              <DeliveryProcessSteps
                headingId="about-process-heading"
                eyebrow="How It Works"
                heading="Simple 3-Step Delivery Process"
                description="Predictable milestones, weekly live previews, and clear timelines across Custom Websites, WordPress/Shopify/Wix, and Mobile Apps."
              />
            </section>

            {/* 4. Dedicated Specialists on Every Project */}
            <section
              className="mb-20 cv-auto"
              aria-labelledby="team-heading"
            >
              <div className="text-center mb-12 sm:mb-14">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Direct Accountability
                </span>
                <h2
                  id="team-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121]"
                >
                  Dedicated Senior Leads on Every Project
                </h2>
                <p className="text-[#616161] font-sans text-sm sm:text-base max-w-xl mx-auto mt-3">
                  Every project is delivered directly by senior specialists across
                  UI/UX design, web &amp; mobile engineering, and organic search
                  growth.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[
                  {
                    role: "UI/UX Design Lead",
                    lead: "Visual Architecture",
                    icon: Palette,
                    focus: "Web & App Prototypes · Conversion Flow",
                    desc: "Shapes clean, authoritative websites, stores, and mobile app experiences that establish immediate credibility and drive inquiries.",
                  },
                  {
                    role: "Web & Mobile Engineering Lead",
                    lead: "Technical Development",
                    icon: Code2,
                    focus: "Custom Web · CMS Stores · iOS & Android",
                    desc: "Builds sub-second custom websites, lean WordPress/Shopify/Wix stores, and smooth cross-platform mobile applications.",
                  },
                  {
                    role: "SEO & Growth Lead",
                    lead: "Organic Search Growth",
                    icon: Search,
                    focus: "Google Indexing · Regional Search · Speed",
                    desc: "Structures site architecture and technical signals so your business ranks at the top of Google searches for high-intent client queries.",
                  },
                ].map((discipline) => (
                  <div
                    key={discipline.role}
                    className="p-7 sm:p-8 rounded-[8px] bg-white border border-[#d9d9dd] flex flex-col justify-between hover:border-[#17171c] transition-colors"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#212121] mb-6">
                        <discipline.icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#ff7759] block mb-1.5">
                        {discipline.lead}
                      </span>
                      <h3 className="feature-heading text-2xl text-[#212121] mb-3">
                        {discipline.role}
                      </h3>
                      <p className="text-[#616161] text-sm font-sans leading-relaxed mb-6">
                        {discipline.desc}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#d9d9dd]">
                      <div className="text-xs font-mono text-[#616161]">
                        {discipline.focus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Agency Commitments: Soft Stone Band (#eeece7) with #ffffff Cards */}
            <section
              className="p-6 sm:p-14 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] text-[#212121] mb-20 cv-auto"
              aria-labelledby="commitments-heading"
            >
              <div className="max-w-4xl mx-auto text-center">
                <div className="w-14 h-14 rounded-full bg-white border border-[#d9d9dd] flex items-center justify-center text-[#003c33] mx-auto mb-4">
                  <ShieldCheck className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2
                  id="commitments-heading"
                  className="section-heading text-2xl sm:text-4xl text-[#212121] mb-4"
                >
                  Our 4 Binding Studio Commitments
                </h2>
                <p className="text-[#616161] text-sm sm:text-base font-sans max-w-xl mx-auto mb-8">
                  Clear contractual standards protecting your investment, your
                  ownership, and your launch timeline.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mt-8">
                  {[
                    {
                      title: "100% Code, Account & Asset Ownership",
                      desc: "You own all source code, Figma design files, and full admin accounts upon completion. Zero monthly agency lock-in.",
                    },
                    {
                      title: "98+ Speed & Smooth UX Benchmark",
                      desc: "We refuse to ship sluggish builds. Every custom site opens in under a second, and every CMS store or app is tuned for mobile.",
                    },
                    {
                      title: "Transparent & Flexible Pricing",
                      desc: "Clear baseline pricing with open discussion. We align deliverables, timelines, and investment collaboratively before work begins.",
                    },
                    {
                      title: "Direct Senior Communication",
                      desc: "Speak directly with senior designers and engineers. No account managers or game of telephone.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-5 rounded-[8px] bg-white border border-[#d9d9dd]"
                    >
                      <CheckCircle2
                        className="text-[#003c33] w-5 h-5 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-[#212121] font-medium font-sans text-sm">
                          {item.title}
                        </h3>
                        <p className="text-[#616161] text-xs font-sans mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. FAQs */}
            <section
              className="max-w-4xl mx-auto mb-20 cv-auto"
              aria-labelledby="about-faq-heading"
            >
              <div className="text-center mb-12">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Studio Background
                </span>
                <h2
                  id="about-faq-heading"
                  className="section-heading text-3xl sm:text-4xl text-[#212121]"
                >
                  Frequently Asked Questions About Our Studio
                </h2>
              </div>

              <div className="space-y-3.5">
                {aboutFaqs.map((faq, i) => (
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
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* 7. Follow Studio Channels */}
            <section
              className="p-6 sm:p-12 rounded-[22px] bg-white border border-[#d9d9dd]"
              aria-labelledby="about-social-heading"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                  <span className="mono-label text-[#ff7759] mb-2 block">
                    Connect &amp; Follow
                  </span>
                  <h2
                    id="about-social-heading"
                    className="card-heading text-2xl sm:text-3xl text-[#212121]"
                  >
                    Follow Our Design Drops &amp; Studio Updates
                  </h2>
                </div>
                <p className="text-[#616161] text-sm font-sans max-w-md">
                  We share design breakdowns, website speed &amp; conversion
                  tips, and agency insights across our official verified profiles.
                </p>
              </div>
              <SocialCardGrid />
            </section>
          </div>
        </div>

        {/* 8. Unified Deep Green Pre-Footer CTA */}
        <PreFooterCta
          headingId="about-cta-heading"
          eyebrow="Get Started"
          headlineStart="Ready to Build a Platform "
          headlineAccent="That Drives Real Inquiries?"
          description="Tell us about your website, online store, or mobile app goals. We'll map out your fastest path to launch with a clear, tailored quote in 24 hours."
          secondaryHref="/portfolio"
          secondaryLabel="View Client Case Studies"
        />
      </div>
    </>
  );
}
