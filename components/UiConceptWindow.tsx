"use client";

import { useState, type PointerEvent } from "react";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";
import { uiConceptScreenImage, type UiConcept } from "@/lib/ui-concepts";

/** Hover for mice only, so a tap on a phone never starts the preview. */
export function useMouseHover() {
  const [hovering, setHovering] = useState(false);
  const props = {
    onPointerEnter: (e: PointerEvent) => setHovering(e.pointerType === "mouse"),
    onPointerLeave: () => setHovering(false),
  };
  return [hovering, props] as const;
}

/**
 * A design's first screen, never cropped. While hovering, the whole page
 * scrolls inside; that long image is only fetched on the first hover.
 */
export default function UiConceptWindow({
  concept,
  hovering,
  sizes,
  className = "",
  loading = "lazy",
}: {
  concept: UiConcept;
  hovering: boolean;
  sizes: string;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const reduceMotion = useHydratedReducedMotion();
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  if (hovering && !wanted) setWanted(true);

  const first = uiConceptScreenImage(concept, 0);
  const scrolled = hovering && ready;
  const lastScreen = ((concept.screens.length - 1) / concept.screens.length) * 100;

  return (
    <span className={`relative block aspect-[16/10] w-full overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={first.src}
        srcSet={first.srcSet}
        sizes={sizes}
        alt={`${concept.title} home page design, first screen`}
        width={1200}
        height={750}
        loading={loading}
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
  );
}
