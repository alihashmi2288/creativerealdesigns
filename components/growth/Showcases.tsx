"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { LightboxItem } from "@/components/ImageLightbox";
import {
  EASE_OUT_QUINT,
  ScrollReveal,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import type { GrowthSampleItem, GrowthServiceConfig } from "@/lib/growth-services";
import { playFilterSwitch } from "@/lib/book-sounds";
import { FOCUS_RING, VideoFacade, parseMetrics, toLightboxItem } from "./shared";

interface ShowcaseProps {
  items: GrowthSampleItem[];
  onOpen: (item: LightboxItem) => void;
}

/** Account picker on the left, one dashboard readable at a time on the right. */
function AdsLedger({ items, onOpen }: ShowcaseProps) {
  const [active, setActive] = useState(0);
  const reduce = useHydratedReducedMotion();
  const current = items[active];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8 lg:items-start">
      <div
        role="group"
        aria-label="Choose an ad account"
        className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-[#d9d9dd] lg:px-0 lg:pb-0"
      >
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActive(i);
                playFilterSwitch(i);
              }}
              className={`w-[220px] shrink-0 cursor-pointer snap-start rounded-[12px] border px-4 py-3 text-left transition-colors duration-150 lg:w-auto lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:border-[#d9d9dd] lg:py-4 ${FOCUS_RING} ${
                isActive
                  ? "border-[#003c33] bg-[#003c33] text-white"
                  : "border-[#d9d9dd] bg-white text-[#17171c] hover:bg-white lg:bg-transparent"
              }`}
            >
              <span className="block text-sm font-medium leading-snug">{item.title}</span>
              <span
                className={`mt-1 block text-xs tabular-nums ${
                  isActive ? "text-[#bdd5ce]" : "text-[#616161]"
                }`}
              >
                {parseMetrics(item.metricHighlight)
                  .slice(-2)
                  .map((m) => `${m.value} ${m.label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`)
                  .join(", ")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0 rounded-[22px] border border-[#d9d9dd] bg-white p-4 sm:p-7 lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
          >
            <dl className="mb-6 flex flex-wrap gap-x-10 gap-y-4">
              {parseMetrics(current.metricHighlight).map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-[#616161]">{m.label}</dt>
                  <dd className="font-display text-2xl leading-none tabular-nums text-[#17171c] sm:text-3xl">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onOpen(toLightboxItem(current))}
              aria-label={`Open ${current.title} dashboard full size`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-[#eeece7] ${FOCUS_RING}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[#17171c] px-3 py-1.5 text-xs text-white">
                <Maximize2 size={12} aria-hidden="true" />
                Full size
              </span>
            </button>
            <p className="mt-4 text-sm leading-relaxed text-[#616161]">{current.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ImageTile({
  item,
  onOpen,
  frameClass = "",
}: {
  item: GrowthSampleItem;
  onOpen: ShowcaseProps["onOpen"];
  frameClass?: string;
}) {
  return (
    <ScrollReveal>
      <figure>
        <button
          type="button"
          onClick={() => onOpen(toLightboxItem(item))}
          aria-label={`Open ${item.title} full size`}
          className={`group block w-full cursor-zoom-in overflow-hidden rounded-[16px] bg-white ${frameClass} ${FOCUS_RING}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className={`block w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025] ${
              frameClass ? "h-full" : "h-auto"
            }`}
          />
        </button>
        <figcaption className="mt-3 flex flex-col gap-0.5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4">
          <h3 className="font-display text-lg text-[#17171c]">{item.title}</h3>
          <span className="shrink-0 text-xs text-[#616161]">
            {item.studioConcept ? `Studio concept, ${item.platform.toLowerCase()}` : item.platform}
          </span>
        </figcaption>
      </figure>
    </ScrollReveal>
  );
}

/** Two offset columns, so the work reads like a feed wall. */
function SocialWall({ items, onOpen }: ShowcaseProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7">
      {[0, 1].map((column) => (
        <div key={column} className={`flex flex-col gap-8 ${column === 1 ? "md:pt-20" : ""}`}>
          {items
            .filter((_, i) => i % 2 === column)
            .map((item) => (
              <ImageTile key={item.id} item={item} onOpen={onOpen} />
            ))}
        </div>
      ))}
    </div>
  );
}

function VideoGrid({ items }: ShowcaseProps) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <figure key={item.id}>
          <VideoFacade item={item} className="aspect-[4/3] rounded-[16px]" />
          <figcaption className="mt-3">
            <span className="text-xs text-[#616161]">{item.platform}</span>
            <h3 className="mt-0.5 font-display text-lg text-[#17171c]">{item.title}</h3>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const MOSAIC_SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-6",
  "md:col-span-6",
];

function IdentityMosaic({ items, onOpen }: ShowcaseProps) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-12">
      {items.map((item, i) => (
        <div
          key={item.id}
          className={`min-w-0 ${
            // A piece left alone on the last row takes the full width.
            i === items.length - 1 && i % 2 === 0
              ? "md:col-span-12"
              : MOSAIC_SPANS[i % MOSAIC_SPANS.length]
          }`}
        >
          <ImageTile item={item} onOpen={onOpen} frameClass="aspect-[4/3] md:aspect-auto md:h-[420px]" />
        </div>
      ))}
    </div>
  );
}

const SHOWCASES = {
  "paid-ads": AdsLedger,
  "social-media": SocialWall,
  animation: VideoGrid,
  "brand-identity": IdentityMosaic,
} as const;

export default function Showcase({
  service,
  onOpen,
}: {
  service: GrowthServiceConfig;
  onOpen: (item: LightboxItem) => void;
}) {
  const Body = SHOWCASES[service.icon];
  return <Body items={service.sampleWork} onOpen={onOpen} />;
}
