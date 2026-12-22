"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { architectureComparisonRows } from "@/lib/services";
import { ScrollReveal, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

type FocusColumn = "all" | "cms" | "custom";

const FOCUS_TABS: { id: FocusColumn; label: string; shortLabel: string }[] = [
  { id: "all", label: "Compare All", shortLabel: "All" },
  { id: "cms", label: "Focus: WordPress / Shopify / Wix", shortLabel: "CMS & Stores" },
  { id: "custom", label: "Focus: Custom Websites", shortLabel: "Custom Web" },
];

// Keep Services strictly focused on capabilities & fit (pricing lives on /packages)
const SERVICE_COMPARISON_ROWS = architectureComparisonRows.filter(
  (row) => row.metric.toLowerCase() !== "starting price"
);

export default function ServiceComparisonDeck() {
  const [focus, setFocus] = useState<FocusColumn>("all");
  const pillId = useId();
  const shouldReduceMotion = useReducedMotion();

  const selectFocus = (next: FocusColumn) => {
    if (next === focus) return;
    playSoftDetent(next === "custom" ? 1.12 : next === "cms" ? 1.04 : 0.96);
    setFocus(next);
  };

  return (
    <div>
      {/* Interactive Column Focus Bar */}
      <ScrollReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div
          role="tablist"
          aria-label="Highlight comparison option"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#eeece7] border border-[#d9d9dd] w-full sm:w-fit"
        >
          {FOCUS_TABS.map((tab) => {
            const active = focus === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectFocus(tab.id)}
                className={`relative flex-1 sm:flex-none px-3 sm:px-4 py-2 min-h-[38px] rounded-full font-sans text-xs font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  active ? "text-white" : "text-[#212121] hover:text-[#17171c]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`comparison-focus-${pillId}`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    className={`absolute inset-0 rounded-full z-0 ${
                      tab.id === "custom" ? "bg-[#003c33]" : "bg-[#17171c]"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                  {tab.label}
                </span>
                <span className="relative z-10 sm:hidden whitespace-nowrap">
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161]">
          Side-by-side decision matrix
        </span>
      </ScrollReveal>

      {/* Desktop Architectural Comparison Table */}
      <div className="hidden md:block rounded-[14px] border border-[#d9d9dd] bg-white overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#d9d9dd] bg-[#eeece7]">
              <th
                scope="col"
                className="p-5 font-mono text-xs uppercase tracking-[0.03em] font-medium text-[#17171c] w-[19%]"
              >
                What Matters
              </th>
              <th
                scope="col"
                className={`p-5 font-mono text-xs uppercase tracking-[0.03em] font-normal text-[#616161] w-[23%] border-l border-[#d9d9dd] transition-opacity duration-200 ${
                  focus !== "all" ? "opacity-45" : "opacity-100"
                }`}
              >
                Generic Templates
              </th>
              <th
                scope="col"
                className={`p-5 font-mono text-xs uppercase tracking-[0.03em] font-medium text-white w-[29%] bg-[#17171c] border-l border-[#2b2b33] transition-opacity duration-200 ${
                  focus === "custom" ? "opacity-45" : "opacity-100"
                }`}
              >
                WordPress, Shopify &amp; Wix
              </th>
              <th
                scope="col"
                className={`p-5 font-mono text-xs uppercase tracking-[0.03em] font-medium text-white w-[29%] bg-[#003c33] border-l border-[#195d52] transition-opacity duration-200 ${
                  focus === "cms" ? "opacity-45" : "opacity-100"
                }`}
              >
                Custom Websites
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d9d9dd] text-sm">
            {SERVICE_COMPARISON_ROWS.map((row) => (
              <tr
                key={row.metric}
                className="hover:bg-[#eeece7]/35 transition-colors"
              >
                <th
                  scope="row"
                  className="p-4 sm:p-5 font-medium text-[#17171c] bg-white align-top"
                >
                  {row.metric}
                </th>
                <td
                  className={`p-4 sm:p-5 text-[#616161] bg-[#f8f7f5] border-l border-[#d9d9dd] align-top transition-opacity duration-200 ${
                    focus !== "all" ? "opacity-40" : "opacity-100"
                  }`}
                >
                  {row.genericTemplates}
                </td>
                <td
                  className={`p-4 sm:p-5 text-[#212121] border-l align-top transition-all duration-200 ${
                    focus === "cms"
                      ? "bg-[#eeece7]/55 border-[#17171c]/40 font-medium opacity-100"
                      : focus === "custom"
                        ? "bg-white border-[#d9d9dd] opacity-40"
                        : "bg-white border-[#d9d9dd] opacity-100"
                  }`}
                >
                  {row.managedCms}
                </td>
                <td
                  className={`p-4 sm:p-5 text-[#003c33] font-medium border-l align-top transition-all duration-200 ${
                    focus === "custom"
                      ? "bg-[#003c33]/[0.05] border-[#003c33]/50 opacity-100"
                      : focus === "cms"
                        ? "bg-white border-[#003c33]/25 opacity-40"
                        : "bg-white border-[#003c33]/30 opacity-100"
                  }`}
                >
                  {row.customCode}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Decision Cards (Zero Horizontal Scroll) */}
      <div className="md:hidden space-y-4">
        {SERVICE_COMPARISON_ROWS.map((row) => (
          <div
            key={row.metric}
            className="rounded-[14px] border border-[#d9d9dd] bg-white overflow-hidden"
          >
            <div className="px-4 py-3 bg-[#eeece7] border-b border-[#d9d9dd] font-mono text-xs uppercase tracking-[0.04em] font-medium text-[#17171c]">
              {row.metric}
            </div>
            <div className="divide-y divide-[#eeece7] text-xs font-sans">
              {focus === "all" && (
                <div className="p-4 bg-[#f8f7f5]">
                  <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#616161] mb-1">
                    Generic Templates
                  </div>
                  <div className="text-[#616161] leading-relaxed">
                    {row.genericTemplates}
                  </div>
                </div>
              )}
              {(focus === "all" || focus === "cms") && (
                <div className="p-4 bg-white">
                  <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#17171c] font-semibold mb-1">
                    WordPress, Shopify &amp; Wix
                  </div>
                  <div className="text-[#212121] leading-relaxed">
                    {row.managedCms}
                  </div>
                </div>
              )}
              {(focus === "all" || focus === "custom") && (
                <div className="p-4 bg-[#003c33]/[0.04]">
                  <div className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#003c33] font-semibold mb-1">
                    Custom Websites
                  </div>
                  <div className="text-[#003c33] font-medium leading-relaxed">
                    {row.customCode}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
