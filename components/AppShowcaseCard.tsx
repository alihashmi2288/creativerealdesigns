"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Smartphone } from "lucide-react";
import type { AppShowcaseItem } from "@/lib/portfolio";
import type { LightboxItem } from "@/components/ImageLightbox";

export default function AppShowcaseCard({
  app,
  onOpen,
}: {
  app: AppShowcaseItem;
  onOpen: (item: LightboxItem) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const atStart = rail.scrollLeft < 8;
    const atEnd = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
    setEdges((prev) =>
      prev.atStart === atStart && prev.atEnd === atEnd ? prev : { atStart, atEnd }
    );
  }, []);

  useEffect(() => {
    updateEdges();
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateEdges]);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.75,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const gallery: LightboxItem[] = app.screens.map((screen) => ({
    src: screen.src,
    title: `${app.title}: ${screen.name}`,
    category: app.category,
    portrait: true,
  }));

  const arrowClass =
    "size-11 rounded-full bg-white border border-[#d9d9dd] text-[#17171c] flex items-center justify-center transition-[transform,border-color,opacity] duration-150 ease-out enabled:cursor-pointer enabled:hover:border-[#17171c] enabled:active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]";

  return (
    <article className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-8 lg:p-10 space-y-6 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#616161] mb-2">
            <Smartphone size={14} aria-hidden="true" className="text-[#ff7759]" />
            {app.category}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#17171c] mb-2">
            {app.title}
          </h3>
          <p className="font-sans text-sm sm:text-[15px] text-[#212121] leading-relaxed max-w-[52ch]">
            {app.summary}
          </p>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {app.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex sm:block items-start gap-2.5 rounded-[10px] bg-white border border-[#d9d9dd] p-3 sm:p-4 font-sans text-[13px] sm:text-sm text-[#212121] leading-snug"
            >
              <span
                className="size-4 mt-px sm:mt-0 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center shrink-0 sm:mb-2"
                aria-hidden="true"
              >
                <Check size={10} strokeWidth={3} />
              </span>
              <span className="block">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center justify-between gap-4 mb-3 min-h-11">
          <p className="font-sans text-[13px] text-[#616161]">
            {app.screens.length} screens. Tap one to view it full size.
          </p>
          <div className="hidden sm:flex gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={edges.atStart}
              aria-label={`Show previous ${app.title} screens`}
              className={arrowClass}
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={edges.atEnd}
              aria-label={`Show more ${app.title} screens`}
              className={arrowClass}
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Phones run off the card edge so it is clear there is more to see */}
        <div
          ref={railRef}
          onScroll={updateEdges}
          className="no-scrollbar relative overflow-x-auto overscroll-x-contain snap-x snap-proximity pt-2 pb-1 -mx-6 px-6 scroll-px-6 sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:-mx-10 lg:px-10 lg:scroll-px-10"
        >
          <ul className="flex gap-4 w-max">
            {app.screens.map((screen, idx) => (
              <li key={screen.src} className="w-[180px] sm:w-[200px] lg:w-[224px] shrink-0 snap-start">
                <button
                  type="button"
                  onClick={() => onOpen({ ...gallery[idx], gallery })}
                  aria-label={`View ${app.title}: ${screen.name}`}
                  className="block w-full rounded-[24px] bg-[#17171c] p-2 border border-[#2d2d36] shadow-[0_10px_22px_rgba(23,23,28,0.16)] hover:-translate-y-1 active:scale-[0.985] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                >
                  <span className="block rounded-[17px] overflow-hidden bg-[#f4f3ef] aspect-[1206/2622]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={screen.src}
                      alt={`${app.title} app, ${screen.name.toLowerCase()} screen`}
                      width={720}
                      height={1565}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top block"
                    />
                  </span>
                </button>
                <p className="mt-3 text-center font-sans text-[13px] text-[#212121]">
                  {screen.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
