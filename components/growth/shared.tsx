"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { LightboxItem } from "@/components/ImageLightbox";
import type { GrowthSampleItem } from "@/lib/growth-services";
import { playSoftDetent } from "@/lib/book-sounds";

export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-2";

export function toLightboxItem(item: GrowthSampleItem): LightboxItem {
  return {
    src: item.src,
    title: item.title,
    caption: item.caption,
    category: item.studioConcept ? `Studio concept, ${item.platform.toLowerCase()}` : item.platform,
  };
}

/** Splits "944K Clicks · $541K Spend" into value/label pairs for large readouts. */
export function parseMetrics(highlight = "") {
  return highlight.split(" · ").flatMap((part) => {
    const match = part.match(/^((?:AED\s|\$)?[\d.,]+[KM]?)\s+(.+)$/);
    return match
      ? [{ value: match[1], label: match[2].replace("Cost/Conv", "Cost per conversion") }]
      : [];
  });
}

/**
 * Click-to-play video: only the WebP poster loads until the visitor presses play.
 * Give it `key={item.id}` when the item can change, so playback resets.
 */
export function VideoFacade({
  item,
  className = "",
}: {
  item: GrowthSampleItem;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#17171c] ${className}`}>
      {playing ? (
        <video
          src={item.src}
          poster={item.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            playSoftDetent(1.08);
            setPlaying(true);
          }}
          aria-label={`Play ${item.title}`}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ff7759]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.poster}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-white text-[#17171c] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <Play size={22} fill="currentColor" aria-hidden="true" className="ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
