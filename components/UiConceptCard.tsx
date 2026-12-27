"use client";

import { ArrowRight } from "lucide-react";
import SoundNavLink from "@/components/SoundNavLink";
import UiConceptWindow, { useMouseHover } from "@/components/UiConceptWindow";
import { uiConceptHref, type UiConcept } from "@/lib/ui-concepts";

/** One home page design, shown whole on its own color. */
export default function UiConceptCard({
  concept,
  featured = false,
}: {
  concept: UiConcept;
  featured?: boolean;
}) {
  const [hovering, hoverProps] = useMouseHover();

  return (
    <SoundNavLink
      href={uiConceptHref(concept)}
      {...hoverProps}
      style={{ backgroundColor: concept.stage, color: concept.ink }}
      className={`group flex flex-col rounded-[18px] p-4 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-4 ${
        featured ? "sm:col-span-2 lg:flex-row lg:items-center lg:gap-10 lg:p-10" : ""
      }`}
    >
      <UiConceptWindow
        concept={concept}
        hovering={hovering}
        sizes={featured ? "(min-width: 1024px) 800px, 92vw" : "(min-width: 640px) 46vw, 92vw"}
        className={`rounded-[8px] sm:rounded-[10px] shadow-[0_18px_40px_rgba(23,23,28,0.2)] ${
          featured ? "lg:w-[66%] lg:shrink-0" : ""
        }`}
      />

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
