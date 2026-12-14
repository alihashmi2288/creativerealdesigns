import Link from "next/link";
import type { Metadata } from "next";
import {
  Code2,
  Search,
  Layers,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  Gauge,
  ShieldCheck,
  TrendingUp,
  Clock,
  Plus,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import ProposalDialog from "@/components/ProposalDialog";
import PackagesShowcase from "@/components/PackagesShowcase";
import DeliveryProcessSteps from "@/components/DeliveryProcessSteps";
import CaseStudyMockup from "@/components/CaseStudyMockup";
import PreFooterCta from "@/components/PreFooterCta";
import { RegionalPrice, LocalizedPriceText } from "@/components/RegionalPrice";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import type { RegionalPriceKey } from "@/src/config/regionalPricing";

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

const coreServices: {
  title: string;
  subtitle: string;
  priceKey: RegionalPriceKey;
  icon: typeof Code2;
  desc: string;
  bullets: string[];
  href: string;
  cta: string;
}[] = [
  {
    title: "Custom Websites",
    subtitle: "Maximum speed & zero templates",
    priceKey: "service-web-development",
    icon: Code2,
    desc: "Designed from scratch around your business so pages open in under a second and turn visitors into booked calls.",
    bullets: [
      "Original design tailored to your brand",
      "Loads in under 1 second on phones & desktop",
      "100% yours with zero monthly builder fees",
    ],
    href: "/services#comparison",
    cta: "Explore Custom Websites",
  },
  {
    title: "WordPress, Shopify & Wix",
    subtitle: "Easy to edit yourself",
    priceKey: "service-cms-website-design",
    icon: Layers,
    desc: "Clean, custom-branded business websites and online stores on WordPress, Shopify, Wix, Webflow, or Squarespace.",
    bullets: [
      "Custom storefront or business site—never generic",
      "Simple self-editing with short video guides",
      "Smooth mobile browsing & fast checkout",
    ],
    href: "/services#cms-platforms",
    cta: "Explore Website Platforms",
  },
  {
    title: "Mobile Apps (iOS & Android)",
    subtitle: "Design & full app launch",
    priceKey: "service-mobile-app-design",
    icon: Smartphone,
    desc: "From clickable prototypes you can test on your phone to complete iPhone and Android apps launched in the stores.",
    bullets: [
      "Clickable phone designs before writing code",
      "Full app build with logins, payments & alerts",
      "Complete Apple App Store & Google Play launch",
    ],
    href: "/services#mobile-apps",
    cta: "Explore Mobile Apps",
  },
  {
    title: "Google SEO & Speed",
    subtitle: "Get found ahead of competitors",
    priceKey: "service-seo-services",
    icon: Search,
    desc: "Clear site structure and speed fixes so local and online buyers find your business when they search Google.",
    bullets: [
      "Ready to appear on Google from launch day",
      "Fix slow pages that make phone visitors leave",
      "Structured around what real customers search",
    ],
    href: "/packages",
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

      {/* 1. Hero Section — Pure White Canvas with Space Grotesk 400 & Coral Accent */}
      <section
        className="relative flex items-center justify-center text-center px-4 sm:px-12 md:px-20 overflow-hidden py-20 bg-white"
        aria-labelledby="hero-title"
      >
        <HeroBackground />

        <div className="w-full max-w-5xl min-w-0 z-10 px-1 sm:px-4">
          <div className="mb-5">
            <span className="mono-label text-[#ff7759]">
              Websites · WordPress, Shopify &amp; Wix · Mobile Apps
            </span>
          </div>

          <h1
            id="hero-title"
            className="hero-display text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6rem] text-[#212121] mb-6 sm:mb-7"
          >
            Websites &amp; Apps
            <br />
            <span className="text-[#ff7759]">Built to Rank Fast</span>
            <br />
            and Win More Clients
          </h1>

          <p className="text-base sm:text-lg md:text-[18px] text-[#616161] max-w-2xl mx-auto mb-8 sm:mb-10 font-normal leading-[1.5] font-sans">
            We design and build fast custom websites, easy-to-edit WordPress,
            Shopify &amp; Wix sites, and iPhone &amp; Android apps that show up
            on Google and turn visitors into paying customers.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6">
            <ProposalDialog>
              <button
                type="button"
                className="btn-primary w-full sm:w-auto text-sm px-7 sm:px-8 py-3 cursor-pointer font-medium"
                aria-label="Book a Free Strategy Call with Creative Realm"
              >
                <span>Book a Free Strategy Call</span>
              </button>
            </ProposalDialog>
            <Link
              href="/portfolio"
              prefetch={false}
              className="btn-secondary text-sm sm:text-base inline-flex items-center gap-1.5"
              aria-label="View Verified Case Studies: Client outcomes and performance data"
            >
              <span>View Verified Case Studies</span>
              <ArrowRight className="w-4 h-4 ml-0.5 inline shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* High-Contrast Trust Strip (#616161 text + #003c33 icons) */}
          <div className="mt-14 sm:mt-16 pt-8 border-t border-[#d9d9dd] grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <Gauge
                className="text-[#003c33] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Under-1s Load
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <TrendingUp
                className="text-[#003c33] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Ranks on Google
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <ShieldCheck
                className="text-[#003c33] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                100% Ownership
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[#616161] min-w-0">
              <Clock
                className="text-[#003c33] w-4 h-4 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-normal uppercase tracking-[0.02em] sm:whitespace-nowrap text-[#616161]">
                Fixed Timelines
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Build — Pure White Canvas with Soft Stone Speed Proof */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white border-t border-[#d9d9dd] cv-auto"
        aria-labelledby="disciplines-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="mono-label text-[#ff7759] mb-3 block">
              What We Build
            </span>
            <h2
              id="disciplines-heading"
              className="section-display text-3xl md:text-5xl text-[#212121] mb-4"
            >
              Everything You Need to Win Customers Online
            </h2>
            <p className="text-[#616161] font-sans text-base max-w-2xl mx-auto">
              Whether you need a custom website, a store you can update yourself,
              or a mobile app, we design and build it around real business results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-14">
            {coreServices.map((service) => (
              <div
                key={service.title}
                className="p-6 sm:p-8 min-w-0 flex flex-col justify-between rounded-[8px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors duration-200 group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="size-11 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#212121] shrink-0">
                      <service.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#212121] bg-[#eeece7] border border-[#d9d9dd] px-3 py-1 rounded-[8px] tabular-nums max-w-full">
                      <RegionalPrice priceKey={service.priceKey} />
                    </span>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#616161] block mb-1.5">
                    {service.subtitle}
                  </span>
                  <h3 className="card-heading text-2xl sm:text-[28px] text-[#212121] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#616161] text-sm sm:text-base leading-relaxed font-sans mb-5">
                    {service.desc}
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-[#d9d9dd] mb-6">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm text-[#212121] font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#003c33] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  prefetch={false}
                  className="btn-secondary text-sm inline-flex items-center gap-1.5 w-fit"
                  aria-label={`${service.cta}: ${service.title}`}
                >
                  <span>{service.cta}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile Speed Proof Strip — Soft Stone (#eeece7) 22px Band */}
          <div className="p-6 sm:p-10 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Why Speed Matters on Mobile
              </span>
              <h3 className="card-heading text-2xl sm:text-[32px] text-[#212121] mb-3">
                Slow Websites Lose Half Your Mobile Visitors Before They Read a Word.
              </h3>
              <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
                Over 60% of customers check your business on their phone first.
                We build clean, fast pages that open in under a second—so people
                stay, trust your brand, and reach out instead of clicking back to
                a competitor.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
                <div className="text-xl sm:text-3xl font-normal font-display text-[#003c33] mb-1 tabular-nums">
                  98+
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#616161] font-mono leading-tight">
                  Phone Speed Score
                </div>
              </div>
              <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
                <div className="text-xl sm:text-3xl font-normal font-display text-[#212121] mb-1 tabular-nums">
                  &lt;0.8s
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#616161] font-mono leading-tight">
                  Mobile Load Time
                </div>
              </div>
              <div className="p-3 sm:p-4 rounded-[8px] bg-white border border-[#d9d9dd] text-center min-w-0">
                <div className="text-xl sm:text-3xl font-normal font-display text-[#212121] mb-1">
                  Day 1
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.02em] text-[#616161] font-mono leading-tight">
                  Google Ready
                </div>
              </div>
              <div className="col-span-3 px-4 py-2.5 rounded-[8px] bg-white border border-[#d9d9dd] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-sans">
                <span className="text-[#616161]">
                  Typical slow template:{" "}
                  <strong className="font-medium text-[#212121]">4.2s</strong>
                </span>
                <span className="font-mono text-[#003c33]">
                  Our builds: &lt;0.8s
                </span>
              </div>
            </div>
          </div>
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
                  Clear Starting Prices—Tailored to Your Goals
                </h3>
                <p className="text-[#616161] font-sans text-sm max-w-xl mx-auto">
                  Switch tabs below to compare transparent starting prices across
                  custom websites, CMS stores, and mobile apps in your local currency.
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
          </DeliveryProcessSteps>
        </div>
      </section>

      {/* 4. Real Client Results & Static 3-Column Reviews Grid */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white border-b border-[#d9d9dd] cv-auto"
        aria-labelledby="portfolio-teaser-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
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
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
            {featuredProjects.map((project) => (
              <div
                key={project.title}
                className="p-6 flex flex-col justify-between rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] transition-colors duration-200"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-[14px] overflow-hidden mb-5 bg-white border border-[#d9d9dd]">
                    <CaseStudyMockup variant={project.mockupVariant} />
                    <div className="absolute top-3 right-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.02em] px-2.5 py-1 rounded-[8px] bg-white text-[#212121] border border-[#ffad9b]">
                        {project.tag}
                      </span>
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
                    <div className="pt-2 border-t border-[#d9d9dd]">
                      <span className="font-medium text-[#003c33]">Result: </span>
                      <span className="text-[#212121]">
                        {project.result}
                      </span>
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
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="pt-16 border-t border-[#d9d9dd]">
            <div className="text-center mb-10">
              <span className="mono-label text-[#ff7759] mb-2 block">
                Client Reviews
              </span>
              <h3 className="section-heading text-2xl md:text-4xl text-[#212121]">
                What Our Clients Say
              </h3>
            </div>
            <div className="-mx-4 sm:-mx-8">
              <TestimonialMarquee />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Top 4 FAQs */}
      <section
        className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
        aria-labelledby="home-faq-heading"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="mono-label text-[#ff7759] mb-2 block">
              Quick Answers
            </span>
            <h2
              id="home-faq-heading"
              className="section-heading text-3xl sm:text-5xl text-[#212121]"
            >
              Common Questions Before Getting Started
            </h2>
          </div>

          <div className="space-y-3.5">
            {homeFaqs.map((faq, i) => (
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

      {/* 6. Unified Deep Green Pre-Footer CTA */}
      <PreFooterCta
        headingId="cta-heading"
        eyebrow="Start Your Project"
        headlineStart="Ready for a Website or App "
        headlineAccent="That Brings In More Customers?"
        description="Book a free strategy call. We'll listen to your goals and map out the clearest, fastest path to launch with a transparent fixed quote."
        secondaryHref="/packages"
        secondaryLabel="Compare All Packages"
      />
    </div>
  );
}
