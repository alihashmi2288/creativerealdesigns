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
import HeroTicker from "@/components/HeroTicker";
import ProposalDialog from "@/components/ProposalDialog";
import PackagesShowcase from "@/components/PackagesShowcase";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import CaseStudyMockup from "@/components/CaseStudyMockup";
import PreFooterCta from "@/components/PreFooterCta";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import MobileSpeedProof from "@/components/MobileSpeedProof";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceIndexList, { type ServiceIndexItem } from "@/components/ServiceIndexList";
import {
  HeroEntrance,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
  SplitHeadlineReveal,
  ScrollScaleBand,
  MagneticWrap,
  TactileCard,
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
    a: "Custom websites and WordPress, Shopify, or Wix sites start at $500, with full growth sites and online stores at $1,500 and larger custom builds at $3,000+. Mobile app design starts at $700, full iPhone & Android apps start at $2,000, and advanced products start at $4,000+. Every quote is tailored to your exact goals.",
  },
  {
    q: "Should I pick WordPress / Shopify / Wix or a Custom Website?",
    a: "Pick Shopify for an online store, or WordPress or Wix if you want a familiar editor to update pages yourself. Pick a Custom Website if you want maximum speed, unique features, and zero monthly builder fees—we'll recommend the honest best fit on your free call.",
  },
  {
    q: "How long does it take to launch?",
    a: "WordPress and Wix websites usually launch in 1 to 2 weeks, while Shopify stores and custom websites take 2 to 5 weeks. Mobile app designs finish in 2 to 3 weeks, and full iPhone & Android apps launch in 5 to 8 weeks with weekly previews.",
  },
  {
    q: "Will I fully own my website, store, or app?",
    a: "Yes—100%. Once complete, you own your domain, design files, code, and full admin logins for WordPress, Shopify, Wix, and app store accounts with zero lock-in.",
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
    href: "/services#comparison",
    cta: "Explore Custom Websites",
  },
  {
    title: "WordPress, Shopify & Wix",
    priceKey: "service-cms-website-design",
    desc: "Custom-branded stores and business sites your team can edit easily, delivered with short walkthrough videos.",
    href: "/services#cms-platforms",
    cta: "Explore Website Platforms",
  },
  {
    title: "iOS & Android apps",
    priceKey: "service-mobile-app-design",
    desc: "Clickable phone prototypes before code, followed by full engineering and App Store / Google Play launch.",
    href: "/services#mobile-apps",
    cta: "Explore Mobile Apps",
  },
  {
    title: "Google SEO & speed",
    priceKey: "service-seo-services",
    desc: "Technical site structure and mobile speed fixes built around what local and online buyers actually search.",
    href: "/services#seo-growth",
    cta: "Explore Google SEO",
  },
];

const featuredProjects: {
  title: string;
  category: string;
  tag: string;
  problem: string;
  solution: string;
  result: string;
  mockupVariant: "ecommerce" | "saas" | "portfolio";
  slug: string;
}[] = [
  {
    title: "Lumina Studio Online Store",
    category: "Fast Online Storefront",
    tag: "+42% Mobile Orders",
    problem:
      "Slow 4.6s WordPress store drove high mobile cart abandonment and lost sales.",
    solution:
      "Built a custom, instant-loading storefront with clean browsing and a 1-tap checkout.",
    result:
      "620ms mobile load, 35% lower checkout drop-off, and +42% mobile orders in 30 days.",
    mockupVariant: "ecommerce",
    slug: "lumina-e-commerce",
  },
  {
    title: "Vantage Analytics Software Platform",
    category: "Business Website & Design",
    tag: "Sub-0.8s Load Speed",
    problem:
      "Complex messaging hid product value, stalling enterprise demo bookings from qualified visitors.",
    solution:
      "Redesigned the layout cleanly and built a fast website with interactive product previews.",
    result:
      "Under 0.8s load time and +115% qualified demo requests within 8 weeks.",
    mockupVariant: "saas",
    slug: "vantage-saas",
  },
  {
    title: "Apex Architectural Group Portfolio",
    category: "Custom Portfolio & Google SEO",
    tag: "48+ Top 3 Rankings",
    problem:
      "No organic Google visibility for commercial architecture searches in their city.",
    solution:
      "Built an instant-loading visual portfolio with local Google search optimization.",
    result:
      "48+ top-3 local Google rankings and 28 high-value inquiries in Q1.",
    mockupVariant: "portfolio",
    slug: "creative-folio",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Hero Section — Architectural Curved Arcs, Capability Ticker & Dual Brand CTAs */}
      <section
        className="relative flex items-center justify-center text-center px-4 sm:px-10 md:px-16 overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-24 min-h-[680px] sm:min-h-[760px] bg-white"
        aria-labelledby="hero-title"
      >
        <HeroBackground />

        <div className="w-full max-w-4xl min-w-0 z-10 px-1 sm:px-4">
          <HeroEntrance delay={0} y={8} className="mb-7">
            <HeroTicker />
          </HeroEntrance>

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
            <p className="text-base sm:text-[17px] text-[#616161] max-w-[490px] mx-auto mb-9 font-normal leading-[1.5] font-sans">
              Custom websites, Shopify &amp; WordPress stores, and iOS &amp;
              Android apps engineered to open in under a second and bring in
              booked client calls.
            </p>
          </HeroEntrance>

          {/* Dual High-Craft CTA Row: Primary Pill + Interactive 15-Min Call Pill */}
          <HeroEntrance
            delay={0.26}
            y={12}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
          >
            <MagneticWrap className="w-full sm:w-auto max-w-[320px]">
              <Link
                href="/packages"
                prefetch={false}
                className="inline-flex items-center justify-center w-full sm:w-auto h-[56px] px-8 rounded-full bg-[#17171c] text-white text-[15px] font-medium font-sans hover:bg-black hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(23,23,28,0.14)] active:scale-[0.97] transition-[background-color,transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                View Packages
              </Link>
            </MagneticWrap>

            <MagneticWrap className="w-full sm:w-auto max-w-[320px]">
              <ProposalDialog>
                <button
                  type="button"
                  aria-label="Book a free 15-minute strategy call with Creative Realm"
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
                      Chat for 15 minutes
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#616161] font-sans mt-0.5">
                      <span
                        className="size-2 rounded-full bg-[#003c33] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Book a free call</span>
                    </span>
                  </span>
                </button>
              </ProposalDialog>
            </MagneticWrap>
          </HeroEntrance>

          <HeroEntrance delay={0.31} y={8} className="mt-5">
            <Link
              href="/portfolio"
              prefetch={false}
              className="btn-secondary group text-sm inline-flex items-center gap-1.5"
              aria-label="View Verified Case Studies: Client outcomes and performance data"
            >
              <span>View verified case studies</span>
              <ArrowRight
                className="w-3.5 h-3.5 inline shrink-0 cr-arrow-nudge"
                aria-hidden="true"
              />
            </Link>
          </HeroEntrance>

          {/* High-Contrast Trust Strip (#616161 text + #212121 icons) */}
          <HeroEntrance delay={0.36} y={10}>
            <div className="mt-14 sm:mt-16 pt-8 border-t border-[#d9d9dd] grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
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
        className="py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#d9d9dd] cv-auto"
        aria-labelledby="disciplines-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end mb-12">
            <h2
              id="disciplines-heading"
              className="md:col-span-6 section-display text-3xl sm:text-5xl text-[#212121]"
            >
              What we build
            </h2>
            <p className="md:col-span-6 md:text-right text-[#616161] font-sans text-base sm:text-lg leading-relaxed">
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

      {/* 3. How It Works + Transparent Pricing in Deep Green Band (#003c33) */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-[#003c33] text-white cv-auto"
        aria-labelledby="milestones-heading"
      >
        <div className="max-w-7xl mx-auto">
          <DeliveryProcessSteps
            headingId="milestones-heading"
            eyebrow="How It Works"
            heading="From First Call to Live Launch in Three Simple Steps"
            description="No guesswork and no surprise bills—you review working progress every week until launch."
            className="!p-0 !border-0 !rounded-none"
          >
            {/* Flat White Pricing Container Inside Deep Green Band */}
            <ScrollScaleBand>
            <div
              className="p-6 sm:p-10 rounded-[22px] bg-white text-[#212121] border border-[#195d52]"
              aria-labelledby="pricing-heading"
            >
              <div className="text-center mb-8">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Transparent Pricing
                </span>
                <h3
                  id="pricing-heading"
                  className="section-heading text-2xl sm:text-4xl text-[#212121] mb-2"
                >
                  Clear Starting Prices, Tailored to Your Goals
                </h3>
                <p className="text-[#616161] font-sans text-sm max-w-xl mx-auto">
                  Switch tabs below to compare starting estimates across custom
                  websites, CMS stores, mobile apps, and Google SEO in your
                  local currency.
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

      {/* 4. Real Client Results & Static 3-Column Reviews Grid */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#d9d9dd] cv-auto"
        aria-labelledby="portfolio-teaser-heading"
      >
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-xl">
              <span className="mono-label text-[#ff7759] mb-2.5 block">
                Proven Work
              </span>
              <h2
                id="portfolio-teaser-heading"
                className="section-display text-3xl md:text-5xl text-[#212121]"
              >
                Real Results for Real Businesses
              </h2>
            </div>
            <Link
              href="/portfolio"
              prefetch={false}
              className="btn-pill-outline text-xs px-6 py-2.5 min-h-[44px] group flex items-center gap-2 font-medium"
              aria-label="View All Case Studies: Selected client portfolio"
            >
              <span>View All Case Studies</span>
              <ArrowRight size={13} className="cr-arrow-nudge" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.title} className="flex">
              <TactileCard className="w-full flex">
              <div
                className="group w-full p-6 flex flex-col justify-between rounded-[12px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] transition-colors duration-150"
              >
                <div>
                  <div className="rounded-[8px] overflow-hidden mb-5 bg-[#eeece7] border border-[#d9d9dd] flex flex-col">
                    <div className="px-3.5 pt-3 pb-1 flex justify-end bg-[#eeece7]">
                      <span className="font-mono text-[11px] uppercase tracking-[0.02em] px-2.5 py-1 rounded-[8px] bg-white text-[#212121] border border-[#ffad9b]">
                        {project.tag}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full">
                      <CaseStudyMockup variant={project.mockupVariant} />
                    </div>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#ff7759] block mb-1.5">
                    {project.category}
                  </span>
                  <h3 className="feature-heading text-2xl text-[#212121] mb-3">
                    {project.title}
                  </h3>

                  <div className="space-y-2 mb-5 text-xs font-sans leading-relaxed">
                    <div>
                      <span className="font-medium text-[#212121]">
                        Problem:{" "}
                      </span>
                      <span className="text-[#616161]">{project.problem}</span>
                    </div>
                    <div>
                      <span className="font-medium text-[#212121]">
                        Solution:{" "}
                      </span>
                      <span className="text-[#616161]">{project.solution}</span>
                    </div>
                    <div className="pt-2 border-t border-[#d9d9dd] font-medium text-[#212121]">
                      <span>Result: </span>
                      <span>{project.result}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/portfolio/${project.slug}`}
                  prefetch={false}
                  className="btn-secondary text-sm inline-flex items-center gap-1.5 w-fit"
                  aria-label={`View Case Study: ${project.title}`}
                >
                  <span>View Case Study</span>
                  <ArrowRight size={13} className="cr-arrow-nudge" aria-hidden="true" />
                </Link>
              </div>
              </TactileCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <ScrollReveal className="pt-16 border-t border-[#d9d9dd]">
            <div className="text-center mb-10">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Client Reviews
              </span>
              <h3 className="section-heading text-2xl md:text-4xl text-[#212121]">
                What Our Clients Say
              </h3>
            </div>
            <div className="w-full overflow-hidden">
              <TestimonialMarquee />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Top 4 FAQs */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-12">
            <span className="mono-label text-[#ff7759] mb-2 block">
              Quick Answers
            </span>
            <h2
              id="home-faq-heading"
              className="section-heading text-3xl sm:text-5xl text-[#212121]"
            >
              Common Questions Before Getting Started
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <FaqAccordion items={homeFaqs} />
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Unified Deep Green Pre-Footer CTA */}
      <PreFooterCta
        headingId="cta-heading"
        eyebrow="Start Your Project"
        headlineStart="Ready for a Website or App "
        headlineAccent="That Brings In More Customers?"
        description="Book a free strategy call. We'll listen to your goals and map out the clearest, fastest path to launch with a clear, tailored quote."
        secondaryHref="/packages"
        secondaryLabel="Compare All Packages"
      />
    </div>
  );
}
