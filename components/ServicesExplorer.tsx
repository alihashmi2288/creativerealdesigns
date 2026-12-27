"use client";

import { useEffect, useId, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  MapPin,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import ProposalDialog from "@/components/ProposalDialog";
import InteractiveButton from "@/components/InteractiveButton";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  StaggerGrid,
  StaggerItem,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import { playNavTap, playSoftDetent } from "@/lib/book-sounds";

export type ServiceDisciplineId = "websites" | "mobile" | "seo";

interface DisciplineTab {
  id: ServiceDisciplineId;
  label: string;
  shortLabel: string;
  count: string;
}

const DISCIPLINE_TABS: DisciplineTab[] = [
  {
    id: "websites",
    label: "Website Design & Development",
    shortLabel: "Websites",
    count: "3",
  },
  {
    id: "mobile",
    label: "Mobile App Design & Development",
    shortLabel: "Mobile Apps",
    count: "2",
  },
  {
    id: "seo",
    label: "SEO & AI Search (GEO)",
    shortLabel: "SEO & GEO",
    count: "3",
  },
];

const WEBSITE_CAPABILITIES = [
  {
    id: "custom-websites-card",
    tag: "Custom Code · Under-0.8s Load",
    title: "Custom Brand Websites",
    icon: Code2,
    summary:
      "Hand-coded Next.js and React websites designed in Figma first, built for instant phone loading and zero monthly builder fees.",
    highlights: [
      "Clickable Figma preview approved before writing code",
      "Under-1-second mobile load speed with zero plugin bloat",
      "100% ownership of your code, domain, and design files",
    ],
    proposalValue: "Growth Engine ($1,200)",
    ctaLabel: "Plan a Custom Website",
  },
  {
    id: "cms-websites-card",
    tag: "WordPress, Wix & Webflow",
    title: "Easy-to-Edit Business Sites",
    icon: Layers,
    summary:
      "Original designs built inside WordPress, Wix Studio, or Webflow so your team updates pages, photos, and posts in minutes.",
    highlights: [
      "Custom visual design tailored to your brand, never generic themes",
      "Lightweight build tuned for clean mobile browsing",
      "Short handover videos so anyone on your staff can edit safely",
    ],
    proposalValue: "WordPress Website Design ($300+)",
    ctaLabel: "Plan WordPress or Wix",
  },
  {
    id: "shopify-stores-card",
    tag: "Shopify & Online Stores",
    title: "Shopify & E-Commerce Stores",
    icon: Globe,
    summary:
      "Fast storefronts designed for phone shoppers with clean collection filters, clear product pages, and smooth mobile checkout.",
    highlights: [
      "Custom storefront and product layouts built to convert on phones",
      "Payments, shipping, reviews, and clean cart drawer configured",
      "Google Shopping and product SEO setup included at launch",
    ],
    proposalValue: "Shopify & Growth CMS Storefront ($1,200)",
    ctaLabel: "Plan a Shopify Store",
  },
];

const SEO_CAPABILITIES = [
  {
    tag: "Google Foundation",
    title: "Technical & Speed SEO",
    icon: Search,
    summary:
      "Fix crawl errors, slow mobile pages, broken redirects, and messy headings so Google and Bing index every key page cleanly.",
    bullets: [
      "Mobile Core Web Vitals and speed tuning",
      "Clean HTML, sitemaps, and search-bot access",
      "Verified tracking inside your own Search Console",
    ],
    proposalValue: "Local SEO Foundation ($350/mo)",
    ctaLabel: "Request Technical SEO",
  },
  {
    tag: "Local Demand",
    title: "Local & Google Maps SEO",
    icon: MapPin,
    summary:
      "Show up when nearby buyers search Google Maps and city service terms ready to call or ask for a quote.",
    bullets: [
      "Google Business Profile optimization",
      "Dedicated local service and area pages",
      "Authority growth backed by real call and click data",
    ],
    proposalValue: "Local SEO Foundation ($350/mo)",
    ctaLabel: "Grow Local Visibility",
  },
  {
    tag: "AI Search (GEO)",
    title: "AI Search & Citation Optimization",
    icon: Sparkles,
    summary:
      "Structure your pages and verified facts so ChatGPT, Perplexity, Microsoft Copilot, and Google AI Overviews cite and recommend you.",
    bullets: [
      "Clear answer-first copy and verifiable proof blocks",
      "Google and Bing indexing coverage for AI retrieval",
      "Consistent brand facts across your site and profiles",
    ],
    proposalValue: "Growth SEO Retainer ($750/mo)",
    ctaLabel: "Plan Google + AI Search",
  },
];

function hashToDiscipline(hash: string): ServiceDisciplineId | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (
    clean === "websites" ||
    clean === "custom-websites" ||
    clean === "custom" ||
    clean === "cms-platforms" ||
    clean === "wordpress" ||
    clean === "shopify" ||
    clean === "wix" ||
    clean === "other-cms"
  ) {
    return "websites";
  }
  if (clean === "mobile-apps" || clean === "mobile") return "mobile";
  if (clean === "seo-growth" || clean === "seo" || clean === "geo") {
    return "seo";
  }
  return null;
}

export default function ServicesExplorer() {
  const [activeTab, setActiveTab] = useState<ServiceDisciplineId>("websites");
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
      {/* Legacy hash anchors kept intact for deep-links */}
      <span id="custom-websites" className="sr-only" aria-hidden="true" />
      <span id="cms-platforms" className="sr-only" aria-hidden="true" />
      <span id="mobile-apps" className="sr-only" aria-hidden="true" />
      <span id="seo-growth" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2
              id="services-explorer-heading"
              className="section-heading text-3xl sm:text-5xl text-[#17171c] mb-3"
            >
              Three Core Services, One Senior Team
            </h2>
            <p className="text-[#616161] text-sm sm:text-base font-sans leading-relaxed max-w-[58ch]">
              Pick a core service below to preview what we deliver, or open its
              full dedicated page for live portfolio proof and process details.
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

        {/* 3-Pillar Animated Tab Rail */}
        <div
          role="tablist"
          aria-label="Core service areas"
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
                className={`relative flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-sans font-medium cursor-pointer transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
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
                  className={`relative z-10 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full font-mono text-[11px] tabular-nums transition-colors ${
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

        {/* Animated Core Panels */}
        <AnimatePresence mode="wait">
          {/* === 1. WEBSITE DESIGN & DEVELOPMENT === */}
          {activeTab === "websites" && (
            <motion.div
              key="websites"
              id="service-panel-websites"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2.5 text-sm font-sans text-[#212121]">
                  <span className="size-8 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center shrink-0">
                    <Globe size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="font-semibold text-[#17171c]">
                      Design and development together
                    </strong>{" "}
                    on Custom Code, WordPress, Shopify, or Wix. Design-only and
                    build-only available too.
                  </span>
                </div>

                <Link
                  href="/services/websites"
                  prefetch={false}
                  onClick={() => playNavTap()}
                  className="inline-flex items-center gap-1.5 text-sm font-medium font-sans text-[#003c33] hover:text-[#ff7759] transition-colors shrink-0"
                >
                  <span>Open full Websites page</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {WEBSITE_CAPABILITIES.map((item) => (
                  <StaggerItem key={item.id} className="flex">
                    <article className="w-full rounded-[16px] p-6 sm:p-8 bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="size-10 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#003c33] shrink-0">
                            <item.icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="text-xs font-sans text-[#616161]">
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

          {/* === 2. MOBILE APP DESIGN & DEVELOPMENT === */}
          {activeTab === "mobile" && (
            <motion.div
              key="mobile"
              id="service-panel-mobile"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
              className="rounded-[20px] bg-[#003c33] border border-[#195d52] p-6 sm:p-10 text-white"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <h3 className="section-heading text-2xl sm:text-4xl text-white mb-2">
                    Prototype First, or Build End-to-End
                  </h3>
                  <p className="text-[#d9ebe6] text-sm sm:text-base font-sans leading-relaxed">
                    Test every screen on a real phone before writing code, then
                    ship one smooth codebase to Apple App Store and Google Play.
                  </p>
                </div>

                <Link
                  href="/services/mobile-apps"
                  prefetch={false}
                  onClick={() => playNavTap()}
                  className="inline-flex items-center gap-1.5 text-sm font-medium font-sans text-[#ffad9b] hover:text-white transition-colors self-start lg:self-auto shrink-0"
                >
                  <span>Open full Mobile Apps page</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <article className="p-6 sm:p-8 rounded-[14px] bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/55 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="size-10 rounded-[10px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-[#ff7759] shrink-0">
                        <Smartphone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-sans text-[#ffad9b]">
                        Stage 01 · Design &amp; Prototype
                      </span>
                    </div>

                    <h4 className="card-heading text-2xl sm:text-[26px] text-white mb-2.5">
                      Mobile App UI/UX Sprint
                    </h4>
                    <p className="text-[#d9ebe6] text-sm font-sans leading-relaxed mb-6">
                      Tap through every screen on your own phone with real users
                      or investors before spending on engineering.
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#195d52] mb-7">
                      {[
                        "User flows and custom iOS & Android screens",
                        "Clickable prototype testable on your smartphone",
                        "Developer-ready Figma design kit included",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#ffad9b] shrink-0 mt-0.5"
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
                      Book a Prototype Sprint
                    </InteractiveButton>
                  </ProposalDialog>
                </article>

                <article className="p-6 sm:p-8 rounded-[14px] bg-[#064a40] border border-[#195d52] hover:border-[#ffad9b]/55 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="size-10 rounded-[10px] bg-[#003c33] border border-[#195d52] flex items-center justify-center text-[#ff7759] shrink-0">
                        <Cpu className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-sans text-[#ffad9b]">
                        Stage 02 · Full Development
                      </span>
                    </div>

                    <h4 className="card-heading text-2xl sm:text-[26px] text-white mb-2.5">
                      iOS &amp; Android Engineering
                    </h4>
                    <p className="text-[#d9ebe6] text-sm font-sans leading-relaxed mb-6">
                      Complete cross-platform app build covering user logins,
                      payments, notifications, and store submission.
                    </p>

                    <ul className="space-y-2.5 pt-5 border-t border-[#195d52] mb-7">
                      {[
                        "One clean codebase for both iPhone and Android",
                        "Weekly TestFlight and APK builds on your phone",
                        "Apple App Store and Google Play launch under your accounts",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-white/95 font-sans"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-[#ffad9b] shrink-0 mt-0.5"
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
                      Plan Full App Build
                    </InteractiveButton>
                  </ProposalDialog>
                </article>
              </div>
            </motion.div>
          )}

          {/* === 3. SEO & AI SEARCH (GEO) === */}
          {activeTab === "seo" && (
            <motion.div
              key="seo"
              id="service-panel-seo"
              role="tabpanel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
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
                    across Google Search, Google Maps, and AI answer engines
                    (GEO).
                  </span>
                </div>

                <Link
                  href="/services/seo"
                  prefetch={false}
                  onClick={() => playNavTap()}
                  className="inline-flex items-center gap-1.5 text-sm font-medium font-sans text-[#003c33] hover:text-[#ff7759] transition-colors shrink-0"
                >
                  <span>Open full SEO &amp; AI Search page</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {SEO_CAPABILITIES.map((pillar) => (
                  <StaggerItem key={pillar.title} className="flex">
                    <article className="w-full p-6 sm:p-8 rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="size-10 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#003c33] shrink-0">
                            <pillar.icon
                              className="w-5 h-5"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="text-xs font-sans font-medium text-[#003c33]">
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
