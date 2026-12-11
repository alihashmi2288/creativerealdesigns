import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { 
  Palette, 
  Code2, 
  Search, 
  Layers,
  Smartphone,
  Cpu,
  ArrowRight, 
  CheckCircle2, 
  Gauge, 
  ShieldCheck, 
  TrendingUp, 
  Clock 
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import BlurText from "@/components/react-bits/BlurText";
import CountUp from "@/components/react-bits/CountUp";
import ProposalDialog from "@/components/ProposalDialog";
import PackagesShowcase from "@/components/PackagesShowcase";
import { LocalizedPriceText } from "@/components/RegionalPrice";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Custom Websites, CMS & Mobile Apps | Creative Realm Designs",
  description: "We design and build high-speed custom websites, tailored CMS platforms (WordPress, Shopify, Wix & more), and iOS & Android mobile apps engineered to rank on Google and win clients.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Custom Websites, CMS & Mobile Apps | Creative Realm Designs",
    description: "We design and build high-speed custom websites, tailored CMS platforms (WordPress, Shopify, Wix & more), and iOS & Android mobile apps engineered to rank on Google and win clients.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/clean-design.png",
        width: 1200,
        height: 630,
        alt: "Creative Realm Designs - Custom High-Speed Websites and Google SEO",
      },
    ],
  },
};

const homeFaqs = [
  {
    q: "How much does a website or mobile app cost?",
    a: "Our transparent baseline packages cover every stage: custom websites and CMS websites (WordPress, Shopify, Wix, Squarespace, Webflow) start at $500 for Starter / CMS Launch, $1,500 for Growth Engine & Shopify stores, and $3,000+ for Scale & Enterprise platforms. Mobile app packages start at $700 for UI/UX Design Sprints, $2,000 for MVP iOS & Android builds, and $4,000+ for Full-Scale Mobile Products. All figures are flexible guidelines—we discuss your exact requirements and tailor pricing and deliverables together.",
  },
  {
    q: "Which CMS platforms do you design and build websites on?",
    a: "We design and build custom-branded websites across WordPress (including WooCommerce), Shopify & Shopify Plus, Wix & Wix Studio, Webflow, Squarespace, Framer, and Headless CMS platforms (Sanity, Strapi, Contentful). Every CMS site is crafted from scratch for your brand, kept lean for fast mobile loading, and handed over with easy video editing guides.",
  },
  {
    q: "Do you offer both Mobile App UI/UX Design and Mobile App Development?",
    a: "Yes. We provide standalone Mobile App UI/UX Design Sprints ($700) delivering interactive Figma prototypes and Apple HIG / Material 3 design systems, as well as full end-to-end iOS & Android Mobile App Development ($2,000 for MVP builds and $4,000+ for Full-Scale products) using React Native, Flutter, or native Swift/Kotlin—including backend APIs and App Store & Google Play launch.",
  },
  {
    q: "How long does it take to launch a website or mobile app?",
    a: "WordPress, Wix, and Squarespace launches take 1 to 2 weeks; Shopify stores and multi-page CMS sites take 2 to 4 weeks; custom hand-coded websites launch in 2 to 5 weeks. Mobile App UI/UX Design Sprints finish in 2 to 3 weeks, and full iOS & Android MVP apps launch in 5 to 8 weeks with weekly working builds.",
  },
  {
    q: "Do we own 100% of our code, CMS accounts, and design assets?",
    a: "Yes. You hold complete legal ownership of your custom web or mobile source code, Figma design files, brand graphics, and full super-admin control of your WordPress, Shopify, Wix, and app store accounts immediately upon final payment. We never lock clients into proprietary agencies.",
  },
  {
    q: "How does Creative Realm help our website rank on Google?",
    a: "Whether we build on custom code, WordPress, Shopify, or Wix, we embed technical SEO directly before launch—structured Schema.org markup, clean semantic headings, Core Web Vitals speed tuning, XML sitemaps, and Google Search Console verification so your highest-margin pages start gaining visibility quickly.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": homeFaqs.map((faq) => ({
    "@type": "Question",
    "name": faq.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.a,
    },
  })),
};

const featuredProjects = [
  {
    title: "Lumina Studio Online Store",
    category: "High-Speed E-Commerce Storefront",
    tag: "+42% Mobile Orders",
    problem: "Slow 4.6s WordPress store drove high mobile cart abandonment and lost sales.",
    solution: "Built a custom, instant-loading storefront with clean browsing and a 1-tap checkout.",
    result: "620ms mobile load, 35% lower checkout drop-off, and +42% mobile orders in 30 days.",
    image: "/projects/ecommerce.png",
    slug: "lumina-e-commerce",
  },
  {
    title: "Vantage Analytics Software Platform",
    category: "Corporate Web Platform & UI Design",
    tag: "Sub-0.8s Global Load",
    problem: "Complex messaging hid product value, stalling enterprise demo bookings from qualified visitors.",
    solution: "Redesigned the hierarchy in Figma and hand-coded a fast site with live previews.",
    result: "Sub-0.8s global load and +115% qualified enterprise demo requests within 8 weeks.",
    image: "/projects/saas.png",
    slug: "vantage-saas",
  },
  {
    title: "Apex Architectural Group Portfolio",
    category: "Bespoke Portfolio & Technical Google SEO",
    tag: "48+ Top 3 Google Rankings",
    problem: "No organic Google visibility for commercial architecture searches in their city.",
    solution: "Built an instant-loading visual portfolio with local business schema and semantic SEO.",
    result: "48+ top-3 local Google rankings and 28 high-value inquiries in Q1.",
    image: "/projects/portfolio.png",
    slug: "creative-folio",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-white">
      {/* Page-level FAQ JSON-LD Schema for Google AI Overviews and AI Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center text-center px-6 sm:px-12 md:px-24 overflow-hidden pt-6 pb-16 sm:py-20" aria-labelledby="hero-title">
        <HeroBackground />

        <div className="max-w-5xl z-10 px-4 py-8 sm:py-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-6">
              <Badge variant="emerald" className="px-3.5 py-1 text-xs uppercase tracking-widest font-mono font-medium">
                <span>CUSTOM WEB · CMS (WORDPRESS, SHOPIFY, WIX) · MOBILE APPS</span>
              </Badge>
            </div>

            <h1 id="hero-title" className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal font-display text-[#17171c] leading-[1.05] tracking-tight mb-8">
              <BlurText 
                text="Websites &amp; Apps" 
                delay={50} 
                className="justify-center"
                as="span"
              />
              <br />
              <span className="text-[#ff7759] inline-block">
                <BlurText 
                  text="Built to Rank Fast" 
                  delay={70} 
                  className="justify-center text-[#ff7759]"
                  as="span"
                />
              </span>
              <br />
              <BlurText 
                text="and Win More Clients" 
                delay={90} 
                className="justify-center"
                as="span"
              />
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-[#616161] max-w-2xl mx-auto mb-10 font-normal leading-relaxed font-sans">
              We design and build high-speed custom websites, tailored CMS platforms (WordPress, Shopify, Wix &amp; more), and iOS &amp; Android mobile apps engineered to rank on Google and turn visitors into paying clients.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <ProposalDialog>
                <button
                  type="button"
                  className="btn-primary text-sm px-8 py-3.5 cursor-pointer font-medium"
                  aria-label="Book a 20-Minute Strategy Call: Free consultation with Creative Realm"
                >
                  <span>Book a 20-Minute Strategy Call</span>
                </button>
              </ProposalDialog>
              <Link 
                href="/portfolio" 
                prefetch={false}
                className="btn-secondary text-sm px-7 py-3.5 inline-flex items-center gap-1.5 font-medium"
                aria-label="View Verified Case Studies: Client outcomes and performance data"
              >
                <span>View Verified Case Studies</span>
                <ArrowRight className="w-4 h-4 ml-0.5 inline" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-14 pt-8 border-t border-[#e5e7eb] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-left max-w-4xl mx-auto">
              <div className="rounded-full px-4 py-2.5 flex items-center gap-2.5 bg-[#eeece7] border border-[#e5e7eb] text-[#17171c]">
                <Gauge className="text-[#003c33] w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono font-medium">&lt;800ms Mobile Load Time</span>
              </div>
              <div className="rounded-full px-4 py-2.5 flex items-center gap-2.5 bg-[#eeece7] border border-[#e5e7eb] text-[#17171c]">
                <ShieldCheck className="text-[#003c33] w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono font-medium">Zero Fragile Plugins</span>
              </div>
              <div className="rounded-full px-4 py-2.5 flex items-center gap-2.5 bg-[#eeece7] border border-[#e5e7eb] text-[#17171c]">
                <TrendingUp className="text-[#003c33] w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono font-medium">Day-1 Google Search Indexing</span>
              </div>
              <div className="rounded-full px-4 py-2.5 flex items-center gap-2.5 bg-[#eeece7] border border-[#e5e7eb] text-[#17171c]">
                <Clock className="text-[#003c33] w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span className="text-xs font-mono font-medium">100% Code &amp; Asset Ownership</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Cost of Slow Code Section */}
      <section className="py-14 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-[#fafaf9] border-y border-[#e5e7eb] cv-auto" aria-labelledby="cost-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
                Why Speed Drives Revenue
              </span>
              <h2 id="cost-heading" className="text-3xl sm:text-4xl md:text-5xl font-normal font-display text-[#17171c] tracking-tight mb-6 leading-tight">
                A 4-Second Mobile Load Time <br />
                <span className="text-[#003c33]">Costs You Qualified Inquiries.</span>
              </h2>
              <p className="text-[#616161] text-base md:text-lg mb-6 leading-relaxed font-sans">
                Over 60% of prospective clients evaluate your business on a smartphone before ever contacting you. When a website takes four seconds to load on a mobile network, more than half of those visitors leave before seeing your offer. They click straight back to Google and hire a competitor.
              </p>
              <p className="text-[#616161] text-base md:text-lg mb-8 leading-relaxed font-sans">
                We replace slow site builder templates and crash-prone plugins with clean, custom-built websites that load in under 800 milliseconds. Your visitors get an instant, clear experience that turns clicks into booked client inquiries.
              </p>
              
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e5e7eb]">
                <div className="p-4 rounded-[16px] bg-white text-center border border-[#e5e7eb]">
                  <div className="text-3xl sm:text-4xl font-normal font-display text-[#17171c] mb-1">
                    <CountUp to={98} suffix="+" duration={1.5} />
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#616161] font-mono">Mobile Speed Score</div>
                </div>
                <div className="p-4 rounded-[16px] bg-white text-center border border-[#e5e7eb]">
                  <div className="text-2xl sm:text-3xl font-normal font-display text-[#17171c] mb-1 pt-1">
                    &lt;0.8s
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#616161] font-mono">Mobile Load Time</div>
                </div>
                <div className="p-4 rounded-[16px] bg-white text-center border border-[#e5e7eb]">
                  <div className="text-2xl sm:text-3xl font-normal font-display text-[#17171c] mb-1 pt-1">
                    Day 1
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#616161] font-mono">Google Indexing</div>
                </div>
              </div>
              <p className="text-xs text-[#616161] font-sans mt-4 leading-normal">
                *Verified using Google Lighthouse mobile performance audits and Google Search Console indexing.
              </p>
            </div>
            
            <div className="relative">
              <div className="p-4 sm:p-6 rounded-[22px] bg-white border border-[#d9d9dd] relative flex flex-col justify-end overflow-hidden group shadow-sm">
                <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden mb-4 bg-[#eeece7]">
                  <Image 
                    src="/clean-design.png" 
                    alt="Mockup of high-speed mobile website interface engineered for fast conversions and sub-second load times" 
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    loading="lazy"
                  />
                </div>
                <div className="p-4 rounded-[12px] bg-[#eeece7] border border-[#e5e7eb]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#003c33]" aria-hidden="true" />
                    <span className="text-[#003c33] text-xs font-mono font-medium uppercase tracking-wider">Engineered for Mobile Inquiries</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-[#17171c] mb-1">A Direct Path From First Click to Inbound Lead</h3>
                  <p className="text-[#616161] text-xs font-sans">High-contrast typography, clear value messaging, and one-tap inquiry forms tested across real iPhone and Android devices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Disciplines Section */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 cv-auto" aria-labelledby="disciplines-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
              Core Disciplines
            </span>
            <h2 id="disciplines-heading" className="text-3xl md:text-5xl font-normal font-display text-[#17171c] tracking-tight mb-4">
              Custom Web, CMS Platforms, Mobile Apps &amp; Google SEO Under One Roof
            </h2>
            <p className="text-[#616161] font-sans text-base max-w-2xl mx-auto">
              Whether you need a hand-coded website, a custom WordPress, Shopify, or Wix site, or an iOS &amp; Android mobile app, our senior specialists design and build every layer around measurable growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "CMS Websites (WP · Shopify · Wix)",
                icon: Layers,
                highlight: "Custom Branded · Easy Self-Editing",
                desc: "Bespoke websites designed cleanly on WordPress, Shopify, Wix Studio, Webflow, Squarespace, or Headless CMS—built for conversions and effortless content or store management.",
                href: "/services#cms-platforms",
                cta: "Explore CMS Services",
                features: [
                  "WordPress, WooCommerce & lean block themes",
                  "Shopify & Shopify Plus conversion storefronts",
                  "Wix Studio, Webflow, Squarespace & Headless CMS",
                  "Speed tuning, on-page SEO & video handover guides"
                ]
              },
              {
                title: "Mobile App UI/UX Design",
                icon: Smartphone,
                highlight: "iOS & Android Product Design",
                desc: "Intuitive, thumb-friendly mobile product experiences crafted in Figma—complete with interactive phone prototypes and Apple HIG / Material Design 3 component systems.",
                href: "/services#mobile-apps",
                cta: "See Mobile App Design",
                features: [
                  "User journeys, wireframes & onboarding flows",
                  "Up to 25+ custom iOS & Android UI screens",
                  "Clickable phone prototype for testing & pitches",
                  "Developer-ready design system & asset handoff"
                ]
              },
              {
                title: "Mobile App Development",
                icon: Cpu,
                highlight: "iOS, Android & Cross-Platform",
                desc: "Smooth 60fps iOS and Android apps built with React Native, Flutter, or native Swift/Kotlin—covering authentication, backend APIs, payments, and App Store & Google Play launch.",
                href: "/services#mobile-apps",
                cta: "See App Development",
                features: [
                  "Cross-platform React Native / Flutter or native builds",
                  "Secure auth, push notifications & cloud APIs",
                  "In-app payments, bookings & web admin portals",
                  "End-to-end App Store & Google Play submission"
                ]
              },
              {
                title: "Custom Interface Design",
                icon: Palette,
                highlight: "Turn Visitors Into Inquiries",
                desc: "We design custom, brand-tailored layouts in Figma that build instant credibility. Every screen guides visitors toward booking a call or requesting a quote, with clear typography and zero template clutter.",
                href: "/services#website-design",
                cta: "See Design Services",
                features: [
                  "Custom Figma designs built for your exact audience",
                  "Mobile-first layouts tested for effortless thumb navigation",
                  "High-contrast visual hierarchy that guides action",
                  "Frictionless inquiry forms placed at high-intent points"
                ]
              },
              {
                title: "High-Speed Web Development",
                icon: Code2,
                highlight: "Sub-Second Mobile Load Times",
                desc: "We hand-code custom web applications and flagship websites with modern web standards—loading in under 800ms with 100% code ownership and zero recurring platform lock-in.",
                href: "/services#web-development",
                cta: "See Development Services",
                features: [
                  "Loads in under 800ms so mobile visitors never bounce",
                  "Clean hand-written code with zero fragile bloat",
                  "Rock-solid reliability during high traffic spikes",
                  "100% full code ownership with zero platform lock-in"
                ]
              },
              {
                title: "Technical Google SEO",
                icon: Search,
                highlight: "First-Page Search Visibility",
                desc: "We structure your custom or CMS website so Google immediately understands what you do and where you operate—attracting high-intent searchers ready to hire your business.",
                href: "/services#seo-services",
                cta: "See Google SEO Services",
                features: [
                  "Rich business & product schema for Google & AI search",
                  "Clean heading hierarchy targeted for buyer searches",
                  "Instant Day-1 Google Search Console verification",
                  "Core Web Vitals speed tuning across mobile & desktop"
                ]
              }
            ].map((feature) => (
              <div 
                key={feature.title}
                className="p-8 sm:p-10 flex flex-col justify-between rounded-[16px] relative bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-all duration-200 group"
              >
                <div>
                  <div className="size-12 rounded-[8px] bg-[#eeece7] border border-[#e5e7eb] flex items-center justify-center text-[#17171c] mb-6">
                    <feature.icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-[#003c33] text-xs font-mono font-medium uppercase tracking-wider block mb-1">
                    {feature.highlight}
                  </span>
                  <h3 className="text-2xl font-bold font-display text-[#17171c] mb-4 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[#616161] text-sm leading-relaxed font-sans mb-6">
                    {feature.desc}
                  </p>
                  
                  <ul className="space-y-2.5 pt-4 border-t border-[#e5e7eb] mb-8">
                    {feature.features.map(f => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-[#212121] font-sans">
                        <CheckCircle2 size={14} className="text-[#003c33] flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  href={feature.href} 
                  prefetch={false}
                  className="btn-secondary text-xs inline-flex items-center gap-1.5 font-medium"
                  aria-label={`Explore Details: ${feature.title}`}
                >
                  <span>{feature.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Predictable Milestones Section */}
      <section className="py-14 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-[#003c33] text-white cv-auto" aria-labelledby="milestones-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <span className="text-[#edfce9] font-mono text-xs uppercase tracking-widest mb-3 block">
              Predictable Milestones
            </span>
            <h2 id="milestones-heading" className="text-3xl md:text-5xl font-normal font-display text-white tracking-tight mb-4">
              From Kickoff to Live Launch in Four Predictable Weeks
            </h2>
            <p className="text-[#d9d9dd] font-sans text-base max-w-xl mx-auto">
              Every project follows an agreed timeline and transparent quote. You review working progress each week with complete visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                phase: "Milestone 01",
                timeline: "Week 1",
                title: "Strategy & Architecture",
                desc: "We audit your top competitors, define your site structure, and produce a clear conversion blueprint with tailored deliverables and a transparent quote.",
                deliverables: [
                  "20-minute scope consultation",
                  "Information architecture blueprint",
                  "Agreed project scope & pricing plan"
                ]
              },
              {
                phase: "Milestone 02",
                timeline: "Weeks 2 to 3",
                title: "Custom Design & Build",
                desc: "We design high-fidelity Figma layouts for your review, refine every detail based on your feedback, and hand-code fast, responsive web pages.",
                deliverables: [
                  "Interactive Figma design prototype",
                  "High-speed custom web development",
                  "Mobile and cross-device testing"
                ]
              },
              {
                phase: "Milestone 03",
                timeline: "Launch Week",
                title: "Verification & Google Indexing",
                desc: "We verify sub-800ms mobile speed benchmarks, test lead capture forms, configure your custom domain with SSL, and submit your site for Google indexing.",
                deliverables: [
                  "Sub-800ms mobile speed verification",
                  "Google Search Console indexing",
                  "Full code handover & 100% IP ownership"
                ]
              }
            ].map((item) => (
              <div 
                key={item.phase}
                className="p-8 sm:p-10 flex flex-col justify-between rounded-[22px] bg-[#002b24] border border-[#004d42] text-white transition-colors duration-200 hover:border-[#006657]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#004d42]">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#edfce9] uppercase">
                      {item.phase}
                    </span>
                    <span className="text-xs font-mono text-[#d9d9dd] py-1 px-2.5 rounded-full bg-[#003c33] border border-[#005a4d]">
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#d9d9dd] text-sm leading-relaxed font-sans mb-6">
                    {item.desc}
                  </p>
                  <ul className="space-y-2 pt-4 border-t border-[#004d42]/70">
                    {item.deliverables.map((deliv) => (
                      <li key={deliv} className="flex items-center gap-2 text-xs text-[#edfce9] font-sans">
                        <CheckCircle2 size={13} className="text-[#c3eec0] flex-shrink-0" aria-hidden="true" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Package Selector (Interactive across Custom Web, CMS & Mobile Apps) */}
          <div className="p-6 sm:p-10 rounded-[22px] bg-white text-[#212121] border border-[#e5e7eb] shadow-xl">
            <div className="text-center mb-8">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Transparent Packages
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#17171c] tracking-tight mb-2">
                Flexible Packages Across Web, CMS &amp; Mobile Apps
              </h3>
              <p className="text-[#616161] text-xs sm:text-sm font-sans max-w-xl mx-auto">
                Switch tabs to explore baseline pricing for Custom Coded Websites, CMS Websites (WordPress, Shopify, Wix &amp; more), and Mobile App Design &amp; Development. All prices are flexible guidelines we tailor to your scope.
              </p>
            </div>

            <PackagesShowcase
              initialCategory="custom-web"
              showComparison={false}
              compactDeliverables={true}
            />
          </div>
        </div>
      </section>

      {/* Contractual Standards Section */}
      <section className="py-14 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-[#fafaf9] border-b border-[#e5e7eb] cv-auto" aria-labelledby="standards-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
              Contractual Standards
            </span>
            <h2 id="standards-heading" className="text-3xl md:text-5xl font-normal font-display text-[#17171c] tracking-tight">
              Four Commitments Guaranteed on Every Contract
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { 
                label: "<800ms Mobile Load", 
                content: (
                  <span className="inline-flex items-baseline justify-center tracking-tight">
                    <span className="text-2xl sm:text-3xl lg:text-2xl xl:text-3xl text-[#616161] font-light mr-0.5 select-none" aria-hidden="true">&lt;</span>
                    <span>800</span>
                    <span className="text-xl sm:text-2xl lg:text-lg xl:text-2xl font-mono text-[#616161] ml-0.5">ms</span>
                  </span>
                ),
                desc: "Independently verified on 4G mobile devices using Google Lighthouse audits." 
              },
              { 
                label: "Verified Day-1 Search Indexing", 
                content: <span>Day 1</span>, 
                desc: "Structured business schema, XML sitemaps, and Google Search Console submitted before launch." 
              },
              { 
                label: "100% Full Code & Asset Ownership", 
                content: <CountUp to={100} prefix="" suffix="%" duration={1.6} className="font-normal" />, 
                desc: "All design files, custom code, and assets transferred to you with zero licensing fees." 
              },
              { 
                label: "Guaranteed Milestone Dates", 
                content: <span>Agreed</span>, 
                desc: "Firm milestone dates and weekly working previews agreed in writing before kickoff." 
              }
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-5 py-7 sm:px-6 sm:py-8 rounded-[16px] bg-white border border-[#e5e7eb] text-center flex flex-col justify-between"
              >
                <div>
                  <div className="text-4xl sm:text-5xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-normal font-display text-[#17171c] mb-3 tracking-tight whitespace-nowrap min-h-[48px] sm:min-h-[56px] flex items-center justify-center">
                    {stat.content}
                  </div>
                  <div className="text-xs text-[#17171c] font-bold mb-1.5 font-sans">{stat.label}</div>
                  <div className="text-xs text-[#616161] font-sans leading-relaxed">{stat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Client Projects */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 cv-auto" aria-labelledby="portfolio-teaser-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14 sm:mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
                Verified Case Studies
              </span>
              <h2 id="portfolio-teaser-heading" className="text-4xl md:text-6xl font-normal font-display text-[#17171c] tracking-tight leading-tight">
                Commercial Outcomes <br /> Built on Custom Code
              </h2>
            </div>
            <Link 
              href="/portfolio" 
              prefetch={false}
              className="btn-pill-outline text-xs px-6 py-3 min-h-[44px] group flex items-center gap-2 font-medium"
              aria-label="View All Case Studies: Selected client portfolio"
            >
              <span>View All Case Studies</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div 
                key={project.title}
                className="p-6 flex flex-col justify-between rounded-[22px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-all duration-200"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden mb-6 bg-[#eeece7] border border-[#e5e7eb]">
                    <Image 
                      src={project.image} 
                      alt={`Mockup for ${project.title} showing client results and design system`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="font-mono text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#17171c] text-white">
                        {project.tag}
                      </span>
                    </div>
                  </div>

                  <span className="text-[#003c33] text-xs font-mono font-medium uppercase tracking-wider block mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold font-display text-[#17171c] mb-3">
                    {project.title}
                  </h3>
                  
                  <div className="space-y-2 mb-6 text-xs font-sans">
                    <div>
                      <span className="font-semibold text-[#17171c]">Problem: </span>
                      <span className="text-[#616161]">{project.problem}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#17171c]">Solution: </span>
                      <span className="text-[#616161]">{project.solution}</span>
                    </div>
                    <div className="pt-1.5 border-t border-[#f0f0f0]">
                      <span className="font-bold text-[#003c33]">Result: </span>
                      <span className="text-[#17171c] font-medium">{project.result}</span>
                    </div>
                  </div>
                </div>

                <Link 
                  href={`/portfolio/${project.slug}`}
                  prefetch={false}
                  className="btn-secondary text-xs inline-flex items-center gap-1.5 font-medium"
                  aria-label={`View Case Study: ${project.title}`}
                >
                  <span>View Case Study</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Marquee */}
      <section className="py-14 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-[#fafaf9] border-y border-[#e5e7eb] cv-auto" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
              Client Verification
            </span>
            <h2 id="testimonials-heading" className="text-3xl md:text-5xl font-normal font-display text-[#17171c] tracking-tight mb-3">
              Verified Results From Founders and Operators
            </h2>
            <p className="text-[#616161] font-sans text-xs sm:text-sm max-w-lg mx-auto">
              How fast custom websites and Google search rankings translate into commercial growth for our clients.
            </p>
          </div>

          <TestimonialMarquee />
        </div>
      </section>

      {/* Direct, Quote-Ready FAQ Section with Schema */}
      <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-10 md:px-20 bg-white cv-auto" aria-labelledby="home-faq-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
              Clear Answers
            </span>
            <h2 id="home-faq-heading" className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight">
              Frequently Asked Questions About Our Custom Websites &amp; SEO
            </h2>
          </div>

          <div className="space-y-4">
            {homeFaqs.map((faq, i) => (
              <details key={i} className="group rounded-[12px] border border-[#e5e7eb] bg-white transition-all">
                <summary className="p-6 cursor-pointer flex justify-between items-center list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17171c] rounded-[12px]">
                  <h3 className="text-[#17171c] font-bold font-display text-sm sm:text-base tracking-tight pr-4">
                    {faq.q}
                  </h3>
                  <div className="size-7 rounded-full bg-[#eeece7] flex items-center justify-center flex-shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">
                    <svg className="w-3.5 h-3.5 text-[#17171c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </summary>
                <div className="px-6 pb-6 text-[#616161] text-sm font-sans leading-relaxed border-t border-[#f0f0f0] pt-4">
                  <LocalizedPriceText text={faq.a} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 cv-auto" aria-labelledby="cta-heading">
        <div className="relative z-10 max-w-5xl mx-auto rounded-[22px] bg-[#003c33] text-white p-10 sm:p-16 text-center shadow-xl">
          <span className="text-[#edfce9] font-mono text-xs uppercase tracking-widest mb-3 block">
            Start Your Project
          </span>
          <h2 id="cta-heading" className="text-4xl sm:text-6xl md:text-7xl font-normal font-display text-white tracking-tight mb-8 leading-tight">
            Build a Fast, Bespoke Website <br /> <span className="text-[#ffad9b]">That Converts Visitors</span> <br /> Into Client Inquiries
          </h2>
          <p className="text-[#d9d9dd] text-base md:text-lg mb-10 max-w-xl mx-auto font-sans leading-relaxed">
            Schedule a free 20-minute strategy call. We will review your current website speed, analyze your Google search competitors, and outline a tailored roadmap to win more qualified client inquiries.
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
            <ProposalDialog>
              <button 
                type="button"
                className="btn-secondary text-sm px-8 py-3.5 cursor-pointer font-medium border border-white/20 bg-transparent text-white hover:bg-white/10"
                aria-label="Request a Proposal: Start your project"
              >
                Request a Proposal
              </button>
            </ProposalDialog>
            <Link 
              href="/packages" 
              prefetch={false}
              className="text-white hover:text-[#edfce9] text-sm underline underline-offset-4 transition-colors font-medium ml-2"
              aria-label="Compare all packages and pricing"
            >
              Compare all packages &amp; pricing &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
