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
  className,
}: RegionalPriceProps) {
  const { formatPriceKey } = useCurrency();
  return (
    <span className={className}>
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
  className,
}: LocalizedPriceTextProps) {
  const { localizeCopy } = useCurrency();
  return <span className={className}>{localizeCopy(text)}</span>;
}
