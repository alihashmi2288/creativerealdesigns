"use client";

import { Fragment, useEffect, useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_QUINT, SPRING_SNAPPY } from "@/components/MotionPrimitives";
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

interface PackagesShowcaseProps {
  initialCategory?: PackageCategoryId;
  showComparison?: boolean;
  compactDeliverables?: boolean;
  showCategoryHeader?: boolean;
  comparisonLinkLabelClassName?: string;
}

const categoryOrder: PackageCategoryId[] = ["custom-web", "cms", "mobile", "seo"];

export default function PackagesShowcase({
  initialCategory = "custom-web",
  showComparison = true,
  compactDeliverables = false,
  showCategoryHeader = true,
  comparisonLinkLabelClassName = "",
}: PackagesShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<PackageCategoryId>(initialCategory);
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
      {/* Category Switcher + Regional Currency Selector */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
        <div
          role="tablist"
          aria-label="Select pricing category"
          className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-2 lg:inline-flex lg:flex-row gap-1 p-1.5 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd]"
        >
          {categoryOrder.map((catId) => {
            const cat = packageCategoryMeta[catId];
            const isSelected = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(catId)}
                className={`relative w-full lg:w-auto px-4 py-2.5 min-h-[44px] rounded-[6px] text-xs font-medium font-sans whitespace-nowrap text-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isSelected
                    ? "text-white"
                    : "text-[#616161] hover:text-[#212121]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={`pricing-tab-pill-${tabPillId}`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[6px] bg-[#17171c] border border-[#17171c]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
        <CurrencySwitcher />
      </div>

      {/* Active Category Header */}
      {showCategoryHeader && (
        <div className="text-center mb-8">
          <span className="mono-label text-[#ff7759] mb-2 block">
            {meta.eyebrow}
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl text-[#212121] mb-3">
            {meta.heading}
          </h2>
          <p className="text-[#616161] font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {meta.description}
          </p>
        </div>
      )}

      {/* Calm Flexible Pricing Disclaimer */}
      <p className="max-w-3xl mx-auto text-center text-xs sm:text-sm font-sans text-[#616161] bg-[#eeece7]/60 border border-[#d9d9dd] rounded-[8px] px-4 py-3 mb-8 leading-relaxed">
        Note: Packages shown are baseline estimates to help you plan. Every
        project is unique—we finalize exact scope and pricing on a quick call or
        message.
      </p>

      {/* 3-Card Pricing Grid */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT_QUINT }}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch ${
            showComparison ? "mb-20" : "mb-10"
          }`}
        >
        {tiers.map((pkg) => {
          const displayedDeliverables = compactDeliverables
            ? pkg.deliverables.slice(0, 5)
            : pkg.deliverables.slice(0, 6);

          return (
            <div
              key={pkg.id}
              className={`p-6 sm:p-8 min-w-0 relative flex flex-col justify-between rounded-[8px] bg-[#eeece7] transition-colors ${
                pkg.recommended
                  ? "border-2 border-[#003c33]"
                  : "border border-[#d9d9dd] hover:border-[#17171c]"
              }`}
            >
              <div className="min-w-0">
                <div className="min-h-[28px] mb-3">
                  {pkg.badge && (
                    <span
                      className={`inline-flex items-center font-mono text-[11px] uppercase tracking-[0.02em] px-3 py-1 rounded-full ${
                        pkg.recommended
                          ? "bg-[#003c33] text-white border border-[#003c33]"
                          : "bg-white text-[#616161] border border-[#d9d9dd]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="card-heading text-2xl sm:text-[26px] text-[#212121] mb-1.5">
                  {pkg.name}
                </h3>

                <p className="text-[#616161] text-sm font-sans mb-5 min-h-[40px] leading-relaxed">
                  {pkg.tagline}
                </p>

                <div className="mb-5 p-4 sm:p-5 rounded-[8px] border border-[#d9d9dd] bg-white min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2">
                    <span className="text-[1.75rem] sm:text-3xl lg:text-[2.25rem] font-normal font-display text-[#212121] tracking-[-0.02em] tabular-nums leading-none break-words max-w-full">
                      {getTierPrice(pkg.id, pkg.price)}
                    </span>
                    <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.02em] text-[#616161]">
                      {pkg.period === "Starting at"
                        ? "Starting estimate"
                        : pkg.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#616161] font-mono">
                    <Clock size={13} className="shrink-0 text-[#003c33]" aria-hidden="true" />
                    <span>
                      {pkg.category === "seo"
                        ? pkg.turnaround
                        : `Ready in ${pkg.turnaround}`}
                    </span>
                  </div>
                </div>

                {!compactDeliverables && (
                  <p className="text-[#616161] text-sm font-sans leading-relaxed mb-5 min-h-[60px]">
                    {pkg.description}
                  </p>
                )}

                <div className="pt-4 border-t border-[#d9d9dd] mb-6">
                  <div className="font-mono text-xs uppercase tracking-[0.02em] text-[#616161] mb-3">
                    What&apos;s Included
                  </div>
                  <ul className="space-y-2.5">
                    {displayedDeliverables.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#212121] font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#003c33] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className={idx === 0 && item.startsWith("Everything in ") ? "font-medium" : ""}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {!compactDeliverables && (
                  <div className="mb-4 text-xs text-[#616161] font-sans">
                    Best for: {pkg.idealFor}
                  </div>
                )}

                <ProposalDialog defaultPackage={pkg.name}>
                  <button
                    type="button"
                    aria-label={`Choose ${pkg.name}: Book a Free Strategy Call`}
                    className={`w-full text-center py-3 px-6 min-h-[44px] rounded-[32px] font-medium font-sans text-xs transition-colors duration-200 block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                      pkg.recommended
                        ? "btn-primary"
                        : "border border-[#17171c] bg-transparent text-[#17171c] hover:bg-[#17171c] hover:text-white"
                    }`}
                  >
                    <span>Book a Free Strategy Call</span>
                  </button>
                </ProposalDialog>
              </div>
            </div>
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
            <span className="mono-label text-[#ff7759] mb-2 block">
              Side-by-Side Analysis · {meta.shortLabel}
            </span>
            <h2
              id="comparison-heading"
              className="section-heading text-3xl sm:text-5xl text-[#212121]"
            >
              Detailed Package Comparison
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

          <div className="overflow-x-auto rounded-[8px] border border-[#d9d9dd] bg-white">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
                  <th
                    scope="col"
                    className="p-5 font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#616161] w-2/5"
                  >
                    Scope &amp; Capabilities
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] w-1/5"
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
                    className="p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] w-1/5 bg-[#edfce9] border-x border-[#d9d9dd]"
                  >
                    {meta.tierHeaders[1].name}
                    <span className="block text-[#212121] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[1]
                        ? getTierPrice(tiers[1].id, meta.tierHeaders[1].price)
                        : meta.tierHeaders[1].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center font-mono text-xs uppercase tracking-[0.02em] font-normal text-[#212121] w-1/5"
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

                        <td className="p-4 text-center font-sans text-sm text-[#616161]">
                          {typeof feature.starter === "boolean" ? (
                            feature.starter ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f]"
                                aria-label="Not included"
                              >
                                —
                              </span>
                            )
                          ) : (
                            <span>{feature.starter}</span>
                          )}
                        </td>

                        <td className="p-4 text-center font-sans text-sm text-[#212121] font-medium bg-[#edfce9]/70 border-x border-[#d9d9dd]">
                          {typeof feature.growth === "boolean" ? (
                            feature.growth ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f]"
                                aria-label="Not included"
                              >
                                —
                              </span>
                            )
                          ) : (
                            <span>{feature.growth}</span>
                          )}
                        </td>

                        <td className="p-4 text-center font-sans text-sm text-[#616161]">
                          {typeof feature.scale === "boolean" ? (
                            feature.scale ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f]"
                                aria-label="Not included"
                              >
                                —
                              </span>
                            )
                          ) : (
                            <span>{feature.scale}</span>
                          )}
                        </td>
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
            className="btn-secondary text-sm inline-flex flex-wrap items-center justify-center gap-1.5 text-center"
          >
            <span className={comparisonLinkLabelClassName || undefined}>
              View Full Side-by-Side Comparison &amp; Add-Ons
            </span>
            <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
