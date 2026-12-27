"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { LightboxItem } from "@/components/ImageLightbox";
import {
  EASE_OUT_QUINT,
  SPRING_APPLE,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import type { GrowthSampleItem, GrowthServiceConfig } from "@/lib/growth-services";
import { playFilterSwitch } from "@/lib/book-sounds";
import { FOCUS_RING, VideoFacade, parseMetrics, toLightboxItem } from "./shared";

interface VisualProps {
  items: GrowthSampleItem[];
  onOpen: (item: LightboxItem) => void;
}

/** One real account: the dashboard, with its three headline numbers set large. */
function AdsVisual({ items, onOpen }: VisualProps) {
  const account = items[0];
  const metrics = parseMetrics(account.metricHighlight).slice(1, 4);

  return (
    <figure className="rounded-[22px] bg-[#003c33] p-4 sm:p-6 text-white">
      <button
        type="button"
        onClick={() => onOpen(toLightboxItem(account))}
        aria-label={`Open ${account.title} dashboard full size`}
        className={`block w-full cursor-zoom-in overflow-hidden rounded-[12px] bg-white transition-transform duration-200 hover:-translate-y-0.5 ${FOCUS_RING}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={account.src}
          alt={account.alt}
          width={account.width}
          height={account.height}
          fetchPriority="high"
          className="block h-auto w-full"
        />
      </button>
      <dl className="mt-5 grid grid-cols-3 gap-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-xs text-[#bdd5ce]">{metric.label}</dt>
            <dd className="font-display text-[1.6rem] leading-none tabular-nums text-white sm:text-[2.5rem]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-5 border-t border-[#195d52] pt-4 text-xs text-[#cde3dc]">
        One Google Ads account from our portfolio, shown without the client name.
      </figcaption>
    </figure>
  );
}

const FAN = [
  { pos: "left-0 top-0 z-0", rotate: -5, x: -8 },
  { pos: "right-0 top-[18%] z-10", rotate: 4, x: 8 },
  { pos: "left-[8%] bottom-0 z-20", rotate: -1.5, x: 0 },
];

/** Three real feed designs, laid out like proofs on a desk. */
function SocialVisual({ items, onOpen }: VisualProps) {
  const reduce = useHydratedReducedMotion();
  const picks = [items[2], items[4], items[1]].filter(Boolean);

  return (
    <motion.div
      initial="rest"
      animate="rest"
      whileHover={reduce ? undefined : "spread"}
      className="relative mx-auto aspect-[10/9] w-full max-w-[600px]"
    >
      {picks.map((item, i) => (
        <motion.button
          key={item.id}
          type="button"
          onClick={() => onOpen(toLightboxItem(item))}
          aria-label={`Open ${item.title} full size`}
          variants={{
            rest: { rotate: FAN[i].rotate, x: 0 },
            spread: { rotate: FAN[i].rotate * 1.5, x: FAN[i].x },
          }}
          transition={SPRING_APPLE}
          className={`absolute w-[78%] cursor-zoom-in overflow-hidden rounded-[14px] border-[6px] border-white bg-white shadow-[0_18px_44px_rgba(23,23,28,0.16)] ${FAN[i].pos} ${FOCUS_RING}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="block h-auto w-full rounded-[8px]"
          />
        </motion.button>
      ))}
    </motion.div>
  );
}

/** A player with a reel strip: pick a clip, press play. */
function MotionVisual({ items }: VisualProps) {
  const [active, setActive] = useState(0);
  const reel = [items[0], items[1], items[2], items[3]].filter(Boolean);
  const current = reel[active];

  return (
    <div className="rounded-[22px] bg-[#17171c] p-3 sm:p-4">
      <VideoFacade key={current.id} item={current} className="aspect-[4/3] rounded-[14px]" />
      <p className="px-1 pt-3 text-sm text-white">{current.title}</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {reel.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Show ${item.title}`}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              playFilterSwitch(i);
            }}
            className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-[8px] ring-2 transition-[opacity,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-white ${
              i === active ? "ring-[#ff7759]" : "opacity-55 ring-transparent hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.poster} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** An identity shown where it lives: guidelines, packaging, print. */
function IdentityVisual({ items, onOpen }: VisualProps) {
  const reduce = useHydratedReducedMotion();
  const pick = (id: string) => items.find((item) => item.id === id);
  const tiles = [
    { item: pick("brand-hotel-persiana-collateral"), span: "col-span-2 aspect-[16/10]" },
    { item: pick("brand-ninth-terrace-packaging"), span: "aspect-[4/3]" },
    { item: pick("brand-weatherhouse-packaging"), span: "aspect-[4/3]" },
  ];

  return (
    <figure>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map(({ item, span }, i) =>
          item ? (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onOpen(toLightboxItem(item))}
              aria-label={`Open ${item.title} full size`}
              initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: EASE_OUT_QUINT }}
              className={`group cursor-zoom-in overflow-hidden rounded-[16px] bg-[#eeece7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ff7759] ${span}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
              />
            </motion.button>
          ) : null
        )}
      </div>
      {tiles.some(({ item }) => item?.studioConcept) && (
        <figcaption className="mt-3 text-xs text-[#616161]">
          Studio concepts, designed by us from scratch.
        </figcaption>
      )}
    </figure>
  );
}

const VISUALS = {
  "paid-ads": AdsVisual,
  "social-media": SocialVisual,
  animation: MotionVisual,
  "brand-identity": IdentityVisual,
} as const;

export default function HeroVisual({
  service,
  onOpen,
}: {
  service: GrowthServiceConfig;
  onOpen: (item: LightboxItem) => void;
}) {
  if (service.sampleWork.length === 0) return null;
  const Visual = VISUALS[service.icon];
  return <Visual items={service.sampleWork} onOpen={onOpen} />;
}
