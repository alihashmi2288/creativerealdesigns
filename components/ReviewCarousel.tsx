"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ReviewCarouselProps {
  label: string;
  children: React.ReactNode;
}

/**
 * Swipeable row that always rests on whole cards. Card widths are set by
 * `.cr-snap-row` in theme.css: three on desktop, two on tablet, one on phones.
 */
export default function ReviewCarousel({ label, children }: ReviewCarouselProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const readEdges = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const start = row.scrollLeft <= 4;
    const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    setEdges((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end }
    );
  }, []);

  useEffect(() => {
    readEdges();
    window.addEventListener("resize", readEdges);
    return () => window.removeEventListener("resize", readEdges);
  }, [readEdges]);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    row.scrollBy({
      left: direction * (row.clientWidth + gap),
      behavior: calm ? "auto" : "smooth",
    });
  };

  const arrow =
    "flex size-11 items-center justify-center rounded-full border border-[#d9d9dd] bg-white text-[#17171c] cursor-pointer transition-colors duration-150 hover:border-[#17171c] disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#d9d9dd]";

  return (
    <div role="region" aria-label={label}>
      <div
        ref={rowRef}
        onScroll={readEdges}
        tabIndex={0}
        className="cr-snap-row no-scrollbar rounded-[12px]"
      >
        {children}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          aria-label="Previous reviews"
          disabled={edges.start}
          onClick={() => move(-1)}
          className={arrow}
        >
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next reviews"
          disabled={edges.end}
          onClick={() => move(1)}
          className={arrow}
        >
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
