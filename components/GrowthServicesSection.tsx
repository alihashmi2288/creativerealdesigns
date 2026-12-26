"use client";

import {
  CheckCircle2,
  Clapperboard,
  Megaphone,
  Palette,
  Share2,
} from "lucide-react";
import InteractiveButton from "@/components/InteractiveButton";
import { ScrollReveal } from "@/components/MotionPrimitives";
import {
  GROWTH_SERVICES,
  getGrowthServiceHref,
  type GrowthServiceIconId,
} from "@/lib/growth-services";

function GrowthIcon({ icon }: { icon: GrowthServiceIconId }) {
  switch (icon) {
    case "paid-ads":
      return <Megaphone size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "social-media":
      return <Share2 size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "animation":
      return <Clapperboard size={18} strokeWidth={1.8} aria-hidden="true" />;
    case "brand-identity":
      return <Palette size={18} strokeWidth={1.8} aria-hidden="true" />;
  }
}

interface GrowthServicesSectionProps {
  id?: string;
  headingId?: string;
}

/**
 * Dedicated secondary Growth Services band used on the Homepage and /services.
 * Always kept strictly separate from Core Services (Website Design & Development,
 * Mobile App Design & Development, and SEO). Zero heavy media — 0 KB image overhead.
 */
export default function GrowthServicesSection({
  id = "growth-services",
  headingId = "growth-services-heading",
}: GrowthServicesSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24 cv-auto"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <span className="mono-label text-[#ff7759] mb-2.5 block">
              Growth Services · After Launch
            </span>
            <h2
              id={headingId}
              className="section-display text-3xl sm:text-5xl text-[#17171c]"
            >
              Keep Growing Once You Go Live
            </h2>
          </div>

          <p className="lg:col-span-6 lg:text-right text-[#616161] font-sans text-sm sm:text-base leading-relaxed max-w-xl lg:ml-auto">
            Our Growth Services sit alongside your website, mobile app, and SEO
            foundation — helping bring in targeted traffic, sharpen your brand,
            and keep customers engaged.
          </p>
        </ScrollReveal>

        {/* 2x2 Architectural Growth Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {GROWTH_SERVICES.map((service) => {
            const href = getGrowthServiceHref(service);

            return (
              <article
                key={service.slug}
                className="rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c]/55 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-[#eeece7]">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="size-10 rounded-[10px] bg-[#003c33] text-white flex items-center justify-center shrink-0">
                        <GrowthIcon icon={service.icon} />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#616161] truncate">
                        {service.cardTagline}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#75758a] tabular-nums shrink-0">
                      {service.order}
                    </span>
                  </div>

                  {/* Title & Plain-English Summary */}
                  <h3 className="font-display text-2xl sm:text-[26px] font-normal leading-[1.2] tracking-[-0.015em] text-[#17171c] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed mb-6">
                    {service.cardSummary}
                  </p>

                  {/* 3 Concrete Highlights */}
                  <ul className="space-y-2.5 text-sm text-[#212121] font-sans mb-7">
                    {service.cardHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="text-[#003c33] shrink-0 mt-0.5"
                        />
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Pricing Placeholder + Page Link */}
                <div className="pt-5 border-t border-[#eeece7] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#75758a]">
                      Starting Rate
                    </div>
                    <div className="font-mono text-xs text-[#17171c] mt-0.5">
                      {service.priceLabel}
                    </div>
                  </div>

                  <InteractiveButton
                    href={href}
                    effect="sweep"
                    variant="outline"
                    size="sm"
                    className="self-start sm:self-auto"
                  >
                    {service.pageReady
                      ? `Explore ${service.shortTitle}`
                      : `Inquire About ${service.shortTitle}`}
                  </InteractiveButton>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Structural Reminder: Growth Supports Core */}
        <div className="mt-8 pt-6 border-t border-[#d9d9dd] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#616161] font-sans">
          <p>
            Need the core foundation first? Explore our primary{" "}
            <strong className="font-medium text-[#17171c]">
              Website Design &amp; Development, Mobile Apps, and SEO
            </strong>{" "}
            capabilities.
          </p>
          <InteractiveButton
            href="/services"
            effect="editorial"
            variant="forest"
            size="sm"
            className="shrink-0"
          >
            View Core Services
          </InteractiveButton>
        </div>
      </div>
    </section>
  );
}
