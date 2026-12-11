"use client";

import { useState } from "react";
import {
  Palette,
  Code2,
  Search,
  Layers,
  ShoppingBag,
  Smartphone,
  Cpu,
  Target,
  Wrench,
  CheckCircle2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import {
  serviceCategories,
  filterServicesByCategory,
  type ServiceCategory,
  type ServiceIconName,
} from "@/lib/services";
import ProposalDialog from "@/components/ProposalDialog";
import { useCurrency } from "@/src/context/CurrencyContext";
import { SERVICE_ID_TO_PRICE_KEY } from "@/src/config/regionalPricing";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  palette: Palette,
  code: Code2,
  search: Search,
  layers: Layers,
  "shopping-bag": ShoppingBag,
  smartphone: Smartphone,
  cpu: Cpu,
  target: Target,
  wrench: Wrench,
};

export default function ServicesCatalog() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const { formatPriceKey } = useCurrency();
  const visibleServices = filterServicesByCategory(activeCategory);

  return (
    <div>
      {/* Segmented Category Filter Controls */}
      <div className="flex justify-center mb-10 sm:mb-12">
        <div
          role="tablist"
          aria-label="Filter services by discipline"
          className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-[14px] bg-[#eeece7] border border-[#e5e7eb]"
        >
          {serviceCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const count = filterServicesByCategory(cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 min-h-[42px] rounded-[10px] text-xs font-medium font-sans whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17171c] ${
                  isSelected
                    ? "bg-[#17171c] text-white shadow-sm"
                    : "text-[#616161] hover:text-[#17171c] hover:bg-white/70"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                    isSelected ? "text-[#d9d9dd]" : "text-[#75758a]"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleServices.map((service) => {
          const IconComponent = iconMap[service.icon];
          return (
            <div
              key={service.id}
              id={service.id}
              className="p-8 sm:p-9 group relative flex flex-col justify-between rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-all scroll-mt-28"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="size-12 rounded-[8px] bg-[#eeece7] border border-[#e5e7eb] flex items-center justify-center text-[#17171c] shrink-0">
                    <IconComponent className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums">
                    <div className="font-semibold text-[#17171c]">
                      {SERVICE_ID_TO_PRICE_KEY[service.id]
                        ? formatPriceKey(SERVICE_ID_TO_PRICE_KEY[service.id])
                        : service.startingPrice}
                    </div>
                    <div className="text-[#75758a] text-[11px]">
                      {service.turnaround}
                    </div>
                  </div>
                </div>

                <span className="text-[#003c33] text-xs font-mono font-medium tracking-wider block mb-1.5">
                  {service.subtitle}
                </span>
                <h3 className="text-2xl font-bold font-display text-[#17171c] tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-[#616161] text-sm leading-relaxed font-sans mb-5">
                  {service.desc}
                </p>

                {service.platforms && service.platforms.length > 0 && (
                  <div className="mb-5 text-xs font-mono text-[#616161] flex flex-wrap items-center gap-x-2 gap-y-1">
                    {service.platforms.map((platform, idx) => (
                      <span key={platform} className="inline-flex items-center gap-2">
                        <span className="text-[#17171c] font-medium">{platform}</span>
                        {idx < service.platforms!.length - 1 && (
                          <span className="text-[#93939f]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-[#e5e7eb] mb-8">
                  <div className="text-xs font-mono font-semibold text-[#616161] mb-2.5">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#212121] font-sans"
                      >
                        <CheckCircle2
                          size={13}
                          className="text-[#003c33] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ProposalDialog defaultPackage={service.proposalValue}>
                <button
                  type="button"
                  aria-label={`Discuss your project: Inquire about ${service.title}`}
                  className="btn-pill-outline w-full justify-between min-h-[44px] py-2.5 px-5 text-xs font-medium cursor-pointer group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </button>
              </ProposalDialog>
            </div>
          );
        })}
      </div>
    </div>
  );
}
