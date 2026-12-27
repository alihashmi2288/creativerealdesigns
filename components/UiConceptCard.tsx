"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SoundNavLink from "@/components/SoundNavLink";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";
import { uiConceptHref, uiConceptScreenImage, type UiConcept } from "@/lib/ui-concepts";

/**
 * One home page design, shown whole on its own color. With a mouse, the page
 * scrolls inside its window; the long image is only fetched on first hover.
 */
export default function UiConceptCard({
  concept,
  featured = false,
}: {
  concept: UiConcept;
  featured?: boolean;
}) {
  const reduceMotion = useHydratedReducedMotion();
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const hero = uiConceptScreenImage(concept, 0);
  const scrolled = hovering && ready && !reduceMotion;
  const lastScreen = ((concept.screens.length - 1) / concept.screens.length) * 100;

  return (
    <SoundNavLink
      href={uiConceptHref(concept)}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        setWanted(true);
        setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
      style={{ backgroundColor: concept.stage, color: concept.ink }}
      className={`group flex flex-col rounded-[18px] p-4 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-4 ${
        featured ? "sm:col-span-2 lg:flex-row lg:items-center lg:gap-10 lg:p-10" : ""
      }`}
    >
      <span
        className={`relative block aspect-[16/10] w-full overflow-hidden rounded-[8px] sm:rounded-[10px] shadow-[0_18px_40px_rgba(23,23,28,0.2)] ${
          featured ? "lg:w-[66%] lg:shrink-0" : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes={featured ? "(min-width: 1024px) 800px, 92vw" : "(min-width: 640px) 46vw, 92vw"}
          alt={`${concept.title} home page design, first screen`}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="block h-full w-full"
        />
        {wanted && !reduceMotion && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/portfolio/ui-ux/${concept.slug}/full.webp`}
            alt=""
            onLoad={() => setReady(true)}
            style={{
              transform: `translateY(${scrolled ? -lastScreen : 0}%)`,
              transition: scrolled
                ? "transform 9s cubic-bezier(0.45, 0, 0.55, 1) 120ms"
                : "transform 600ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
            className={`absolute inset-x-0 top-0 block w-full ${ready ? "" : "invisible"}`}
          />
        )}
      </span>

      <span className={`mt-5 flex flex-1 flex-col ${featured ? "lg:mt-0" : ""}`}>
        <span
          className={`font-display font-normal leading-tight ${
            featured ? "text-3xl lg:text-[2.75rem]" : "text-2xl sm:text-[1.75rem]"
          }`}
        >
          {concept.title}
        </span>
        <span className="mt-1 font-sans text-sm font-medium">{concept.business}</span>
        <span className="mt-3 max-w-[46ch] font-sans text-[15px] leading-relaxed">
          {concept.summary}
        </span>
        <span
          className={`flex items-center gap-2 pt-5 font-sans text-sm font-medium ${
            featured ? "" : "mt-auto"
          }`}
        >
          <span className="underline decoration-1 underline-offset-4">
            See all {concept.screens.length} screens
          </span>
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </span>
    </SoundNavLink>
  );
}
