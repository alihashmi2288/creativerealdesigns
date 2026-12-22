"use client";

import { useCallback, useId, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { playFilterSwitch, playSliderTick } from "@/lib/book-sounds";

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
  // Start at 0% (left) so client sees 100% Before SEO first, then slides left -> right to reveal After SEO
  const [position, setPosition] = useState<number>(0);
  const [mode, setMode] = useState<"compare" | "before" | "after">("compare");
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<boolean>(false);
  const lastNotchRef = useRef<number>(0);
  const sliderId = useId();

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, pct));
    const notch = Math.floor(clamped / 10);
    if (notch !== lastNotchRef.current) {
      lastNotchRef.current = notch;
      playSliderTick(clamped / 100);
    }
    setPosition(clamped);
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

  // 0% (left) = 100% Before SEO; 100% (right) = 100% After SEO
  const effectivePos = mode === "before" ? 0 : mode === "after" ? 100 : position;
  const handleLeft = Math.max(4, Math.min(96, effectivePos));

  return (
    <div className="h-full flex flex-col gap-3">
      {/* Clean Minimal Controls + Single Clear Instruction */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex rounded-full bg-[#eeece7] border border-[#17171c]/15 p-1">
          {[
            { id: "before" as const, label: beforeLabel },
            { id: "compare" as const, label: "Split View" },
            { id: "after" as const, label: afterLabel },
          ].map((tab, idx) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  playFilterSwitch(idx);
                  if (tab.id === "compare" && mode !== "compare") {
                    setPosition(50);
                  }
                  setMode(tab.id);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium font-sans transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  active
                    ? tab.id === "after"
                      ? "bg-[#003c33] text-white"
                      : "bg-[#17171c] text-white"
                    : "text-[#212121] hover:bg-white/75"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <label
          htmlFor={sliderId}
          className="font-sans text-xs text-[#616161]"
        >
          Slide left to right to reveal After SEO
        </label>
      </div>

      {/* Framed Full-Height Split Stage */}
      <div className="flex-1 rounded-[12px] border border-[#d9d9dd] bg-white overflow-hidden flex flex-col">
        {/* Timeline Header: Before SEO (Left) -> After SEO (Right) */}
        <div className="relative px-3.5 py-2 bg-[#f8f7f5] border-b border-[#d9d9dd] flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.03em] shrink-0">
          <span
            className={`inline-flex items-center gap-1.5 transition-opacity ${
              effectivePos <= 50 ? "text-[#17171c] font-semibold opacity-100" : "text-[#616161] opacity-65"
            }`}
          >
            <span className="size-2 rounded-full bg-[#17171c]" aria-hidden="true" />
            {beforeLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 transition-opacity ${
              effectivePos > 50 ? "text-[#003c33] font-semibold opacity-100" : "text-[#003c33] opacity-75"
            }`}
          >
            <span className="size-2 rounded-full bg-[#003c33]" aria-hidden="true" />
            {afterLabel}
          </span>
          {/* Subtle progress track from Before (left) to After (right) */}
          <span
            aria-hidden="true"
            style={{ width: `${effectivePos}%` }}
            className="absolute bottom-0 left-0 h-[2px] bg-[#003c33] transition-[width] duration-75"
          />
        </div>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex-1 w-full min-h-[210px] overflow-hidden bg-white select-none touch-pan-y cursor-ew-resize flex items-center justify-center"
        >
          {/* Base Layer: Before SEO (100% visible initially on load) */}
          <div className="relative w-full h-full bg-[#f8f7f5] p-3 sm:p-4 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={beforeSrc}
              alt={altBefore}
              draggable={false}
              className="w-full h-auto max-h-[280px] object-contain mx-auto block"
            />
          </div>

          {/* Clipped Overlay: After SEO (wipes in from left to right as user drags right) */}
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
          </div>

          {/* Tactile Draggable Divider Handle */}
          {mode === "compare" && (
            <div
              aria-hidden="true"
              style={{ left: `${handleLeft}%` }}
              className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#17171c] pointer-events-none"
            >
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full bg-[#17171c] text-white border-2 border-white shadow-[0_6px_16px_rgba(23,23,28,0.28)] flex items-center justify-center">
                <MoveHorizontal size={16} />
              </span>
            </div>
          )}

          {/* Keyboard-Accessible Range Input */}
          <input
            id={sliderId}
            type="range"
            min={0}
            max={100}
            value={Math.round(effectivePos)}
            aria-label={`Slide left to right to reveal ${afterLabel} over ${beforeLabel}`}
            onChange={(e) => {
              setPosition(Number(e.target.value));
              setMode("compare");
            }}
            className="sr-only"
          />
        </div>
      </div>
    </div>
  );
}
