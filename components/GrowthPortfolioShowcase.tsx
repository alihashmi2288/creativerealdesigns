"use client";

import { useId, useState } from "react";
import {
  Clapperboard,
  Maximize2,
  Megaphone,
  Palette,
  Play,
  Share2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import {
  GROWTH_SERVICES,
  getGrowthServiceHref,
  type GrowthSampleItem,
  type GrowthServiceIconId,
} from "@/lib/growth-services";
import { playFilterSwitch, playSoftDetent } from "@/lib/book-sounds";

function GrowthTabIcon({ icon }: { icon: GrowthServiceIconId }) {
  switch (icon) {
    case "paid-ads":
      return <Megaphone size={15} strokeWidth={1.9} aria-hidden="true" />;
    case "social-media":
      return <Share2 size={15} strokeWidth={1.9} aria-hidden="true" />;
    case "animation":
      return <Clapperboard size={15} strokeWidth={1.9} aria-hidden="true" />;
    case "brand-identity":
      return <Palette size={15} strokeWidth={1.9} aria-hidden="true" />;
  }
}

function PortfolioVideoFacadeCard({ item }: { item: GrowthSampleItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c]/55 overflow-hidden flex flex-col transition-colors duration-200">
      <div className="relative aspect-video w-full bg-[#17171c] overflow-hidden">
        {playing ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="w-full h-full object-contain bg-[#17171c]"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              playSoftDetent(1.08);
              setPlaying(true);
            }}
            aria-label={`Play ${item.title}`}
            className="group relative w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
          >
            {item.poster && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.poster}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#17171c]/26 group-hover:bg-[#17171c]/16 transition-colors"
            />
            <span
              aria-hidden="true"
              className="relative z-10 size-14 rounded-full bg-white text-[#17171c] flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105"
            >
              <Play size={20} fill="currentColor" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[10px] uppercase tracking-[0.04em]">
            {item.platform}
          </span>
          <h3 className="font-display text-lg text-[#17171c] mt-2 leading-snug">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#616161] font-sans leading-relaxed mt-1.5">
            {item.caption}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Dedicated Growth Services Portfolio section displayed below Core Portfolio
 * (Websites, UI & Web Design, Mobile Apps, SEO) on /portfolio.
 * Driven directly from lib/growth-services.ts with zero duplicate assets.
 */
export default function GrowthPortfolioShowcase() {
  const [activeSlug, setActiveSlug] = useState<string>(
    GROWTH_SERVICES[0]?.slug ?? "paid-ads"
  );
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const tabPillId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const activeService =
    GROWTH_SERVICES.find((s) => s.slug === activeSlug) ?? GROWTH_SERVICES[0];

  if (!activeService) return null;

  return (
    <section
      id="growth-portfolio"
      aria-labelledby="growth-portfolio-heading"
      className="mt-20 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] p-5 sm:p-10 lg:p-12 scroll-mt-28 cv-auto"
    >
      {/* Header + Mobile-Safe Growth Discipline Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-7 border-b border-[#d9d9dd]">
        <div className="max-w-xl">
          <span className="mono-label text-[#ff7759] mb-2 block">
            Growth Services Portfolio
          </span>
          <h2
            id="growth-portfolio-heading"
            className="section-heading text-3xl sm:text-4xl text-[#17171c] mb-2"
          >
            Paid Ads, Social, Motion &amp; Brand Work
          </h2>
          <p className="text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed">
            Switch between our post-launch Growth disciplines below to inspect
            verified campaign snapshots, social systems, 2D motion, and brand
            identities.
          </p>
        </div>

        {/* High-Contrast Dark Switcher Rail (matches upgraded Services nav) */}
        <div
          role="tablist"
          aria-label="Filter Growth Services portfolio"
          className="w-full xl:w-auto grid grid-cols-2 sm:inline-flex items-center gap-1.5 sm:gap-1 p-1.5 rounded-[18px] sm:rounded-full bg-[#17171c] border border-[#17171c] shrink-0"
        >
          {GROWTH_SERVICES.map((service, idx) => {
            const isActive = service.slug === activeService.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (service.slug !== activeService.slug) {
                    setActiveSlug(service.slug);
                    playFilterSwitch(idx);
                  }
                }}
                className={`relative px-3 sm:px-4 py-2.5 min-h-[42px] rounded-[12px] sm:rounded-full text-xs sm:text-[13px] font-sans font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isActive
                    ? "text-[#17171c]"
                    : "text-[#c8c8d2] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`growth-portfolio-tab-${tabPillId}`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[12px] sm:rounded-full bg-white shadow-[0_6px_16px_rgba(0,0,0,0.22)] z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className={
                      isActive ? "text-[#003c33]" : "text-[#ffad9b]"
                    }
                  >
                    <GrowthTabIcon icon={service.icon} />
                  </span>
                  <span>{service.shortTitle}</span>
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      isActive ? "text-[#616161]" : "text-[#8e8e9a]"
                    }`}
                  >
                    {service.sampleWork.length}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Growth Service Context Bar */}
      <div className="mt-6 mb-8 rounded-[14px] bg-white border border-[#d9d9dd] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <span className="size-10 rounded-[10px] bg-[#003c33] text-white flex items-center justify-center shrink-0">
            <GrowthTabIcon icon={activeService.icon} />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg sm:text-xl text-[#17171c] leading-tight">
                {activeService.title}
              </h3>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[#616161] bg-[#eeece7] px-2.5 py-0.5 rounded-full">
                {activeService.cardTagline}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#616161] font-sans mt-1 leading-relaxed">
              {activeService.sampleWorkSubtitle}
            </p>
          </div>
        </div>

        <InteractiveButton
          href={getGrowthServiceHref(activeService)}
          effect="editorial"
          variant="forest"
          size="sm"
          className="shrink-0 self-start md:self-auto"
        >
          Explore {activeService.shortTitle} Service
        </InteractiveButton>
      </div>

      {/* Animated Portfolio Showcase Grid */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeService.slug}
          role="tabpanel"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE_OUT_QUINT }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {activeService.sampleWork.map((item) =>
              item.kind === "video" ? (
                <PortfolioVideoFacadeCard key={item.id} item={item} />
              ) : (
                <article
                  key={item.id}
                  className="rounded-[16px] bg-white border border-[#d9d9dd] hover:border-[#17171c]/60 overflow-hidden flex flex-col transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        src: item.src,
                        title: item.title,
                        caption: item.metricHighlight
                          ? `${item.metricHighlight} — ${item.caption}`
                          : item.caption,
                        category: item.platform,
                      })
                    }
                    aria-label={`Inspect ${item.title}`}
                    className="group relative w-full text-left bg-[#f8f7f5] border-b border-[#eeece7] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                  >
                    <div className="w-full p-3 sm:p-4 bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block rounded-[8px] border border-[#eeece7] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.012]"
                      />
                    </div>

                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#17171c]/88 text-white font-mono text-[10.5px] opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={11} aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[10px] uppercase tracking-[0.04em]">
                          {item.platform}
                        </span>
                        {item.metricHighlight && (
                          <span className="font-mono text-[11px] text-[#17171c] bg-[#eeece7] px-2.5 py-0.5 rounded-full">
                            {item.metricHighlight}
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-lg sm:text-xl text-[#17171c] mb-1.5 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#616161] font-sans leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>

          {activeService.sampleWorkNote && (
            <div className="mt-6 rounded-[12px] bg-white border border-[#d9d9dd] px-5 py-3.5 text-xs sm:text-[13px] text-[#616161] font-sans leading-relaxed text-center max-w-4xl mx-auto">
              {activeService.sampleWorkNote}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <ImageLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}
