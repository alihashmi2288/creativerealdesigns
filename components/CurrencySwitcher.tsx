"use client";

import { useId } from "react";
import { ChevronDown, Globe } from "lucide-react";
import {
  CURRENCY_OPTIONS,
  isSupportedCurrency,
} from "@/src/config/regionalPricing";
import { useCurrency } from "@/src/context/CurrencyContext";

interface CurrencySwitcherProps {
  className?: string;
  compact?: boolean;
}

export default function CurrencySwitcher({
  className = "",
  compact = false,
}: CurrencySwitcherProps) {
  const selectId = useId();
  const {
    currency,
    setCurrency,
    resetToAuto,
    detectedCountry,
    selectionMode,
    isDetecting,
  } = useCurrency();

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

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {!compact && (
        <label
          htmlFor={selectId}
          className="font-mono text-[11px] uppercase tracking-[0.03em] text-[#616161] whitespace-nowrap inline-flex items-center gap-1.5"
        >
          <Globe size={13} aria-hidden="true" className="text-[#616161]" />
          <span>{statusLabel}</span>
        </label>
      )}
      <div className="relative inline-flex items-center">
        <select
          id={selectId}
          aria-label="Select display currency"
          value={currency}
          onChange={(e) => {
            if (isSupportedCurrency(e.target.value)) {
              setCurrency(e.target.value);
            }
          }}
          className="appearance-none min-h-[42px] pl-3.5 pr-9 py-2 rounded-full bg-white border border-[#d9d9dd] hover:border-[#17171c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] text-xs font-mono font-normal text-[#212121] cursor-pointer transition-colors"
        >
          {CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 text-[#616161]"
        />
      </div>
      {!compact && selectionMode === "manual" && (
        <button
          type="button"
          onClick={resetToAuto}
          className="font-mono text-[11px] uppercase tracking-[0.02em] text-[#616161] hover:text-[#17171c] underline underline-offset-2 cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded px-1 py-1"
          title="Return to automatic location-based currency"
        >
          Auto
        </button>
      )}
    </div>
  );
}
