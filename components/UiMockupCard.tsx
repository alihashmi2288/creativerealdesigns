"use client";

import { Maximize2 } from "lucide-react";
import type { LightboxItem } from "@/components/ImageLightbox";
import type { UiMockupItem } from "@/lib/portfolio";

/** One interface design in the portfolio. Studio concepts always carry their label. */
export default function UiMockupCard({
  mockup,
  onOpen,
  className = "",
}: {
  mockup: UiMockupItem;
  onOpen: (item: LightboxItem) => void;
  className?: string;
}) {
  const category = mockup.studioConcept
    ? `Studio concept, ${mockup.category.toLowerCase()}`
    : mockup.category;

  return (
    <article
      className={`group rounded-[14px] bg-white border border-[#d9d9dd] hover:border-[#17171c] transition-colors overflow-hidden flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() =>
          onOpen({
            src: mockup.image,
            title: mockup.title,
            caption: mockup.summary,
            category,
          })
        }
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#eeece7] border-b border-[#d9d9dd] cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff7759]"
        aria-label={`Open ${mockup.title} full size`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mockup.image}
          alt={`${mockup.title}. ${mockup.summary}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 size-8 rounded-full bg-white/95 border border-[#d9d9dd] text-[#17171c] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 size={14} aria-hidden="true" />
        </span>
      </button>
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#ff7759] block mb-1.5">
            {category}
          </span>
          <h3 className="font-display text-xl font-normal text-[#17171c] mb-2">
            {mockup.title}
          </h3>
          <p className="font-sans text-sm text-[#616161] leading-relaxed">
            {mockup.summary}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {mockup.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#eeece7] border border-[#d9d9dd] text-[#212121]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
