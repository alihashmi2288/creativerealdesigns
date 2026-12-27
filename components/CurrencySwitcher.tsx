"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CURRENCY_OPTIONS,
  type CurrencyCode,
} from "@/src/config/regionalPricing";
import { useCurrency } from "@/src/context/CurrencyContext";
import { EASE_OUT_QUINT, SPRING_SNAPPY } from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

interface CurrencySwitcherProps {
  className?: string;
  compact?: boolean;
  align?: "left" | "right";
}

export default function CurrencySwitcher({
  className = "",
  compact = false,
  align = "right",
}: CurrencySwitcherProps) {
  const triggerId = useId();
  const listboxId = useId();
  const hoverPillId = useId();
  const shouldReduceMotion = useReducedMotion();

  const {
    currency,
    setCurrency,
    resetToAuto,
    detectedCountry,
    selectionMode,
    isDetecting,
  } = useCurrency();

  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(() =>
    Math.max(
      0,
      CURRENCY_OPTIONS.findIndex((o) => o.code === currency)
    )
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeOption =
    CURRENCY_OPTIONS.find((o) => o.code === currency) ?? CURRENCY_OPTIONS[0];

  const statusLabel =
    selectionMode === "manual"
      ? "Manual"
      : selectionMode === "url"
        ? "Link"
        : isDetecting
          ? "Detecting"
          : detectedCountry
            ? `Auto · ${detectedCountry}`
            : "Auto";

  const selectOption = useCallback(
    (code: CurrencyCode) => {
      if (code !== currency) {
        setCurrency(code);
      }
      playSoftDetent(1.12);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [currency, setCurrency]
  );

  // Sync highlighted row when opening
  useEffect(() => {
    if (!open) return;
    const idx = CURRENCY_OPTIONS.findIndex((o) => o.code === currency);
    setHighlightedIdx(idx >= 0 ? idx : 0);
  }, [open, currency]);

  // Outside click & Escape dismissal
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIdx((prev) => (prev + 1) % CURRENCY_OPTIONS.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIdx(
          (prev) =>
            (prev - 1 + CURRENCY_OPTIONS.length) % CURRENCY_OPTIONS.length
        );
      } else if (e.key === "Home") {
        e.preventDefault();
        setHighlightedIdx(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setHighlightedIdx(CURRENCY_OPTIONS.length - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        if (
          document.activeElement &&
          containerRef.current?.contains(document.activeElement)
        ) {
          e.preventDefault();
          const chosen = CURRENCY_OPTIONS[highlightedIdx];
          if (chosen) selectOption(chosen.code);
        }
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, highlightedIdx, selectOption]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      playSoftDetent(0.96);
      setOpen(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center gap-2 ${className}`}
    >
      {!compact && (
        <span className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161] whitespace-nowrap inline-flex items-center gap-1.5">
          <Globe size={13} aria-hidden="true" className="text-[#003c33]" />
          <span>{statusLabel}</span>
        </span>
      )}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`Display currency: ${activeOption.label}. Activate to switch currency.`}
        onClick={() => {
          playSoftDetent(open ? 0.92 : 1.04);
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`group inline-flex items-center gap-2 min-h-[40px] pl-3 pr-3 py-1.5 rounded-full bg-white border transition-[border-color,box-shadow,transform] duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
          open
            ? "border-[#17171c] shadow-[0_6px_18px_rgba(23,23,28,0.1)]"
            : "border-[#d9d9dd] hover:border-[#17171c]"
        }`}
      >
        <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[11px] font-medium tabular-nums tracking-[0.02em]">
          {activeOption.code}
        </span>
        <span className="font-sans text-xs font-medium text-[#212121] whitespace-nowrap">
          {compact ? activeOption.flag : activeOption.regionName}
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`text-[#616161] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            open ? "rotate-180 text-[#17171c]" : ""
          }`}
        />
      </button>

      {/* React Bits–inspired Animated Currency List Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: -6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: -4 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.08 : 0.18,
              ease: EASE_OUT_QUINT,
            }}
            style={{
              transformOrigin: align === "right" ? "top right" : "top left",
            }}
            className={`absolute top-full mt-2 z-50 w-[min(264px,calc(100vw-32px))] rounded-[16px] bg-white border border-[#17171c]/15 shadow-[0_18px_42px_rgba(23,23,28,0.14),0_2px_8px_rgba(23,23,28,0.06)] overflow-hidden ${
              align === "right"
                ? "left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0"
                : "left-0"
            }`}
          >
            {/* Header */}
            <div className="px-3.5 py-2.5 bg-[#f8f7f5] border-b border-[#eeece7] flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#616161]">
                Display Currency
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#003c33] font-medium">
                {statusLabel}
              </span>
            </div>

            {/* Animated List with Gliding Shared-Layout Highlight */}
            <ul
              id={listboxId}
              role="listbox"
              aria-labelledby={triggerId}
              className="p-1.5 max-h-[300px] overflow-y-auto"
            >
              {CURRENCY_OPTIONS.map((opt, idx) => {
                const isSelected = opt.code === currency;
                const isHighlighted = idx === highlightedIdx;
                return (
                  <motion.li
                    key={opt.code}
                    role="option"
                    aria-selected={isSelected}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.16,
                      delay: shouldReduceMotion ? 0 : idx * 0.016,
                      ease: EASE_OUT_QUINT,
                    }}
                    onMouseEnter={() => setHighlightedIdx(idx)}
                    onClick={() => selectOption(opt.code)}
                    className="relative flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[10px] cursor-pointer select-none"
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId={`currency-hover-${hoverPillId}`}
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="absolute inset-0 rounded-[10px] bg-[#eeece7] z-0"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-[42px] py-0.5 rounded-full font-mono text-[11px] font-medium tabular-nums transition-colors ${
                          isSelected
                            ? "bg-[#003c33] text-white"
                            : "bg-white border border-[#d9d9dd] text-[#17171c]"
                        }`}
                      >
                        {opt.code}
                      </span>
                      <span
                        className={`font-sans text-xs truncate ${
                          isSelected
                            ? "font-semibold text-[#17171c]"
                            : "font-medium text-[#212121]"
                        }`}
                      >
                        {opt.regionName}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[11px] text-[#616161]">
                        {opt.flag}
                      </span>
                      {isSelected && (
                        <span
                          className="size-4 rounded-full bg-[#003c33] text-white inline-flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Check size={10} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </ul>

            {/* Footer: Auto Reset (when manually overridden) or Guideline Note */}
            <div className="px-3 py-2 bg-[#f8f7f5] border-t border-[#eeece7] flex items-center justify-between gap-2">
              {selectionMode === "manual" ? (
                <button
                  type="button"
                  onClick={() => {
                    playSoftDetent(0.95);
                    resetToAuto();
                    setOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-1 rounded-[8px] font-mono text-[11px] uppercase tracking-[0.04em] text-[#003c33] hover:bg-[#eeece7] transition-colors cursor-pointer"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  <span>
                    Reset to Auto{detectedCountry ? ` (${detectedCountry})` : ""}
                  </span>
                </button>
              ) : (
                <span className="font-sans text-[11px] text-[#616161]">
                  Guideline ranges adapt to your region
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
