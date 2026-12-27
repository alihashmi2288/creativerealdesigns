"use client";

import { Fragment, useEffect, useId, useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  EASE_OUT_QUINT,
  SPRING_APPLE_FAST,
  SPRING_SNAPPY,
} from "@/components/MotionPrimitives";
import {
  packageCategoryMeta,
  getPackagesByCategory,
  getComparisonByCategory,
  type PackageCategoryId,
} from "@/lib/packages";
import ProposalDialog from "@/components/ProposalDialog";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import { useCurrency } from "@/src/context/CurrencyContext";
import { PACKAGE_ID_TO_PRICE_KEY } from "@/src/config/regionalPricing";
import { playFilterSwitch } from "@/lib/book-sounds";

interface PackagesShowcaseProps {
  initialCategory?: PackageCategoryId;
  showComparison?: boolean;
  compactDeliverables?: boolean;
  showCategoryHeader?: boolean;
  comparisonLinkLabelClassName?: string;
}

const categoryOrder: PackageCategoryId[] = ["custom-web", "cms", "mobile", "seo"];

const MOBILE_CATEGORY_LABELS: Record<PackageCategoryId, string> = {
  "custom-web": "Custom web",
  cms: "CMS & stores",
  mobile: "Mobile apps",
  seo: "Google SEO",
};

function PlanValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <span>{value}</span>;
  return value ? (
    <CheckCircle2
      size={16}
      className="text-[#003c33] mx-auto"
      aria-label="Included"
    />
  ) : (
    <span className="text-[#93939f]" role="img" aria-label="Not included">
      —
    </span>
  );
}

export default function PackagesShowcase({
  initialCategory = "custom-web",
  showComparison = true,
  compactDeliverables = false,
  showCategoryHeader = true,
  comparisonLinkLabelClassName = "",
}: PackagesShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<PackageCategoryId>(initialCategory);
  // The middle plan is the most popular one, so phones start there.
  const [phonePlan, setPhonePlan] = useState(1);
  const tabPillId = useId();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const { formatPriceKey } = useCurrency();
  const meta = packageCategoryMeta[activeCategory];
  const tiers = getPackagesByCategory(activeCategory);
  const comparisonGroups = getComparisonByCategory(activeCategory);

  const getTierPrice = (pkgId: string, fallback: string) => {
    const key = PACKAGE_ID_TO_PRICE_KEY[pkgId];
    return key ? formatPriceKey(key) : fallback;
  };

  return (
    <div>
      {/* Category Pill Toggle + Regional Currency Selector */}
      <div className="flex flex-col xl:flex-row items-center justify-center gap-3 sm:gap-4 mb-6">
        <div
          role="tablist"
          aria-label="Select pricing category"
          className="w-full lg:w-auto grid grid-cols-2 sm:grid-cols-4 lg:inline-flex lg:flex-row gap-1.5 lg:gap-1 p-1.5 rounded-[18px] lg:rounded-full bg-[#eeece7] border border-[#d9d9dd]"
        >
          {categoryOrder.map((catId, idx) => {
            const cat = packageCategoryMeta[catId];
            const isSelected = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  if (catId !== activeCategory) {
                    playFilterSwitch(idx);
                    setActiveCategory(catId);
                  }
                }}
                className={`relative w-full lg:w-auto px-3 lg:px-5 py-2.5 min-h-[42px] rounded-[12px] lg:rounded-full text-xs font-medium font-sans text-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isSelected
                    ? "text-white"
                    : "text-[#616161] hover:text-[#17171c]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={`pricing-tab-pill-${tabPillId}`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[12px] lg:rounded-full bg-[#17171c]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 hidden lg:inline whitespace-nowrap">
                  {cat.label}
                </span>
                <span className="relative z-10 lg:hidden whitespace-nowrap">
                  {MOBILE_CATEGORY_LABELS[catId]}
                </span>
              </button>
            );
          })}
        </div>
        <CurrencySwitcher />
      </div>

      {/* Active Category Header */}
      {showCategoryHeader && (
        <div className="text-center mb-8">
          <span className="mono-label text-coral-ink mb-2 block">
            {meta.eyebrow}
          </span>
          <h2 className="section-heading text-3xl sm:text-5xl text-[#212121] mb-3">
            {meta.heading}
          </h2>
          <p className="text-[#616161] font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {meta.description}
          </p>
        </div>
      )}

      {/* Quiet Flexible Guideline Note */}
      <p className="max-w-2xl mx-auto text-center text-xs sm:text-[13px] font-sans text-[#616161] mb-9 leading-relaxed">
        Prices shown are guidelines only, not fixed prices. Final scope and quote
        are tailored after one short call.
      </p>

      {/* Below desktop, one plan shows at a time instead of three stacked cards */}
      <div
        role="group"
        aria-label="Plan shown"
        className="lg:hidden mb-4 grid grid-cols-3 gap-1 rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-1"
      >
        {tiers.map((pkg, idx) => (
          <button
            key={pkg.id}
            type="button"
            aria-pressed={phonePlan === idx}
            onClick={() => {
              if (phonePlan !== idx) playFilterSwitch(idx);
              setPhonePlan(idx);
            }}
            className={`min-h-12 px-1.5 rounded-[10px] font-sans text-[13px] font-medium leading-tight cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
              phonePlan === idx ? "bg-[#17171c] text-white" : "text-[#616161]"
            }`}
          >
            {pkg.name}
          </button>
        ))}
      </div>

      {/* Elevated 3-Tier Pricing Grid (Pricing 1 Architecture, Zero Nested Cards) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch ${
            showComparison ? "mb-20" : "mb-10"
          }`}
        >
        {tiers.map((pkg, tierIndex) => {
          const displayedDeliverables = compactDeliverables
            ? pkg.deliverables.slice(0, 5)
            : pkg.deliverables.slice(0, 6);
          const isFeatured = Boolean(pkg.recommended);

          return (
            <motion.article
              key={pkg.id}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={SPRING_APPLE_FAST}
              className={`p-6 sm:p-8 lg:p-6 xl:p-8 min-w-0 relative flex flex-col justify-between rounded-[16px] border transition-colors duration-200 ${
                tierIndex === phonePlan ? "" : "max-lg:hidden"
              } ${
                isFeatured
                  ? "bg-[#17171c] border-[#17171c] text-white shadow-[0_18px_42px_rgba(23,23,28,0.16)]"
                  : "bg-[#f7f6f3] border-[#d9d9dd] text-[#212121] hover:border-[#17171c]"
              }`}
            >
              <div className="min-w-0">
                {/* Tier Header & Badge — wraps cleanly inside card on every mobile width */}
                <div className="flex flex-col gap-2 mb-4 min-w-0">
                  {pkg.badge && (
                    <span
                      className={`self-start inline-flex items-center font-sans text-[11px] font-medium px-2.5 py-1 rounded-full max-w-full leading-tight ${
                        isFeatured
                          ? "bg-[#ff7759] text-[#17171c]"
                          : "bg-white text-[#616161] border border-[#d9d9dd]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                  <h3
                    className={`font-display text-2xl sm:text-[26px] font-normal tracking-[-0.02em] leading-tight break-words ${
                      isFeatured ? "text-white" : "text-[#212121]"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                </div>

                <p
                  className={`text-sm font-sans mb-6 min-h-[40px] leading-relaxed ${
                    isFeatured ? "text-[#b8b8c2]" : "text-[#616161]"
                  }`}
                >
                  {pkg.tagline}
                </p>

                {/* Direct Clean Price Readout (no white box nested inside card) */}
                <div
                  className={`pb-6 mb-6 border-b ${
                    isFeatured ? "border-[#2f2f38]" : "border-[#d9d9dd]"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-2.5">
                    <span
                      className={`whitespace-nowrap text-[2.15rem] sm:text-[2.5rem] lg:text-[1.75rem] xl:text-[2.5rem] font-normal font-display tracking-[-0.03em] tabular-nums leading-none ${
                        isFeatured ? "text-white" : "text-[#17171c]"
                      }`}
                    >
                      {getTierPrice(pkg.id, pkg.price)}
                    </span>
                    <span
                      className={`font-sans text-xs font-medium ${
                        isFeatured ? "text-[#9a9aa6]" : "text-[#616161]"
                      }`}
                    >
                      {pkg.period === "Starting at"
                        ? "starting estimate"
                        : pkg.period.toLowerCase()}
                    </span>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 text-xs font-sans ${
                      isFeatured ? "text-[#d4d4dc]" : "text-[#616161]"
                    }`}
                  >
                    <Clock
                      size={13}
                      className={`shrink-0 ${
                        isFeatured ? "text-[#ff7759]" : "text-[#003c33]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {pkg.category === "seo"
                        ? pkg.turnaround
                        : `Ready in ${pkg.turnaround}`}
                    </span>
                  </div>
                </div>

                {!compactDeliverables && (
                  <p
                    className={`text-sm font-sans leading-relaxed mb-6 min-h-[60px] ${
                      isFeatured ? "text-[#c8c8d2]" : "text-[#616161]"
                    }`}
                  >
                    {pkg.description}
                  </p>
                )}

                {/* Scannable Deliverables Checklist */}
                <div className="mb-7">
                  <div
                    className={`font-sans text-xs font-medium mb-3.5 ${
                      isFeatured ? "text-white" : "text-[#17171c]"
                    }`}
                  >
                    What&apos;s included
                  </div>
                  <ul className="space-y-3">
                    {displayedDeliverables.map((item, idx) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm font-sans leading-snug ${
                          isFeatured ? "text-[#e9e9ef]" : "text-[#212121]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 size-4 rounded-full flex items-center justify-center shrink-0 ${
                            isFeatured
                              ? "bg-[#ff7759] text-[#17171c]"
                              : "bg-[#003c33] text-white"
                          }`}
                          aria-hidden="true"
                        >
                          <Check size={10} strokeWidth={3} />
                        </span>
                        <span
                          className={
                            idx === 0 && item.startsWith("Everything in ")
                              ? "font-medium"
                              : ""
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {!compactDeliverables && (
                  <div
                    className={`mb-4 text-xs font-sans ${
                      isFeatured ? "text-[#b8b8c2]" : "text-[#616161]"
                    }`}
                  >
                    Best for: {pkg.idealFor}
                  </div>
                )}

                <ProposalDialog defaultPackage={pkg.name}>
                  <button
                    type="button"
                    aria-label={`Choose ${pkg.name}: Book a free call`}
                    className={`w-full text-center py-3.5 px-6 min-h-[46px] rounded-full font-medium font-sans text-sm transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                      isFeatured
                        ? "bg-[#ff7759] text-[#17171c] hover:bg-[#ff8c73]"
                        : "border border-[#17171c] bg-white text-[#17171c] hover:bg-[#17171c] hover:text-white"
                    }`}
                  >
                    <span>Book a free call</span>
                  </button>
                </ProposalDialog>
              </div>
            </motion.article>
          );
        })}
        </motion.div>
      </AnimatePresence>

      {/* Synced Side-by-Side Comparison Table — Cohere Research Table Style */}
      {showComparison ? (
        <section
          className="mb-20"
          aria-labelledby="comparison-heading"
        >
          <div className="text-center mb-12">
            <span className="mono-label text-coral-ink mb-2 block">
              Side-by-Side Analysis · {meta.shortLabel}
            </span>
            <h2
              id="comparison-heading"
              className="section-heading text-3xl sm:text-5xl text-[#212121]"
            >
              Detailed package comparison
            </h2>
            <p className="text-[#616161] font-sans text-sm sm:text-base max-w-xl mx-auto mt-3">
              Compare every feature, platform capability, and deliverable across
              our{" "}
              {meta.id === "cms"
                ? "CMS website"
                : meta.shortLabel.toLowerCase()}{" "}
              tiers.
            </p>
          </div>

          {/* Phones and tablets compare one plan at a time instead of scrolling sideways */}
          <div
            role="group"
            aria-label="Plan shown in the comparison"
            className="lg:hidden mb-3 grid grid-cols-3 gap-1 rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-1"
          >
            {meta.tierHeaders.map((tier, idx) => (
              <button
                key={tier.name}
                type="button"
                aria-pressed={phonePlan === idx}
                onClick={() => setPhonePlan(idx)}
                className={`min-h-11 px-1.5 rounded-[10px] font-sans text-[13px] font-medium leading-tight cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  phonePlan === idx ? "bg-[#17171c] text-white" : "text-[#616161]"
                }`}
              >
                {tier.name}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-[8px] border border-[#d9d9dd] bg-white">
            <table className="w-full text-left border-collapse lg:min-w-[720px]">
              <thead>
                <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
                  <th
                    scope="col"
                    className="p-4 sm:p-5 font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#616161] w-1/2 lg:w-2/5"
                  >
                    Scope &amp; Capabilities
                  </th>
                  <th
                    scope="col"
                    className={`p-4 sm:p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] lg:w-1/5 ${phonePlan === 0 ? "" : "max-lg:hidden"}`}
                  >
                    {meta.tierHeaders[0].name}
                    <span className="block text-[#212121] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[0]
                        ? getTierPrice(tiers[0].id, meta.tierHeaders[0].price)
                        : meta.tierHeaders[0].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className={`p-4 sm:p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-medium text-white lg:w-1/5 bg-[#003c33] lg:border-x border-[#195d52] ${phonePlan === 1 ? "" : "max-lg:hidden"}`}
                  >
                    {meta.tierHeaders[1].name}
                    <span className="block text-white font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[1]
                        ? getTierPrice(tiers[1].id, meta.tierHeaders[1].price)
                        : meta.tierHeaders[1].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className={`p-4 sm:p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] lg:w-1/5 ${phonePlan === 2 ? "" : "max-lg:hidden"}`}
                  >
                    {meta.tierHeaders[2].name}
                    <span className="block text-[#212121] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[2]
                        ? getTierPrice(tiers[2].id, meta.tierHeaders[2].price)
                        : meta.tierHeaders[2].price}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonGroups.map((group) => (
                  <Fragment key={group.category}>
                    <tr>
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="bg-[#eeece7]/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] border-t border-b border-[#d9d9dd] text-left"
                      >
                        {group.category}
                      </th>
                    </tr>
                    {group.features.map((feature) => (
                      <tr
                        key={feature.name}
                        className="border-b border-[#d9d9dd] bg-white hover:bg-[#eeece7]/35 transition-colors"
                      >
                        <th
                          scope="row"
                          className="p-4 font-sans text-sm font-normal text-[#212121]"
                        >
                          {feature.name}
                        </th>

                        {[feature.starter, feature.growth, feature.scale].map(
                          (value, planIdx) => (
                            <td
                              key={meta.tierHeaders[planIdx].name}
                              className={`p-4 text-center font-sans text-sm ${
                                planIdx === 1
                                  ? "text-[#003c33] font-medium bg-white lg:border-x border-[#003c33]/25"
                                  : "text-[#616161]"
                              } ${planIdx === phonePlan ? "" : "max-lg:hidden"}`}
                            >
                              <PlanValue value={value} />
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="text-center px-2">
          <Link
            href={`/packages?category=${activeCategory}`}
            className="btn-secondary text-sm inline-flex items-center justify-center gap-1.5"
          >
            <span className={comparisonLinkLabelClassName || undefined}>
              Compare all packages and add-ons
            </span>
            <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
