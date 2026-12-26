"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Maximize2,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  SEO_FOCUS_TAGS,
  WEBSITE_FILTER_CATEGORIES,
  appShowcases,
  approvedWebsites,
  seoAnalyticsCharts,
  seoCaseStudies,
  uiMockups,
  type SeoCaseStudyItem,
  type SeoFocusTag,
  type WebsiteFilterCategory,
} from "@/lib/portfolio";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import BeforeAfterCompare from "@/components/BeforeAfterCompare";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import { playFilterSwitch, playNavTap } from "@/lib/book-sounds";

type DisciplineId = "websites" | "ui-design" | "mobile-apps" | "seo";

const DISCIPLINE_TABS: { id: DisciplineId; label: string; count: string }[] = [
  { id: "websites", label: "Websites", count: String(approvedWebsites.length) },
  { id: "ui-design", label: "UI & Web Design", count: String(uiMockups.length) },
  { id: "mobile-apps", label: "Mobile Apps", count: String(appShowcases.length) },
  {
    id: "seo",
    label: "SEO Results",
    count: `${seoCaseStudies.length + seoAnalyticsCharts.length}`,
  },
];

function SeoStudyCard({
  cs,
  index,
  total,
  onExpandImage,
}: {
  cs: SeoCaseStudyItem;
  index: number;
  total: number;
  onExpandImage: (item: LightboxItem) => void;
}) {
  const [activeChartId, setActiveChartId] = useState<string>(
    cs.proofCharts?.[0]?.id ?? ""
  );
  const activeChart =
    cs.proofCharts?.find((c) => c.id === activeChartId) ?? cs.proofCharts?.[0];
  const maxBar = cs.monthlyBars
    ? Math.max(...cs.monthlyBars.map((b) => b.value))
    : 1;
  const caseNum = String(index + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");

  return (
    <article
      id={`seo-case-${cs.slug}`}
      className="scroll-mt-28 rounded-[16px] bg-white border border-[#d9d9dd] shadow-[0_1px_3px_rgba(23,23,28,0.04)] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#d9d9dd]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono text-xs font-medium tabular-nums text-[#616161] px-2.5 py-1 rounded-full bg-[#eeece7] border border-[#d9d9dd]">
              {caseNum} / {totalNum}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#003c33] text-white font-sans text-xs font-medium tracking-[0.01em]">
              <TrendingUp size={13} aria-hidden="true" />
              {cs.focus}
            </span>
            <span className="font-sans text-xs sm:text-sm font-medium text-[#616161]">
              ({cs.niche})
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#17171c] mb-2">
            {cs.title}
          </h3>
          <p className="font-sans text-sm sm:text-[15px] text-[#616161] leading-relaxed">
            {cs.summary}
          </p>
        </div>
        <a
          href={cs.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-full bg-[#eeece7] hover:bg-[#17171c] text-[#17171c] hover:text-white border border-[#17171c]/20 hover:border-[#17171c] text-xs font-medium font-sans transition-colors shrink-0 self-start lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
        >
          <span>Visit {cs.domain}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cs.headlineStats.map((stat, statIdx) => (
          <div
            key={stat.label}
            className={`rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] p-4 ${
              statIdx === 0 ? "border-t-2 border-t-[#003c33]" : ""
            }`}
          >
            <div className="font-display text-2xl sm:text-3xl font-normal text-[#003c33] tabular-nums leading-tight">
              {stat.value}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#17171c] font-medium mt-1">
              {stat.label}
            </div>
            {stat.detail && (
              <div className="font-sans text-[11px] text-[#616161] mt-0.5">
                {stat.detail}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Optional Monthly Click Progression Bar Chart */}
      {cs.monthlyBars && cs.monthlyBars.length > 0 && (
        <div className="rounded-[12px] bg-[#f8f7f5] border border-[#d9d9dd] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#17171c] font-medium">
              Monthly Google Clicks Progression
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#17171c] bg-white border border-[#d9d9dd] px-2.5 py-0.5 rounded-full">
              <span className="size-2 rounded-full bg-[#ff7759]" aria-hidden="true" />
              Peak: {maxBar.toLocaleString()} clicks / mo
            </span>
          </div>
          <div
            className="grid gap-1.5 sm:gap-2 items-end h-[124px] pt-6"
            style={{
              gridTemplateColumns: `repeat(${cs.monthlyBars.length}, minmax(0, 1fr))`,
            }}
            aria-label="Monthly organic click progression chart"
          >
            {cs.monthlyBars.map((bar, i) => {
              const pct = Math.max(12, Math.round((bar.value / maxBar) * 100));
              const showValue =
                bar.isPeak || i === 0 || i === cs.monthlyBars!.length - 1;
              return (
                <div
                  key={`${bar.month}-${i}`}
                  className="flex flex-col items-center justify-end h-full gap-1.5"
                >
                  <div className="w-full flex-1 flex flex-col justify-end items-center">
                    <div
                      style={{ height: `${pct}%` }}
                      title={`${bar.month}: ${bar.value.toLocaleString()} clicks`}
                      className={`relative w-full max-w-[34px] rounded-t-[4px] transition-opacity ${
                        bar.isPeak ? "bg-[#ff7759]" : "bg-[#003c33]/85"
                      }`}
                    >
                      {showValue && (
                        <span
                          className={`absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-[9px] sm:text-[10px] tabular-nums whitespace-nowrap ${
                            bar.isPeak
                              ? "text-[#ff7759] font-semibold"
                              : "text-[#212121]"
                          }`}
                        >
                          {bar.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-[#616161] uppercase">
                    {bar.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Proof Visual + Query/Ranking Table (aligned full-height, zero dead whitespace) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-7 flex flex-col">
          {cs.beforeImage && cs.afterImage ? (
            <BeforeAfterCompare
              beforeSrc={cs.beforeImage}
              afterSrc={cs.afterImage}
              altBefore={`${cs.title} SEO snapshot before optimization`}
              altAfter={`${cs.title} SEO snapshot after optimization`}
            />
          ) : activeChart ? (
            <div className="flex-1 flex flex-col gap-3">
              {cs.proofCharts && cs.proofCharts.length > 1 && (
                <div className="inline-flex self-start rounded-full bg-[#eeece7] border border-[#17171c]/15 p-1">
                  {cs.proofCharts.map((chart, idx) => {
                    const active = chart.id === activeChart.id;
                    return (
                      <button
                        key={chart.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          if (!active) {
                            playFilterSwitch(idx);
                            setActiveChartId(chart.id);
                          }
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium font-sans transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                          active
                            ? "bg-[#17171c] text-white"
                            : "text-[#212121] hover:bg-white/80"
                        }`}
                      >
                        {chart.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  onExpandImage({
                    src: activeChart.image,
                    title: `${cs.title} — ${activeChart.label}`,
                    caption: activeChart.caption,
                    category: `${cs.focus} · ${cs.domain}`,
                  })
                }
                aria-label={`Expand ${cs.title} ${activeChart.label} chart`}
                className="group relative flex-1 w-full text-left rounded-[12px] overflow-hidden border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                <div className="flex-1 w-full bg-white flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeChart.image}
                    alt={`${cs.title} ${activeChart.label}`}
                    loading="lazy"
                    className="w-full h-full object-contain bg-white block p-2 sm:p-3"
                  />
                </div>
                <div className="px-4 py-3 bg-[#f8f7f5] border-t border-[#d9d9dd] flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <span className="font-sans text-xs text-[#212121] truncate max-w-[70%]">
                    {activeChart.caption}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white group-hover:bg-[#17171c] text-[#17171c] group-hover:text-white border border-[#17171c]/25 group-hover:border-[#17171c] text-xs font-medium font-sans transition-colors shrink-0">
                    <Maximize2 size={12} aria-hidden="true" />
                    <span>Expand Chart</span>
                  </span>
                </div>
              </button>
            </div>
          ) : null}
        </div>

        {/* Query / Ranking Table */}
        <div className="xl:col-span-5 space-y-3">
          <div className="rounded-[12px] border border-[#d9d9dd] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#17171c] text-white">
                <tr>
                  <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-[0.03em] font-medium">
                    {cs.tableTitle}
                  </th>
                  <th className="py-3 px-3 font-mono text-[11px] uppercase tracking-[0.03em] font-medium text-right whitespace-nowrap">
                    {cs.tableValueLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9d9dd] bg-white">
                {cs.keywords.map((row) => (
                  <tr key={row.keyword} className="hover:bg-[#f8f7f5]/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-sans text-xs sm:text-sm text-[#212121] font-medium">
                        {row.keyword}
                      </div>
                      {row.subtitle && (
                        <div className="font-sans text-[11px] text-[#616161] mt-0.5">
                          {row.subtitle}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap align-middle">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[11px] tabular-nums">
                          {row.value}
                        </span>
                        {row.secondaryValue && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#17171c] font-mono text-[11px] tabular-nums">
                            {row.secondaryValue}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {cs.editorialNote && (
            <p className="rounded-[10px] bg-[#eeece7]/80 border border-[#d9d9dd] px-4 py-3 font-sans text-xs text-[#212121] leading-relaxed">
              {cs.editorialNote}
            </p>
          )}
        </div>
      </div>

      {/* Honest Data Source Caption */}
      <div className="pt-4 border-t border-[#eeece7] font-mono text-[11px] text-[#616161]">
        {cs.sourceNote}
      </div>
    </article>
  );
}

export default function PortfolioArchive() {
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineId>("websites");
  const [websiteCategory, setWebsiteCategory] =
    useState<WebsiteFilterCategory>("All");
  const [seoFocus, setSeoFocus] = useState<SeoFocusTag>("All");
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const disciplinePillId = useId();
  const websitePillId = useId();
  const seoPillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const spotlight = approvedWebsites[0]; // makeupbyandee.com
  const filteredWebsites =
    websiteCategory === "All"
      ? approvedWebsites
      : approvedWebsites.filter((w) => w.category === websiteCategory);
  const filteredSeoStudies =
    seoFocus === "All"
      ? seoCaseStudies
      : seoCaseStudies.filter((cs) => cs.focus === seoFocus);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Featured Client Spotlight Band (makeupbyandee.com) */}
      {spotlight && (
        <section
          aria-labelledby="spotlight-heading"
          className="rounded-[20px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-10 lg:p-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Browser + Floating Mobile Frame */}
            <div className="lg:col-span-7 relative pb-6 sm:pb-8">
              <div className="rounded-[12px] overflow-hidden border border-[#d9d9dd] bg-white shadow-[0_18px_40px_rgba(23,23,28,0.12)]">
                <div className="h-8 px-3.5 bg-[#f8f7f5] border-b border-[#d9d9dd] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
                    <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
                    <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#616161] truncate">
                    {spotlight.displayDomain}
                  </span>
                  <span className="w-8" aria-hidden="true" />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={spotlight.images.hero}
                    alt={`${spotlight.title} desktop homepage`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {spotlight.images.mobile && (
                <div className="hidden sm:block absolute right-2 lg:-right-3 bottom-0 w-[138px] lg:w-[154px] rounded-[20px] bg-[#17171c] p-2 border border-[#2d2d36] shadow-[0_18px_36px_rgba(23,23,28,0.28)]">
                  <div className="w-10 h-1 rounded-full bg-white/25 mx-auto mb-1.5" aria-hidden="true" />
                  <div className="rounded-[12px] overflow-hidden bg-white aspect-[9/17]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={spotlight.images.mobile}
                      alt={`${spotlight.title} mobile preview`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Editorial Copy */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#003c33] text-white font-mono text-[11px] uppercase tracking-[0.04em]">
                  Featured Client Work
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161]">
                  Live Site
                </span>
              </div>

              <h2
                id="spotlight-heading"
                className="section-heading text-3xl sm:text-4xl text-[#17171c] mb-3 leading-tight"
              >
                {spotlight.title}
              </h2>

              <p className="font-sans text-xs sm:text-sm font-medium text-[#616161] mb-3">
                {spotlight.industry}
              </p>

              <p className="font-sans text-sm sm:text-[15px] text-[#212121] leading-relaxed mb-5">
                {spotlight.summary}
              </p>

              <ul className="space-y-2 mb-6 pt-4 border-t border-[#d9d9dd]">
                {spotlight.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm font-sans text-[#212121]"
                  >
                    <span
                      className="size-4 mt-0.5 rounded-full bg-[#003c33] text-white flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={spotlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs sm:text-sm px-6 py-3 min-h-[44px] inline-flex items-center gap-2"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <Link
                  href={`/portfolio/${spotlight.slug}`}
                  className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[44px] rounded-full bg-white border border-[#17171c]/25 hover:border-[#17171c] text-[#17171c] text-xs sm:text-sm font-medium font-sans shadow-[0_1px_2px_rgba(23,23,28,0.06)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <span>Inspect Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Discipline Sliding-Pill Navigation */}
      <section aria-labelledby="portfolio-archive-heading">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="mono-label text-[#ff7759] mb-2 block">
              Curated Portfolio Archive
            </span>
            <h2
              id="portfolio-archive-heading"
              className="section-heading text-2xl sm:text-4xl text-[#212121]"
            >
              Browse by Discipline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by discipline"
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex gap-1.5 sm:gap-1 p-1.5 rounded-[18px] sm:rounded-full bg-[#eeece7] border border-[#d9d9dd]"
          >
            {DISCIPLINE_TABS.map((tab, idx) => {
              const active = activeDiscipline === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (tab.id !== activeDiscipline) {
                      playFilterSwitch(idx);
                      setActiveDiscipline(tab.id);
                    }
                  }}
                  className={`relative px-3 sm:px-5 py-2.5 min-h-[42px] rounded-[12px] sm:rounded-full text-xs font-medium font-sans whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] inline-flex items-center justify-center gap-1.5 ${
                    active ? "text-white" : "text-[#616161] hover:text-[#17171c]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`portfolio-discipline-pill-${disciplinePillId}`}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#17171c] z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-white text-[#616161] border border-[#d9d9dd]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {/* === WEBSITES TAB === */}
          {activeDiscipline === "websites" && (
            <motion.div
              key="websites"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              className="space-y-8"
            >
              {/* Industry Sub-Filters */}
              <div
                className="flex flex-wrap gap-2"
                aria-label="Filter websites by industry"
              >
                {WEBSITE_FILTER_CATEGORIES.map((cat, idx) => {
                  const selected = websiteCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        if (cat !== websiteCategory) {
                          playFilterSwitch(idx);
                          setWebsiteCategory(cat);
                        }
                      }}
                      className={`relative px-4 py-2 min-h-[38px] rounded-full text-xs font-sans font-medium border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                        selected
                          ? "border-[#003c33] text-white"
                          : "bg-white border-[#d9d9dd] text-[#212121] hover:border-[#17171c]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId={`website-filter-pill-${websitePillId}`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-[#003c33] z-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Crisp 2-Column Browser-Framed Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredWebsites.map((site) => (
                  <article
                    key={site.id}
                    className="group rounded-[14px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors overflow-hidden flex flex-col"
                  >
                    {/* Browser Chrome Header */}
                    <div className="h-8 px-3.5 bg-[#f8f7f5] border-b border-[#d9d9dd] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="size-2 rounded-full bg-[#d9d9dd]" />
                        <span className="size-2 rounded-full bg-[#d9d9dd]" />
                        <span className="size-2 rounded-full bg-[#d9d9dd]" />
                      </div>
                      <span className="font-mono text-[11px] text-[#616161] truncate">
                        {site.displayDomain}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#003c33] shrink-0">
                        {site.badge === "Client Website" ? "Client" : "Live"}
                      </span>
                    </div>

                    {/* Real WebP Hero Preview */}
                    <Link
                      href={`/portfolio/${site.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#eeece7] block border-b border-[#d9d9dd]"
                      aria-label={`Inspect ${site.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={site.images.hero}
                        alt={`${site.title} website preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                      />
                    </Link>

                    {/* Details */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#ff7759]">
                            {site.category}
                          </span>
                          <span className="font-mono text-[11px] text-[#616161]">
                            {site.techStack[0]}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#17171c] mb-2">
                          <Link
                            href={`/portfolio/${site.slug}`}
                            className="hover:text-[#003c33] transition-colors"
                          >
                            {site.title}
                          </Link>
                        </h3>
                        <p className="font-sans text-sm text-[#616161] leading-relaxed line-clamp-2">
                          {site.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#eeece7] flex flex-wrap items-center justify-between gap-3">
                        <Link
                          href={`/portfolio/${site.slug}`}
                          onClick={() => playNavTap()}
                          className="text-xs font-medium font-sans text-[#17171c] hover:text-[#ff7759] inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>View Project Details</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                        <a
                          href={site.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playNavTap()}
                          className="text-xs font-mono text-[#616161] hover:text-[#17171c] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {/* === UI & WEB DESIGN TAB === */}
          {activeDiscipline === "ui-design" && (
            <motion.div
              key="ui-design"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {uiMockups.map((mockup) => (
                <article
                  key={mockup.id}
                  className="group rounded-[14px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        src: mockup.image,
                        title: mockup.title,
                        caption: mockup.summary,
                        category: mockup.category,
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#eeece7] border-b border-[#d9d9dd] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                    aria-label={`Expand ${mockup.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mockup.image}
                      alt={mockup.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 size-8 rounded-full bg-white/95 border border-[#d9d9dd] text-[#17171c] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={14} aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#ff7759] block mb-1.5">
                        {mockup.category}
                      </span>
                      <h3 className="font-display text-xl font-normal text-[#17171c] mb-2">
                        {mockup.title}
                      </h3>
                      <p className="font-sans text-sm text-[#616161] leading-relaxed">
                        {mockup.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {mockup.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#212121]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}

          {/* === MOBILE APPS TAB === */}
          {activeDiscipline === "mobile-apps" && (
            <motion.div
              key="mobile-apps"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              className="space-y-10"
            >
              {appShowcases.map((app) => (
                <article
                  key={app.id}
                  className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-8 lg:p-10 space-y-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#ff7759] mb-2">
                        <Smartphone size={13} aria-hidden="true" />
                        {app.category}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#17171c] mb-2">
                        {app.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-[15px] text-[#212121] leading-relaxed mb-3">
                        {app.summary}
                      </p>
                      <p className="font-sans text-xs text-[#616161]">
                        {app.statusNote}
                      </p>
                    </div>
                    <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {app.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-[10px] bg-white border border-[#d9d9dd] p-4 font-sans text-xs sm:text-sm text-[#212121] leading-snug"
                        >
                          <span
                            className="size-4 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center mb-2"
                            aria-hidden="true"
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <div>{h}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Horizontal Phone Screen Gallery */}
                  <div className="overflow-x-auto pb-2 -mx-2 px-2">
                    <div className="flex gap-4 min-w-max">
                      {app.screens.map((screenSrc, idx) => (
                        <button
                          key={screenSrc}
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              src: screenSrc,
                              title: `${app.title} — Screen 0${idx + 1}`,
                              category: app.category,
                            })
                          }
                          aria-label={`View ${app.title} screen ${idx + 1}`}
                          className="w-[180px] sm:w-[200px] shrink-0 rounded-[22px] bg-[#17171c] p-2 border border-[#2d2d36] shadow-[0_12px_26px_rgba(23,23,28,0.18)] hover:-translate-y-1 transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                        >
                          <div
                            className="w-10 h-1 rounded-full bg-white/25 mx-auto mb-1.5"
                            aria-hidden="true"
                          />
                          <div className="rounded-[14px] overflow-hidden bg-white aspect-[9/19]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={screenSrc}
                              alt={`${app.title} app screen ${idx + 1}`}
                              loading="lazy"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}

          {/* === SEO RESULTS TAB === */}
          {activeDiscipline === "seo" && (
            <motion.div
              key="seo"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
              className="space-y-12"
            >
              {/* SEO Focus Sub-Filters */}
              <div
                className="flex flex-wrap gap-2"
                aria-label="Filter SEO case studies by focus"
              >
                {SEO_FOCUS_TAGS.map((tag, idx) => {
                  const selected = seoFocus === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        if (tag !== seoFocus) {
                          playFilterSwitch(idx);
                          setSeoFocus(tag);
                        }
                      }}
                      className={`relative px-4 py-2 min-h-[38px] rounded-full text-xs font-sans font-medium border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                        selected
                          ? "border-[#003c33] text-white"
                          : "bg-white border-[#d9d9dd] text-[#212121] hover:border-[#17171c]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId={`seo-filter-pill-${seoPillId}`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-[#003c33] z-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tag}</span>
                    </button>
                  );
                })}
              </div>

              {/* Verified SEO & AI-Search Case Studies */}
              <div className="space-y-8">
                {filteredSeoStudies.map((cs, idx) => (
                  <SeoStudyCard
                    key={cs.slug}
                    cs={cs}
                    index={idx}
                    total={filteredSeoStudies.length}
                    onExpandImage={setLightboxItem}
                  />
                ))}
              </div>

              {/* White-Label Analytics Proof Strip */}
              <div className="pt-4">
                <div className="mb-6">
                  <span className="mono-label text-[#ff7759] block mb-1.5">
                    Anonymized Analytics Snapshots
                  </span>
                  <h3 className="font-display text-2xl font-normal text-[#17171c]">
                    Search Console, Ahrefs &amp; Business Profile Proof
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {seoAnalyticsCharts.map((chart) => (
                    <button
                      key={chart.id}
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          src: chart.image,
                          title: chart.title,
                          caption: chart.metricHighlight,
                          category: chart.platform,
                        })
                      }
                      className="group text-left rounded-[12px] bg-white border border-[#d9d9dd] hover:border-[#17171c] overflow-hidden transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                    >
                      <div className="aspect-[16/10] w-full bg-[#f8f7f5] border-b border-[#d9d9dd] p-3 flex items-center justify-center overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={chart.image}
                          alt={chart.title}
                          loading="lazy"
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-4 flex flex-col justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#616161] block mb-1">
                            {chart.platform}
                          </span>
                          <div className="font-display text-base font-medium text-[#003c33]">
                            {chart.metricHighlight}
                          </div>
                        </div>
                        <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eeece7] group-hover:bg-[#17171c] text-[#17171c] group-hover:text-white border border-[#17171c]/15 group-hover:border-[#17171c] text-xs font-medium font-sans transition-colors self-start">
                          <Maximize2 size={11} aria-hidden="true" />
                          <span>Inspect Full Chart</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
