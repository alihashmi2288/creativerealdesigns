"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ArrowRight } from "lucide-react";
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
  showQuickGuide?: boolean;
  comparisonLinkLabelClassName?: string;
}

const categoryOrder: PackageCategoryId[] = ["custom-web", "cms", "mobile"];

const quickGuideItems: {
  catId: PackageCategoryId;
  question: string;
  recommendation: string;
}[] = [
  {
    catId: "custom-web",
    question: "Want maximum speed & custom features?",
    recommendation: "Custom Websites",
  },
  {
    catId: "cms",
    question: "Want to edit pages or run a store yourself?",
    recommendation: "WordPress, Shopify & Wix",
  },
  {
    catId: "mobile",
    question: "Launching an iPhone & Android app?",
    recommendation: "Mobile Apps",
  },
];

export default function PackagesShowcase({
  initialCategory = "custom-web",
  showComparison = true,
  compactDeliverables = false,
  showCategoryHeader = true,
  showQuickGuide = false,
  comparisonLinkLabelClassName = "",
}: PackagesShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<PackageCategoryId>(initialCategory);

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
      {/* Optional Buyer Quick Guide ("Not sure which option fits?") */}
      {showQuickGuide && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl mx-auto mb-8">
          {quickGuideItems.map((item) => {
            const isSelected = activeCategory === item.catId;
            return (
              <button
                key={item.catId}
                type="button"
                onClick={() => setActiveCategory(item.catId)}
                className={`text-left px-4 py-3.5 rounded-[8px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6ee6] ${
                  isSelected
                    ? "bg-[#edfce9] border-[#003c33] text-[#17171c]"
                    : "bg-white border-[#d9d9dd] text-[#616161] hover:border-[#17171c]"
                }`}
              >
                <span className="block text-xs font-sans text-[#616161] mb-0.5">
                  {item.question}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium font-sans text-[#003c33]">
                  Pick {item.recommendation}
                  <ArrowRight size={12} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Category Switcher + Regional Currency Selector */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10">
        <div
          role="tablist"
          aria-label="Select pricing category"
          className="w-full sm:w-auto grid grid-cols-1 sm:inline-flex sm:flex-row gap-1 p-1.5 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd]"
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
                className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 min-h-[44px] rounded-[4px] text-xs font-medium font-sans whitespace-nowrap text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4c6ee6] ${
                  isSelected
                    ? "bg-[#17171c] text-white"
                    : "text-[#616161] hover:text-[#17171c] hover:bg-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
        <CurrencySwitcher />
      </div>

      {/* Active Category Header */}
      {showCategoryHeader && (
        <div className="text-center mb-12">
          <span className="mono-label text-xs text-[#003c33] mb-2 block">
            {meta.eyebrow}
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl text-[#17171c] mb-3">
            {meta.heading}
          </h2>
          <p className="text-[#616161] font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {meta.description}
          </p>
        </div>
      )}

      {/* 3-Card Pricing Grid (DESIGN.md product-card: 8px radius, flat, warm stone / white alternation) */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch ${showComparison ? "mb-16 sm:mb-20" : "mb-10"}`}>
        {tiers.map((pkg) => {
          const displayedDeliverables = compactDeliverables
            ? pkg.deliverables.slice(0, 4)
            : pkg.deliverables;

          return (
            <div
              key={pkg.id}
              className={`${compactDeliverables ? "p-6 sm:p-8" : "p-6 sm:p-8"} min-w-0 relative flex flex-col justify-between rounded-[8px] transition-colors ${
                pkg.recommended
                  ? "border-2 border-[#17171c] bg-[#eeece7]"
                  : "border border-[#d9d9dd] bg-white hover:border-[#17171c]"
              }`}
            >
              <div className="min-w-0">
                {pkg.badge && (
                  <div className="mono-label mb-2.5 text-xs text-[#003c33]">
                    {pkg.badge}
                  </div>
                )}

                <h3 className="card-heading text-2xl sm:text-[28px] text-[#17171c] mb-1.5">
                  {pkg.name}
                </h3>

                <p className="text-[#616161] text-sm font-sans mb-5 min-h-[36px] leading-relaxed">
                  {pkg.tagline}
                </p>

                <div className={`mb-5 p-4 sm:p-5 rounded-[8px] border min-w-0 ${
                  pkg.recommended
                    ? "bg-white border-[#d9d9dd]"
                    : "bg-[#eeece7] border-[#d9d9dd]"
                }`}>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1.5">
                    <span className="text-[1.75rem] sm:text-3xl lg:text-[2.25rem] font-normal font-display text-[#17171c] tracking-[-0.02em] tabular-nums leading-none break-words max-w-full">
                      {getTierPrice(pkg.id, pkg.price)}
                    </span>
                    <span className="mono-label text-[11px] sm:text-xs text-[#616161]">
                      {pkg.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#003c33] font-mono">
                    <Clock size={13} className="shrink-0" aria-hidden="true" />
                    <span>Ready in {pkg.turnaround}</span>
                  </div>
                </div>

                {!compactDeliverables && (
                  <p className="text-[#616161] text-sm font-sans leading-relaxed mb-6">
                    {pkg.description}
                  </p>
                )}

                <div className="pt-4 border-t border-[#d9d9dd] mb-6">
                  <div className="mono-label text-xs text-[#75758a] mb-3">
                    What&apos;s Included
                  </div>
                  <ul className="space-y-2.5">
                    {displayedDeliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#212121] font-sans"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#003c33] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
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
                    aria-label={`Choose ${pkg.name}: Request project proposal`}
                    className={`w-full text-center py-3 min-h-[44px] font-medium font-sans text-xs transition-all block cursor-pointer ${
                      pkg.recommended ? "btn-primary" : "btn-pill-outline"
                    }`}
                  >
                    <span>Get Started with {pkg.name}</span>
                  </button>
                </ProposalDialog>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synced Side-by-Side Comparison Table (DESIGN.md research-table style) */}
      {showComparison ? (
        <section
          className="mb-16 sm:mb-24"
          aria-labelledby="comparison-heading"
        >
          <div className="text-center mb-12">
            <span className="mono-label text-xs text-[#003c33] mb-2 block">
              Side-by-Side Analysis · {meta.shortLabel}
            </span>
            <h2
              id="comparison-heading"
              className="section-heading text-3xl sm:text-5xl text-[#17171c]"
            >
              Detailed Package Comparison
            </h2>
            <p className="text-[#616161] font-sans text-sm sm:text-base max-w-xl mx-auto mt-2">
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
                    className="p-5 mono-label text-xs text-[#616161] w-2/5"
                  >
                    Scope &amp; Capabilities
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center mono-label text-xs text-[#17171c] w-1/5"
                  >
                    {meta.tierHeaders[0].name}
                    <span className="block text-[#17171c] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[0]
                        ? getTierPrice(tiers[0].id, meta.tierHeaders[0].price)
                        : meta.tierHeaders[0].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center mono-label text-xs text-[#003c33] w-1/5 bg-[#edfce9] border-x border-[#d9d9dd]"
                  >
                    {meta.tierHeaders[1].name}
                    <span className="block text-[#003c33] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
                      {tiers[1]
                        ? getTierPrice(tiers[1].id, meta.tierHeaders[1].price)
                        : meta.tierHeaders[1].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center mono-label text-xs text-[#17171c] w-1/5"
                  >
                    {meta.tierHeaders[2].name}
                    <span className="block text-[#17171c] font-sans font-medium text-sm mt-1 tabular-nums normal-case">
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
                        className="bg-[#eeece7] px-5 py-2.5 mono-label text-xs text-[#17171c] border-t border-b border-[#d9d9dd] text-left"
                      >
                        {group.category}
                      </th>
                    </tr>
                    {group.features.map((feature, fIdx) => (
                      <tr
                        key={feature.name}
                        className={`border-b border-[#e5e7eb] hover:bg-[#f2f2f2] transition-colors ${
                          fIdx % 2 === 0 ? "bg-white" : "bg-[#f2f2f2]/40"
                        }`}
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

                        <td className="p-4 text-center font-sans text-sm text-[#003c33] font-medium bg-[#edfce9]/50 border-x border-[#d9d9dd]">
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
                            <span>
                              {feature.growth}
                            </span>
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
            <span className={comparisonLinkLabelClassName || undefined}>View Full Side-by-Side Comparison &amp; Add-Ons</span>
            <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
