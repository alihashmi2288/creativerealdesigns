"use client";

import { useCallback, useId, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterCompareProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  altBefore: string;
  altAfter: string;
}

export default function BeforeAfterCompare({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before SEO",
  afterLabel = "After SEO",
  altBefore,
  altAfter,
}: BeforeAfterCompareProps) {
  const [position, setPosition] = useState<number>(62);
  const [mode, setMode] = useState<"compare" | "before" | "after">("compare");
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<boolean>(false);
  const sliderId = useId();

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
    setMode("compare");
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const effectivePos = mode === "before" ? 0 : mode === "after" ? 100 : position;

  return (
    <div className="space-y-3">
      {/* Quick Toggle Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-[#eeece7] border border-[#d9d9dd] p-1">
          {[
            { id: "before" as const, label: beforeLabel },
            { id: "compare" as const, label: "Split View" },
            { id: "after" as const, label: afterLabel },
          ].map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium font-sans transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  active
                    ? "bg-[#17171c] text-white"
                    : "text-[#616161] hover:text-[#17171c]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <label
          htmlFor={sliderId}
          className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161]"
        >
          Drag divider to compare
        </label>
      </div>

      {/* Interactive Split Stage */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full overflow-hidden rounded-[12px] border border-[#d9d9dd] bg-white select-none touch-pan-y cursor-ew-resize"
      >
        {/* Base Layer: Before */}
        <div className="relative w-full bg-[#f8f7f5] p-3 sm:p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={altBefore}
            draggable={false}
            className="w-full h-auto max-h-[280px] object-contain mx-auto block"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#d9d9dd] font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161]">
            {beforeLabel}
          </span>
        </div>

        {/* Clipped Overlay: After */}
        <div
          style={{
            clipPath: `inset(0 ${100 - effectivePos}% 0 0)`,
          }}
          className="absolute inset-0 bg-white p-3 sm:p-4 flex items-center justify-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={afterSrc}
            alt={altAfter}
            draggable={false}
            className="w-full h-auto max-h-[280px] object-contain mx-auto block"
          />
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#003c33] text-white font-mono text-[11px] uppercase tracking-[0.03em]">
            {afterLabel}
          </span>
        </div>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${effectivePos}%` }}
          className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#17171c] pointer-events-none"
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-9 rounded-full bg-[#17171c] text-white border-2 border-white shadow-[0_6px_16px_rgba(23,23,28,0.28)] flex items-center justify-center">
            <MoveHorizontal size={15} />
          </span>
        </div>

        {/* Invisible Keyboard-Accessible Range Input */}
        <input
          id={sliderId}
          type="range"
          min={4}
          max={96}
          value={Math.round(effectivePos)}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          onChange={(e) => {
            setPosition(Number(e.target.value));
            setMode("compare");
          }}
          className="sr-only"
        />
      </div>
    </div>
  );
}
