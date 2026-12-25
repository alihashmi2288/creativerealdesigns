"use client";

import { useEffect, useId, useState } from "react";
import {
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  MapPin,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cmsPlatforms } from "@/lib/services";
import ProposalDialog from "@/components/ProposalDialog";
import InteractiveButton from "@/components/InteractiveButton";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  StaggerGrid,
  StaggerItem,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

export type ServiceDisciplineId = "custom" | "cms" | "mobile" | "seo";

interface DisciplineTab {
  id: ServiceDisciplineId;
  label: string;
  shortLabel: string;
  count: string;
}

const DISCIPLINE_TABS: DisciplineTab[] = [
  { id: "custom", label: "Custom Websites", shortLabel: "Custom Web", count: "3" },
  {
    id: "cms",
    label: "WordPress, Shopify & Wix",
    shortLabel: "CMS & Stores",
    count: String(cmsPlatforms.length),
  },
  { id: "mobile", label: "Mobile Apps", shortLabel: "Mobile Apps", count: "2" },
  { id: "seo", label: "Google & AI SEO", shortLabel: "SEO & AI", count: "3" },
];

const CUSTOM_WEB_SERVICES = [
  {
    id: "brand-websites",
    tag: "01 · Brand Sites",
    title: "Custom Business Websites",
    icon: Globe,
    summary:
      "Original, hand-coded websites built to open in under a second and turn first-time visitors into inquiries.",
    highlights: [
      "Custom visual design tailored to your brand",
      "Under-0.8s mobile speed with zero plugin bloat",
      "Simple private dashboard for easy edits",
    ],
    proposalValue: "Growth Engine ($1,200)",
    ctaLabel: "Discuss a Custom Website",
  },
  {
    id: "landing-funnels",
    tag: "02 · Conversion",
    title: "Landing Pages & Funnels",
    icon: Sparkles,
    summary:
      "Focused campaign and product pages engineered to convert paid ads and Google clicks into booked calls.",
    highlights: [
      "Clear messaging hierarchy & objection handling",
      "Friction-free booking & lead capture flows",
      "Built for instant loading on mobile networks",
    ],
    proposalValue: "Starter Showcase ($300)",
    ctaLabel: "Plan a Landing Page",
  },
  {
    id: "web-apps",
    tag: "03 · Web Platforms",
    title: "Custom Web Apps & Portals",
    icon: LayoutGrid,
    summary:
      "Tailored client portals, booking engines, calculators, and interactive web tools built around your workflow.",
    highlights: [
      "User dashboards, forms & interactive tools",
      "Payments, CRM & third-party API integrations",
      "Scalable codebase with 100% ownership",
    ],
    proposalValue: "Scale & Web Apps ($2,500+)",
    ctaLabel: "Discuss a Web App",
  },
];

const CMS_CTA_LABELS: Record<string, string> = {
  wordpress: "Discuss WordPress",
  shopify: "Discuss Shopify",
  wix: "Discuss Wix Studio",
  "other-cms": "Discuss CMS Build",
};

const SEO_SERVICES = [
  {
    tag: "01 · Foundation",
    title: "Technical & Speed SEO",
    icon: Search,
    summary:
      "Clean site architecture, Core Web Vitals tuning, and structured data so Google indexes every page fast.",
    bullets: [
      "Mobile speed & Core Web Vitals fixes",
      "Crawl cleanup, sitemaps & indexing setup",
      "Schema.org rich result markup",
    ],
    proposalValue: "Local SEO Foundation ($350/mo)",
    ctaLabel: "Request Technical SEO",
  },
  {
    tag: "02 · Local Demand",
    title: "Local & Google Maps SEO",
    icon: MapPin,
    summary:
      "Show up first when nearby customers search Google Maps and local service keywords in your area.",
    bullets: [
      "Google Business Profile optimization",
      "Dedicated local service-area pages",
      "Local authority & citation alignment",
    ],
    proposalValue: "Local SEO Foundation ($350/mo)",
    ctaLabel: "Grow Local Visibility",
  },
  {
    tag: "03 · Modern Search",
    title: "Content & AI Search (GEO)",
    icon: TrendingUp,
    summary:
      "Structure your pages to rank on Google and get cited directly inside ChatGPT, Copilot, and AI Overviews.",
    bullets: [
      "Commercial keyword & service page copy",
      "AI-citation formatting for modern search",
      "Clear Search Console progress tracking",
    ],
    proposalValue: "Growth SEO Retainer ($750/mo)",
    ctaLabel: "Plan SEO & AI Growth",
  },
];

function hashToDiscipline(hash: string): ServiceDisciplineId | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "custom-websites" || clean === "custom") return "custom";
  if (
    clean === "cms-platforms" ||
    clean === "wordpress" ||
    clean === "shopify" ||
    clean === "wix" ||
    clean === "other-cms"
  ) {
    return "cms";
  }
  if (clean === "mobile-apps" || clean === "mobile") return "mobile";
  if (clean === "seo-growth" || clean === "seo") return "seo";
  return null;
}

export default function ServicesExplorer() {
  const [activeTab, setActiveTab] = useState<ServiceDisciplineId>("custom");
  const tabPillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  useEffect(() => {
    const syncFromHash = () => {
      const target = hashToDiscipline(window.location.hash);
      if (target) {
        setActiveTab(target);
        const explorer = document.getElementById("services-explorer");
        if (explorer) {
          explorer.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleSelectTab = (id: ServiceDisciplineId) => {
    if (id === activeTab) return;
    playSoftDetent(1 + DISCIPLINE_TABS.findIndex((t) => t.id === id) * 0.06);
    setActiveTab(id);
  };

  return (
    <section
      id="services-explorer"
      className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24"
      aria-labelledby="services-explorer-heading"
    >
      {/* Hash anchors so existing footer & nav links deep-link cleanly */}
      <span id="custom-websites" className="sr-only" aria-hidden="true" />
      <span id="cms-platforms" className="sr-only" aria-hidden="true" />
      <span id="mobile-apps" className="sr-only" aria-hidden="true" />
      <span id="seo-growth" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        {/* Clean Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="mono-label text-[#ff7759] mb-2 block">
              What We Build
            </span>
            <h2
              id="services-explorer-heading"
              className="section-heading text-3xl sm:text-5xl text-[#17171c] mb-3"
            >
              Four Core Capabilities, One Senior Team
            </h2>
            <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed">
              Select a service area below to see what we design, build, and
              deliver—without clutter or agency jargon.
            </p>
          </div>

          <InteractiveButton
            href="/packages"
            effect="editorial"
            variant="primary"
            size="md"
            className="self-start lg:self-auto"
          >
            Looking for pricing? View Packages
          </InteractiveButton>
        </div>

        {/* 4-Discipline Animated Tab Rail */}
        <div
          role="tablist"
          aria-label="Service disciplines"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-[20px] sm:rounded-full bg-white border border-[#d9d9dd] mb-10 w-full lg:w-fit"
        >
          {DISCIPLINE_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`service-panel-${tab.id}`}
                onClick={() => handleSelectTab(tab.id)}
                className={`relative flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-sans font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  selected
                    ? "text-white"
                    : "text-[#212121] hover:text-[#17171c] hover:bg-[#eeece7]/60"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`services-tab-pill-${tabPillId}`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    className="absolute inset-0 rounded-full bg-[#17171c] z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                  {tab.label}
                </span>
                <span className="relative z-10 sm:hidden whitespace-nowrap">
                  {tab.shortLabel}
                </span>
                <span
                  className={`relative z-10 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full font-mono text-[10px] tabular-nums transition-colors ${
                    selected
                      ? "bg-[#ff7759] text-[#17171c] font-semibold"
                      : "bg-[#eeece7] text-[#616161]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Discipline Panels */}
        <AnimatePresence mode="wait">
          {/* === 1. CUSTOM WEBSITES === */}
          {activeTab === "custom" && (
            <motion.div
              key="custom"
              id="service-panel-custom"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
            >
              <div className="flex items-center gap-2.5 text-sm font-sans text-[#212121] mb-6">
                <span className="size-8 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center shrink-0">
                  <Code2 size={15} aria-hidden="true" />
                </span>
                <span>
                  <strong className="font-semibold text-[#17171c]">
                    Hand-coded websites
                  </strong>{" "}
                  engineered for sub-second speed, custom design &amp; 100%
                  ownership.
                </span>
              </div>

              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {CUSTOM_WEB_SERVICES.map((item) => (
                  <StaggerItem key={item.id} className="flex">
                    <article className="w-full rounded-[16px] p-6 sm:p-8 bg-white border border-[#d9d9dd] hover:border-[#17171c] hover:shadow-[0_14px_30px_rgba(23,23,28,0.07)] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="size-11 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#003c33] shrink-0">
                            <item.icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#616161]">
                            {item.tag}
                          </span>
                        </div>

                        <h3 className="card-heading text-2xl text-[#17171c] mb-2.5">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#616161] font-sans leading-relaxed mb-6">
                          {item.summary}
                        </p>

                        <ul className="space-y-2.5 pt-5 border-t border-[#eeece7] mb-7">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#212121] font-sans leading-snug"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-[#003c33] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ProposalDialog defaultPackage={item.proposalValue}>
                        <InteractiveButton
                          effect="sweep"
                          variant="outline"
                          size="md"
                          fullWidth
                        >
                          {item.ctaLabel}
                        </InteractiveButton>
                      </ProposalDialog>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </motion.div>
          )}

          {/* === 2. WORDPRESS, SHOPIFY & WIX === */}
          {activeTab === "cms" && (
            <motion.div
              key="cms"
              id="service-panel-cms"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
            >
              <div className="flex items-center gap-2.5 text-sm font-sans text-[#212121] mb-6">
                <span className="size-8 rounded-full bg-[#17171c] text-white inline-flex items-center justify-center shrink-0">
                  <Layers size={15} aria-hidden="true" />
                </span>
                <span>
                  <strong className="font-semibold text-[#17171c]">
                    Easy-to-edit platforms
                  </strong>{" "}
                  custom-designed around your brand so your team updates content
                  anytime.
                </span>
              </div>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {cmsPlatforms.map((platform) => (
                  <StaggerItem key={platform.id} className="flex">
                    <article
                      id={platform.id}
                      className="w-full p-6 sm:p-8 rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] hover:shadow-[0_14px_30px_rgba(23,23,28,0.07)] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <h3 className="card-heading text-2xl sm:text-[26px] text-[#17171c]">
                            {platform.name}
                          </h3>
                          <span className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.03em] text-[#17171c] bg-[#eeece7] border border-[#d9d9dd] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                            {platform.badge}
                          </span>
                        </div>

                        <p className="text-[#616161] text-sm font-sans leading-relaxed mb-6">
                          {platform.description}
                        </p>

                        <ul className="space-y-2.5 pt-5 border-t border-[#eeece7] mb-7">
                          {platform.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#212121] font-sans leading-snug"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-[#003c33] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ProposalDialog defaultPackage={platform.proposalValue}>
                        <InteractiveButton
                          effect="sweep"
                          variant="outline"
                          size="md"
                          fullWidth
                          aria-label={`Discuss ${platform.name}`}
                        >
                          {CMS_CTA_LABELS[platform.id] || "Discuss This Platform"}
                        </InteractiveButton>
                      </ProposalDialog>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </motion.div>
          )}

          {/* === 3. MOBILE APPS === */}
          {activeTab === "mobile" && (
            <motion.div
              key="mobile"
              id="service-panel-mobile"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              className="rounded-[20px] bg-[#003c33] border border-[#195d52] p-6 sm:p-10 text-white"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <span className="mono-label text-[#ffad9b] mb-2 block">
                    iPhone &amp; Android Apps
                  </span>
                  <h3 className="section-heading text-2xl sm:text-4xl text-white mb-2">
                    Prototype First, or Build End-to-End
                  </h3>
                  <p className="text-[#d9ebe6] text-sm sm:text-base font-sans leading-relaxed">
                    Validate every screen on a real phone before development, or
                    partner with us all the way to Apple App Store and Google
                    Play launch.
                  </p>
                </div>
                <InteractiveButton
                  href="/portfolio"
                  effect="editorial"
                  variant="light"
                  size="sm"
                  className="self-start lg:self-auto"
                >
                  See Mobile App Work
                </InteractiveButton>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {/* Mobile App Design */}
                <article className="p-6 sm:p-8 rounded-[14px] bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/55 transition-[border-color,transform] duration-200 hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="size-11 rounded-[10px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-[#ff7759] shrink-0">
                        <Smartphone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#ffad9b]">
                        01 · Design &amp; Prototype
                      </span>
                    </div>

                    <h4 className="card-heading text-2xl sm:text-[26px] text-white mb-2.5">
                      Mobile App UI/UX Design
                    </h4>
                    <p className="text-[#d9ebe6] text-sm font-sans leading-relaxed mb-6">
                      Tap through every screen on your own phone with real users
                      and investors before writing a single line of code.
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#195d52] mb-7">
                      {[
                        "User flows & custom iOS / Android screens",
                        "Clickable prototype testable on your phone",
                        "Developer-ready Figma design system",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#ff7759] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProposalDialog defaultPackage="App UI/UX Design Sprint ($700)">
                    <InteractiveButton
                      effect="sweep"
                      variant="light"
                      size="md"
                      fullWidth
                    >
                      Discuss App Design
                    </InteractiveButton>
                  </ProposalDialog>
                </article>

                {/* Mobile App Development */}
                <article className="p-6 sm:p-8 rounded-[14px] bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/55 transition-[border-color,transform] duration-200 hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="size-11 rounded-[10px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-[#ff7759] shrink-0">
                        <Cpu className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#ffad9b]">
                        02 · Full Development
                      </span>
                    </div>

                    <h4 className="card-heading text-2xl sm:text-[26px] text-white mb-2.5">
                      iOS &amp; Android Development
                    </h4>
                    <p className="text-[#d9ebe6] text-sm font-sans leading-relaxed mb-6">
                      Complete cross-platform app engineering including logins,
                      payments, notifications, and store submission.
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#195d52] mb-7">
                      {[
                        "One smooth app for both iPhone & Android",
                        "Accounts, payments, bookings & alerts",
                        "Apple App Store & Google Play launch",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#ff7759] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ProposalDialog defaultPackage="MVP Mobile App Build ($2,000)">
                    <InteractiveButton
                      effect="sweep"
                      variant="light"
                      size="md"
                      fullWidth
                    >
                      Discuss Full App Build
                    </InteractiveButton>
                  </ProposalDialog>
                </article>
              </div>
            </motion.div>
          )}

          {/* === 4. GOOGLE & AI SEO === */}
          {activeTab === "seo" && (
            <motion.div
              key="seo"
              id="service-panel-seo"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2.5 text-sm font-sans text-[#212121]">
                  <span className="size-8 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center shrink-0">
                    <TrendingUp size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="font-semibold text-[#17171c]">
                      Verified organic growth
                    </strong>{" "}
                    across Google Search, Google Maps &amp; AI answers.
                  </span>
                </div>
                <InteractiveButton
                  href="/portfolio"
                  effect="editorial"
                  variant="forest"
                  size="sm"
                >
                  See Verified SEO Proof
                </InteractiveButton>
              </div>

              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {SEO_SERVICES.map((pillar) => (
                  <StaggerItem key={pillar.title} className="flex">
                    <article className="w-full p-6 sm:p-8 rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] hover:shadow-[0_14px_30px_rgba(23,23,28,0.07)] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="size-11 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#003c33] shrink-0">
                            <pillar.icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#ff7759]">
                            {pillar.tag}
                          </span>
                        </div>

                        <h3 className="card-heading text-2xl text-[#17171c] mb-2.5">
                          {pillar.title}
                        </h3>
                        <p className="text-[#616161] text-sm font-sans leading-relaxed mb-6">
                          {pillar.summary}
                        </p>

                        <ul className="space-y-2.5 pt-5 border-t border-[#eeece7] mb-7">
                          {pillar.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#212121] font-sans leading-snug"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-[#003c33] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ProposalDialog defaultPackage={pillar.proposalValue}>
                        <InteractiveButton
                          effect="sweep"
                          variant="outline"
                          size="md"
                          fullWidth
                        >
                          {pillar.ctaLabel}
                        </InteractiveButton>
                      </ProposalDialog>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
