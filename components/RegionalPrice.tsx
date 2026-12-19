"use client";

import { useCurrency } from "@/src/context/CurrencyContext";
import type { RegionalPriceKey } from "@/src/config/regionalPricing";

interface RegionalPriceProps {
  priceKey: RegionalPriceKey;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function RegionalPrice({
  priceKey,
  prefix,
  suffix,
  className = "",
}: RegionalPriceProps) {
  const { formatPriceKey, isDetecting } = useCurrency();
  return (
    <span
      className={`transition-opacity duration-200 motion-reduce:transition-none ${
        isDetecting ? "opacity-70" : "opacity-100"
      } ${className}`.trim()}
    >
      {formatPriceKey(priceKey, { prefix, suffix })}
    </span>
  );
}

interface LocalizedPriceTextProps {
  text: string;
  className?: string;
}

export function LocalizedPriceText({
  text,
  className = "",
}: LocalizedPriceTextProps) {
  const { localizeCopy, isDetecting } = useCurrency();
  return (
    <span
      className={`transition-opacity duration-200 motion-reduce:transition-none ${
        isDetecting ? "opacity-70" : "opacity-100"
      } ${className}`.trim()}
    >
      {localizeCopy(text)}
    </span>
  );
}
