"use client";

import SoundNavLink from "@/components/SoundNavLink";
import UiConceptWindow, { useMouseHover } from "@/components/UiConceptWindow";
import { heroConcepts, uiConceptHref, type UiConcept } from "@/lib/ui-concepts";

function HeroDesign({ concept }: { concept: UiConcept }) {
  const [hovering, hoverProps] = useMouseHover();
  return (
    <SoundNavLink
      href={uiConceptHref(concept)}
      {...hoverProps}
      className="group block rounded-[10px] text-left font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] focus-visible:ring-offset-4 sm:rounded-[14px]"
    >
      <UiConceptWindow
        concept={concept}
        hovering={hovering}
        loading="eager"
        sizes="(min-width: 1360px) 305px, (min-width: 1024px) 22vw, 46vw"
        className="rounded-[10px] shadow-[0_10px_28px_rgba(23,23,28,0.14)] transition-[box-shadow,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:shadow-[0_20px_44px_rgba(23,23,28,0.22)] motion-reduce:group-hover:translate-y-0 sm:rounded-[14px]"
      />
      <span className="mt-3 block text-sm font-medium text-[#17171c]">{concept.title}</span>
      <span className="mt-0.5 block text-[13px] leading-snug text-[#616161]">
        {concept.business}
      </span>
    </SoundNavLink>
  );
}

/** Our strongest home page designs, inside the opening screen of the homepage. */
export default function HeroWork() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-6 lg:grid-cols-4 lg:gap-5">
        {heroConcepts.map((concept) => (
          <li key={concept.slug}>
            <HeroDesign concept={concept} />
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center font-sans text-[13px] text-[#616161]">
        Design concepts from our studio.{" "}
        <SoundNavLink
          href="/portfolio#websites"
          className="text-[#17171c] underline underline-offset-4 hover:decoration-[#ff7759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
        >
          See live client websites
        </SoundNavLink>
      </p>
    </div>
  );
}
