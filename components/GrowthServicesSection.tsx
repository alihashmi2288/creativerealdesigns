"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { GROWTH_SERVICES, getGrowthServiceHref } from "@/lib/growth-services";
import { playNavTap } from "@/lib/book-sounds";

/** Work shown on each card. Every image is framed for the shared 4:3 card. */
const COVERS: Record<string, { title: string; src: string }> = {
  "paid-ads": { title: "Paid ads (Google & Meta)", src: "/portfolio/growth/paid-ads/home-cover.webp" },
  "social-media": { title: "Social media marketing & management", src: "/portfolio/growth/social-media/botanical-hospitality-grid.webp" },
  "2d-animation": { title: "2D animation & motion", src: "/portfolio/growth/2d-animation/studio-character-animation-poster.webp" },
  "brand-identity": { title: "Brand identity", src: "/portfolio/growth/brand-identity/studio/ninth-terrace-packaging.webp" },
};

interface GrowthServicesSectionProps {
  id?: string;
  headingId?: string;
}

/**
 * Secondary Growth Services band. Kept separate from Core Services
 * (websites, mobile apps and SEO).
 */
export default function GrowthServicesSection({
  id = "growth-services",
  headingId = "growth-services-heading",
}: GrowthServicesSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="py-14 sm:py-20 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd] scroll-mt-24 cv-auto"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-8 sm:mb-12">
          <div className="lg:col-span-7">
            <span className="mono-label text-coral-ink mb-2.5 block">
              Growth services
            </span>
            <h2 id={headingId} className="section-display text-3xl sm:text-5xl text-[#212121]">
              Keep growing once you go live
            </h2>
          </div>
          <p className="lg:col-span-5 lg:ml-auto max-w-md text-[#616161] text-sm sm:text-base leading-relaxed">
            When your site or app is live, we can bring it traffic and keep your
            brand consistent everywhere else.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-12">
          {GROWTH_SERVICES.map((service) => {
            const cover = COVERS[service.slug];
            return (
              <Link
                key={service.slug}
                href={getGrowthServiceHref(service)}
                prefetch={false}
                onClick={() => playNavTap()}
                className="group block rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-4 focus-visible:ring-offset-[#eeece7]"
              >
                {cover && (
                  <span className="block aspect-[4/3] overflow-hidden rounded-[16px] bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                    />
                  </span>
                )}
                <span className="mt-5 flex items-start justify-between gap-5">
                  <span className="min-w-0">
                    <h3 className="font-display text-2xl leading-tight text-[#17171c]">
                      {cover?.title ?? service.title}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-sm sm:text-[15px] leading-relaxed text-[#616161]">
                      {service.cardSummary}
                    </p>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#c9c7c1] text-[#17171c] transition-colors duration-200 group-hover:border-[#003c33] group-hover:bg-[#003c33] group-hover:text-white"
                  >
                    <ArrowUpRight size={17} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
