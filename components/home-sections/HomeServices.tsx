"use client";

import WhatWeBuild from "./WhatWeBuild";
import { useCurrency } from "@/src/context/CurrencyContext";
import type { RegionalPriceKey } from "@/src/config/regionalPricing";

/** "What we build" with starting prices in the visitor's currency. */
export default function HomeServices() {
  const { formatPriceKey } = useCurrency();
  const price = (key: RegionalPriceKey) => formatPriceKey(key, { prefix: "" });
  return (
    <WhatWeBuild
      prices={{
        websites: price("service-web-development"),
        cms: price("service-cms-website-design"),
        apps: price("service-mobile-app-design"),
        seo: price("service-seo-services"),
      }}
    />
  );
}
