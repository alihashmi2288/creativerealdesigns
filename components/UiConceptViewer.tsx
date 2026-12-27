"use client";

import { useEffect, useRef, useState } from "react";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import { uiConceptScreenImage, type UiConcept } from "@/lib/ui-concepts";

/**
 * The full design as one continuous page, on the concept's own color. The
 * screen list follows the scroll and jumps to any part of the page.
 */
export default function UiConceptViewer({ concept }: { concept: UiConcept }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<LightboxItem | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLOListElement>(null);

  // The screen crossing the upper third of the window is the one being read.
  useEffect(() => {
    const screens = [...(pageRef.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(screens.indexOf(entry.target));
        }
      },
      { rootMargin: "-30% 0px -70% 0px" }
    );
    screens.forEach((screen) => observer.observe(screen));
    return () => observer.disconnect();
  }, []);

  // Keep the current name in view on the phone bar without moving the page.
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.children[active] as HTMLElement | undefined;
    if (!bar || !chip) return;
    bar.scrollTo({ left: chip.offsetLeft - (bar.clientWidth - chip.clientWidth) / 2 });
  }, [active]);

  const gallery: LightboxItem[] = concept.screens.map((screen, i) => ({
    src: uiConceptScreenImage(concept, i).zoom,
    title: `${concept.title}: ${screen.name}`,
    caption: screen.note,
    landscape: true,
  }));

  return (
    <section
      aria-label={`${concept.title} home page design`}
      style={{ backgroundColor: concept.stage, color: concept.ink }}
      className="px-4 pb-10 sm:px-10 sm:pb-16 md:px-20 lg:py-20"
    >
      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-12">
        {/* Phones and tablets: a bar that stays under the site header */}
        <nav
          aria-label="Screens in this design"
          style={{ backgroundColor: concept.stage }}
          className="sticky top-[84px] z-20 -mx-4 mb-1 sm:-mx-10 md:-mx-20 lg:hidden"
        >
          <ol
            ref={barRef}
            className="no-scrollbar relative flex gap-1 overflow-x-auto px-4 py-3 sm:px-10 md:px-20"
          >
            {concept.screens.map((screen, i) => (
              <li key={screen.id} className="shrink-0">
                <a
                  href={`#${screen.id}`}
                  aria-current={active === i ? "true" : undefined}
                  style={
                    active === i
                      ? { backgroundColor: concept.ink, color: concept.stage }
                      : undefined
                  }
                  className="flex min-h-11 items-center rounded-full px-4 font-sans text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  {screen.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Desktop: the list stands beside the page and explains the current screen */}
        <nav aria-label="Screens in this design" className="hidden lg:block">
          <div className="sticky top-32">
            <ol className="space-y-1">
              {concept.screens.map((screen, i) => (
                <li key={screen.id}>
                  <a
                    href={`#${screen.id}`}
                    aria-current={active === i ? "true" : undefined}
                    className={`block rounded-[4px] py-1.5 font-display leading-snug underline-offset-4 transition-[font-size] duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${
                      active === i ? "text-2xl" : "text-base"
                    }`}
                  >
                    {screen.name}
                  </a>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      active === i ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden font-sans text-sm leading-relaxed">
                      <span className="block pb-4">{screen.note}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-current pt-4 font-sans text-sm">
              Select a screen to see it larger.
            </p>
          </div>
        </nav>

        <p className="mb-3 font-sans text-sm lg:hidden">Tap a screen to see it larger.</p>

        <div
          ref={pageRef}
          className="overflow-hidden rounded-[8px] shadow-[0_24px_60px_rgba(23,23,28,0.24)] sm:rounded-[14px]"
        >
          {concept.screens.map((screen, i) => {
            const image = uiConceptScreenImage(concept, i);
            return (
              <button
                key={screen.id}
                id={screen.id}
                type="button"
                onClick={() => setZoomed({ ...gallery[i], gallery })}
                aria-label={`Zoom in on ${screen.name}`}
                className="block aspect-[16/10] w-full cursor-zoom-in scroll-mt-[160px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ff7759] lg:scroll-mt-28"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 1440px) 1020px, (min-width: 1024px) 72vw, 92vw"
                  alt={`${concept.title}, ${screen.name} screen. ${screen.note}`}
                  width={1200}
                  height={750}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="pointer-events-none block h-full w-full"
                />
              </button>
            );
          })}
        </div>
      </div>

      <ImageLightbox item={zoomed} onClose={() => setZoomed(null)} onChange={setZoomed} />
    </section>
  );
}
