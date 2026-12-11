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
}

const categoryOrder: PackageCategoryId[] = ["custom-web", "cms", "mobile"];

export default function PackagesShowcase({
  initialCategory = "custom-web",
  showComparison = true,
  compactDeliverables = false,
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
      {/* Category Switcher + Regional Currency Selector */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
        <div
          role="tablist"
          aria-label="Select pricing category"
          className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-[14px] bg-[#eeece7] border border-[#e5e7eb]"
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
                className={`px-4 sm:px-6 py-2.5 min-h-[44px] rounded-[10px] text-xs font-medium font-sans whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17171c] ${
                  isSelected
                    ? "bg-[#17171c] text-white shadow-sm"
                    : "text-[#616161] hover:text-[#17171c] hover:bg-white/70"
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
      <div className="text-center mb-12">
        <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
          {meta.eyebrow}
        </span>
        <h2 className="text-3xl sm:text-4xl font-normal font-display text-[#17171c] tracking-tight mb-3">
          {meta.heading}
        </h2>
        <p className="text-[#616161] font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {meta.description}
        </p>
      </div>

      {/* 3-Card Pricing Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-16 sm:mb-20">
        {tiers.map((pkg) => {
          const displayedDeliverables = compactDeliverables
            ? pkg.deliverables.slice(0, 6)
            : pkg.deliverables;

          return (
            <div
              key={pkg.id}
              className={`p-8 sm:p-10 relative flex flex-col justify-between rounded-[16px] transition-all ${
                pkg.recommended
                  ? "border-2 border-[#17171c] bg-[#eeece7] shadow-sm"
                  : "border border-[#e5e7eb] bg-[#fafaf9] hover:border-[#d9d9dd]"
              }`}
            >
              <div>
                {pkg.badge && (
                  <div className="mb-3 text-xs font-mono font-semibold text-[#003c33] tracking-wider">
                    {pkg.badge}
                  </div>
                )}

                <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#17171c] tracking-tight mb-2">
                  {pkg.name}
                </h3>

                <p className="text-[#616161] text-xs font-sans mb-6 min-h-[32px]">
                  {pkg.tagline}
                </p>

                <div className="mb-6 p-5 rounded-[12px] bg-white border border-[#e5e7eb]">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl sm:text-4xl font-bold font-display text-[#17171c] tracking-tight tabular-nums">
                      {getTierPrice(pkg.id, pkg.price)}
                    </span>
                    <span className="text-xs tracking-wider text-[#616161] font-mono font-medium">
                      {pkg.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#003c33] font-mono font-medium">
                    <Clock size={13} aria-hidden="true" />
                    <span>Timeline: {pkg.turnaround}</span>
                  </div>
                </div>

                <p className="text-[#616161] text-xs sm:text-sm font-sans leading-relaxed mb-6">
                  {pkg.description}
                </p>

                <div className="pt-4 border-t border-[#d9d9dd] mb-8">
                  <div className="text-xs font-mono font-semibold text-[#616161] mb-3">
                    Included Deliverables
                  </div>
                  <ul className="space-y-3">
                    {displayedDeliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#212121] font-sans"
                      >
                        <CheckCircle2
                          size={16}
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
                <div className="mb-4 text-xs text-[#616161] font-sans italic">
                  Ideal for: {pkg.idealFor}
                </div>

                <ProposalDialog defaultPackage={pkg.name}>
                  <button
                    type="button"
                    aria-label={`Choose ${pkg.name}: Request project proposal`}
                    className={`w-full text-center py-3.5 min-h-[44px] rounded-full font-medium font-sans text-xs transition-all block cursor-pointer ${
                      pkg.recommended ? "btn-primary" : "btn-pill-outline"
                    }`}
                  >
                    <span>Choose {pkg.name}</span>
                  </button>
                </ProposalDialog>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synced Side-by-Side Comparison Table */}
      {showComparison ? (
        <section
          className="mb-16 sm:mb-24"
          aria-labelledby="comparison-heading"
        >
          <div className="text-center mb-12">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
              Side-by-Side Analysis · {meta.shortLabel}
            </span>
            <h2
              id="comparison-heading"
              className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight"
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

          <div className="overflow-x-auto rounded-[16px] border border-[#d9d9dd] bg-white">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#d9d9dd] bg-[#fafaf9]">
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono uppercase tracking-wider text-[#616161] w-2/5"
                  >
                    Scope &amp; Capabilities
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center text-xs font-mono uppercase tracking-wider text-[#17171c] w-1/5"
                  >
                    {meta.tierHeaders[0].name}
                    <span className="block text-[#17171c] font-bold text-sm mt-1 tabular-nums">
                      {tiers[0]
                        ? getTierPrice(tiers[0].id, meta.tierHeaders[0].price)
                        : meta.tierHeaders[0].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center text-xs font-mono uppercase tracking-wider text-[#003c33] w-1/5 bg-[#edfce9]/40 border-x border-[#d9d9dd]"
                  >
                    {meta.tierHeaders[1].name}
                    <span className="block text-[#003c33] font-bold text-sm mt-1 tabular-nums">
                      {tiers[1]
                        ? getTierPrice(tiers[1].id, meta.tierHeaders[1].price)
                        : meta.tierHeaders[1].price}
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-center text-xs font-mono uppercase tracking-wider text-[#17171c] w-1/5"
                  >
                    {meta.tierHeaders[2].name}
                    <span className="block text-[#17171c] font-bold text-sm mt-1 tabular-nums">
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
                        className="bg-[#eeece7] px-5 py-2.5 font-mono font-medium text-xs uppercase tracking-wider text-[#17171c] border-t border-b border-[#d9d9dd] text-left"
                      >
                        {group.category}
                      </th>
                    </tr>
                    {group.features.map((feature, fIdx) => (
                      <tr
                        key={feature.name}
                        className={`border-b border-[#e5e7eb] hover:bg-[#fafaf9] transition-colors ${
                          fIdx % 2 === 0 ? "bg-white" : "bg-[#fdfdfd]"
                        }`}
                      >
                        <th
                          scope="row"
                          className="p-4 font-sans text-xs sm:text-sm font-normal text-[#212121]"
                        >
                          {feature.name}
                        </th>

                        <td className="p-4 text-center font-sans text-xs sm:text-sm text-[#616161]">
                          {typeof feature.starter === "boolean" ? (
                            feature.starter ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f] font-bold"
                                aria-label="Not included"
                              >
                                -
                              </span>
                            )
                          ) : (
                            <span>{feature.starter}</span>
                          )}
                        </td>

                        <td className="p-4 text-center font-sans text-xs sm:text-sm text-[#003c33] font-medium bg-[#edfce9]/20 border-x border-[#d9d9dd]">
                          {typeof feature.growth === "boolean" ? (
                            feature.growth ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f] font-bold"
                                aria-label="Not included"
                              >
                                -
                              </span>
                            )
                          ) : (
                            <span className="font-semibold">
                              {feature.growth}
                            </span>
                          )}
                        </td>

                        <td className="p-4 text-center font-sans text-xs sm:text-sm text-[#616161]">
                          {typeof feature.scale === "boolean" ? (
                            feature.scale ? (
                              <CheckCircle2
                                size={16}
                                className="text-[#003c33] mx-auto"
                                aria-label="Included"
                              />
                            ) : (
                              <span
                                className="text-[#93939f] font-bold"
                                aria-label="Not included"
                              >
                                -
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
        <div className="text-center">
          <Link
            href={`/packages?category=${activeCategory}`}
            className="btn-secondary text-sm inline-flex items-center gap-2 font-medium"
          >
            <span>View Full Side-by-Side Comparison &amp; Add-Ons</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
