export type CurrencyCode =
  | "USD"
  | "PKR"
  | "AED"
  | "CAD"
  | "GBP"
  | "EUR"
  | "SAR"
  | "AUD"
  | "INR";

export const DEFAULT_CURRENCY: CurrencyCode = "USD";
export const PREFERRED_CURRENCY_STORAGE_KEY = "preferred_currency";

export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  "USD",
  "PKR",
  "AED",
  "CAD",
  "GBP",
  "EUR",
  "SAR",
  "AUD",
  "INR",
] as const;

export interface CurrencyOption {
  code: CurrencyCode;
  flag: string;
  label: string;
  regionName: string;
}

export const CURRENCY_OPTIONS: readonly CurrencyOption[] = [
  { code: "USD", flag: "🇺🇸", label: "🇺🇸 USD", regionName: "United States" },
  { code: "PKR", flag: "🇵🇰", label: "🇵🇰 PKR", regionName: "Pakistan" },
  { code: "AED", flag: "🇦🇪", label: "🇦🇪 AED", regionName: "United Arab Emirates" },
  { code: "CAD", flag: "🇨🇦", label: "🇨🇦 CAD", regionName: "Canada" },
  { code: "GBP", flag: "🇬🇧", label: "🇬🇧 GBP", regionName: "United Kingdom" },
  { code: "EUR", flag: "🇪🇺", label: "🇪🇺 EUR", regionName: "European Union" },
  { code: "SAR", flag: "🇸🇦", label: "🇸🇦 SAR", regionName: "Saudi Arabia" },
  { code: "AUD", flag: "🇦🇺", label: "🇦🇺 AUD", regionName: "Australia" },
  { code: "INR", flag: "🇮🇳", label: "🇮🇳 INR", regionName: "India" },
] as const;

/**
 * ISO 3166-1 alpha-2 country code -> supported currency code.
 * Used identically by the Edge geo API (/api/geo) and client IP fallbacks.
 */
export const COUNTRY_TO_CURRENCY: Readonly<Record<string, CurrencyCode>> = {
  PK: "PKR",
  US: "USD",
  AE: "AED",
  CA: "CAD",
  GB: "GBP",
  SA: "SAR",
  AU: "AUD",
  IN: "INR",
  // Major European Union countries
  DE: "EUR",
  FR: "EUR",
  ES: "EUR",
  IT: "EUR",
  NL: "EUR",
  BE: "EUR",
  AT: "EUR",
  IE: "EUR",
  PT: "EUR",
  GR: "EUR",
  FI: "EUR",
  SE: "EUR",
  PL: "EUR",
  DK: "EUR",
};

export function isSupportedCurrency(value: unknown): value is CurrencyCode {
  return (
    typeof value === "string" &&
    (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
  );
}

/**
 * Strictly validates an ISO 3166-1 alpha-2 country code and maps it to a supported currency.
 * Returns null if missing, malformed, or outside the 9 supported regions.
 */
export function sanitizeCountryCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const normalized = raw.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized)) return null;
  return normalized;
}

export function mapCountryToCurrency(rawCountry: unknown): CurrencyCode | null {
  const code = sanitizeCountryCode(rawCountry);
  if (!code) return null;
  return Object.prototype.hasOwnProperty.call(COUNTRY_TO_CURRENCY, code)
    ? COUNTRY_TO_CURRENCY[code]
    : null;
}

const US_TIMEZONES = new Set([
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "America/Anchorage",
  "America/Detroit",
  "America/Indianapolis",
  "America/Indiana/Indianapolis",
  "America/Kentucky/Louisville",
  "America/Boise",
  "America/Juneau",
  "America/Sitka",
  "America/Yakutat",
  "America/Nome",
  "America/Adak",
  "Pacific/Honolulu",
  "US/Eastern",
  "US/Central",
  "US/Mountain",
  "US/Pacific",
  "US/Alaska",
  "US/Hawaii",
]);

const CANADA_TIMEZONES = new Set([
  "America/Toronto",
  "America/Vancouver",
  "America/Edmonton",
  "America/Winnipeg",
  "America/Halifax",
  "America/St_Johns",
  "America/Regina",
  "America/Montreal",
  "America/Moncton",
  "America/Whitehorse",
  "America/Yellowknife",
  "America/Iqaluit",
  "Canada/Eastern",
  "Canada/Central",
  "Canada/Mountain",
  "Canada/Pacific",
  "Canada/Atlantic",
  "Canada/Newfoundland",
]);

const AUSTRALIA_TIMEZONES = new Set([
  "Australia/Sydney",
  "Australia/Melbourne",
  "Australia/Brisbane",
  "Australia/Perth",
  "Australia/Adelaide",
  "Australia/Hobart",
  "Australia/Darwin",
  "Australia/Canberra",
  "Australia/Lindeman",
  "Australia/Broken_Hill",
  "Australia/Eucla",
  "Australia/Lord_Howe",
]);

const EU_TIMEZONES = new Set([
  "Europe/Berlin",
  "Europe/Paris",
  "Europe/Madrid",
  "Europe/Rome",
  "Europe/Amsterdam",
  "Europe/Brussels",
  "Europe/Vienna",
  "Europe/Dublin",
  "Europe/Lisbon",
  "Europe/Athens",
  "Europe/Helsinki",
  "Europe/Stockholm",
  "Europe/Warsaw",
  "Europe/Copenhagen",
  "Europe/Luxembourg",
  "Europe/Prague",
  "Europe/Budapest",
  "Europe/Bucharest",
  "Europe/Sofia",
  "Europe/Zagreb",
  "Europe/Bratislava",
  "Europe/Ljubljana",
  "Europe/Tallinn",
  "Europe/Riga",
  "Europe/Vilnius",
  "Europe/Malta",
  "Europe/Nicosia",
  "Atlantic/Canary",
  "Atlantic/Azores",
]);

export function detectCurrencyFromTimezone(
  timeZone: string | undefined | null
): CurrencyCode | null {
  if (!timeZone || typeof timeZone !== "string") return null;
  const tz = timeZone.trim();
  if (!tz) return null;

  if (tz === "Asia/Karachi") return "PKR";
  if (tz === "Asia/Dubai") return "AED";
  if (tz === "Europe/London") return "GBP";
  if (tz === "Asia/Riyadh") return "SAR";
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
  if (US_TIMEZONES.has(tz)) return "USD";
  if (CANADA_TIMEZONES.has(tz)) return "CAD";
  if (AUSTRALIA_TIMEZONES.has(tz) || tz.startsWith("Australia/")) return "AUD";
  if (EU_TIMEZONES.has(tz)) return "EUR";

  return null;
}

export function detectCurrencyFromLocale(
  locale: string | undefined | null
): CurrencyCode | null {
  if (!locale || typeof locale !== "string") return null;
  const parts = locale.trim().replace(/_/g, "-").split("-");
  if (parts.length < 2) return null;
  const region = parts[parts.length - 1];
  return mapCountryToCurrency(region);
}

/**
 * Step 5 browser fallback: checks IANA timezone first, then navigator.language
 * country suffix, and defaults to USD if unmatched.
 */
export function detectCurrencyFromBrowser(
  timeZone?: string | null,
  language?: string | null
): CurrencyCode {
  const fromTz = detectCurrencyFromTimezone(timeZone);
  if (fromTz) return fromTz;

  const fromLocale = detectCurrencyFromLocale(language);
  if (fromLocale) return fromLocale;

  return DEFAULT_CURRENCY;
}

/**
 * Centralized Fixed-Price Configuration for all 9 supported regions.
 * Edit any currency's fixed numbers here in one place; USD values preserve
 * the original baseline catalog prices verbatim.
 */
export interface RegionalPriceEntry {
  amounts: Record<CurrencyCode, number>;
  prefix?: string;
  suffix?: string;
}

export const REGIONAL_PRICES = {
  // --- Custom Coded Website Packages ($500 / $1,500 / $3,000+) ---
  "pkg-starter": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },
  "pkg-growth": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
  },
  "pkg-scale": {
    amounts: {
      USD: 3000,
      PKR: 440000,
      AED: 11000,
      CAD: 4100,
      GBP: 2399,
      EUR: 2750,
      SAR: 11250,
      AUD: 4500,
      INR: 149000,
    },
    suffix: "+",
  },

  // --- CMS Website Packages ($500 / $1,500 / $3,000+) ---
  "pkg-cms-launch": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },
  "pkg-cms-shopify-growth": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
  },
  "pkg-cms-enterprise": {
    amounts: {
      USD: 3000,
      PKR: 440000,
      AED: 11000,
      CAD: 4100,
      GBP: 2399,
      EUR: 2750,
      SAR: 11250,
      AUD: 4500,
      INR: 149000,
    },
    suffix: "+",
  },

  // --- Mobile App Packages ($700 / $2,000 / $4,000+) ---
  "pkg-mobile-ui-ux": {
    amounts: {
      USD: 700,
      PKR: 105000,
      AED: 2550,
      CAD: 950,
      GBP: 550,
      EUR: 650,
      SAR: 2600,
      AUD: 1050,
      INR: 35000,
    },
  },
  "pkg-mobile-mvp-build": {
    amounts: {
      USD: 2000,
      PKR: 295000,
      AED: 7350,
      CAD: 2750,
      GBP: 1599,
      EUR: 1850,
      SAR: 7500,
      AUD: 3000,
      INR: 99000,
    },
  },
  "pkg-mobile-full-scale": {
    amounts: {
      USD: 4000,
      PKR: 585000,
      AED: 14700,
      CAD: 5500,
      GBP: 3199,
      EUR: 3690,
      SAR: 15000,
      AUD: 6000,
      INR: 199000,
    },
    suffix: "+",
  },

  // --- Google SEO & Growth Packages ($350/mo / $750/mo / $1,500+/mo) ---
  "pkg-seo-local": {
    amounts: {
      USD: 350,
      PKR: 52000,
      AED: 1290,
      CAD: 480,
      GBP: 279,
      EUR: 320,
      SAR: 1300,
      AUD: 530,
      INR: 17500,
    },
    suffix: "/mo",
  },
  "pkg-seo-growth": {
    amounts: {
      USD: 750,
      PKR: 110000,
      AED: 2750,
      CAD: 1025,
      GBP: 599,
      EUR: 690,
      SAR: 2800,
      AUD: 1150,
      INR: 37500,
    },
    suffix: "/mo",
  },
  "pkg-seo-authority": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
    suffix: "+/mo",
  },

  // --- Individual CMS Platform Cards ---
  "platform-wordpress": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },
  "platform-shopify": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
  },
  "platform-wix": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },
  "platform-other-cms": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },

  // --- Services Catalog Starting Prices ---
  "service-cms-website-design": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
    prefix: "From ",
  },
  "service-shopify-ecommerce": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
    prefix: "From ",
  },
  "service-mobile-app-design": {
    amounts: {
      USD: 700,
      PKR: 105000,
      AED: 2550,
      CAD: 950,
      GBP: 550,
      EUR: 650,
      SAR: 2600,
      AUD: 1050,
      INR: 35000,
    },
    prefix: "From ",
  },
  "service-mobile-app-development": {
    amounts: {
      USD: 2000,
      PKR: 295000,
      AED: 7350,
      CAD: 2750,
      GBP: 1599,
      EUR: 1850,
      SAR: 7500,
      AUD: 3000,
      INR: 99000,
    },
    prefix: "From ",
  },
  "service-website-design": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
    prefix: "From ",
  },
  "service-web-development": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
    prefix: "From ",
  },
  "service-seo-services": {
    amounts: {
      USD: 350,
      PKR: 52000,
      AED: 1290,
      CAD: 480,
      GBP: 279,
      EUR: 320,
      SAR: 1300,
      AUD: 530,
      INR: 17500,
    },
    prefix: "From ",
  },
  "service-conversion-optimization": {
    amounts: {
      USD: 350,
      PKR: 52000,
      AED: 1290,
      CAD: 480,
      GBP: 279,
      EUR: 320,
      SAR: 1300,
      AUD: 530,
      INR: 17500,
    },
    prefix: "From ",
  },
  "service-speed-maintenance": {
    amounts: {
      USD: 150,
      PKR: 22000,
      AED: 550,
      CAD: 210,
      GBP: 120,
      EUR: 140,
      SAR: 560,
      AUD: 230,
      INR: 7500,
    },
    prefix: "From ",
    suffix: "/mo",
  },

  // --- Add-On Services & Retainers ---
  "addon-care-retainer": {
    amounts: {
      USD: 150,
      PKR: 22000,
      AED: 550,
      CAD: 210,
      GBP: 120,
      EUR: 140,
      SAR: 560,
      AUD: 230,
      INR: 7500,
    },
  },
  "addon-cms-overhaul": {
    amounts: {
      USD: 250,
      PKR: 37500,
      AED: 920,
      CAD: 340,
      GBP: 199,
      EUR: 230,
      SAR: 940,
      AUD: 380,
      INR: 12500,
    },
  },
  "addon-seo-sprint": {
    amounts: {
      USD: 350,
      PKR: 52000,
      AED: 1290,
      CAD: 480,
      GBP: 279,
      EUR: 320,
      SAR: 1300,
      AUD: 530,
      INR: 17500,
    },
  },
  "addon-mobile-care": {
    amounts: {
      USD: 200,
      PKR: 29500,
      AED: 750,
      CAD: 275,
      GBP: 160,
      EUR: 185,
      SAR: 750,
      AUD: 300,
      INR: 9900,
    },
  },

  // --- Contact Form Budget Brackets & Billing Thresholds ---
  "budget-tier-1-min": {
    amounts: {
      USD: 500,
      PKR: 75000,
      AED: 1850,
      CAD: 690,
      GBP: 399,
      EUR: 460,
      SAR: 1900,
      AUD: 750,
      INR: 25000,
    },
  },
  "budget-tier-1-max": {
    amounts: {
      USD: 1500,
      PKR: 220000,
      AED: 5500,
      CAD: 2050,
      GBP: 1199,
      EUR: 1390,
      SAR: 5600,
      AUD: 2250,
      INR: 75000,
    },
  },
  "budget-tier-2-max": {
    amounts: {
      USD: 3000,
      PKR: 440000,
      AED: 11000,
      CAD: 4100,
      GBP: 2399,
      EUR: 2750,
      SAR: 11250,
      AUD: 4500,
      INR: 149000,
    },
  },
  "budget-tier-3-max": {
    amounts: {
      USD: 4000,
      PKR: 585000,
      AED: 14700,
      CAD: 5500,
      GBP: 3199,
      EUR: 3690,
      SAR: 15000,
      AUD: 6000,
      INR: 199000,
    },
  },
  "threshold-milestone": {
    amounts: {
      USD: 3000,
      PKR: 440000,
      AED: 11000,
      CAD: 4100,
      GBP: 2399,
      EUR: 2750,
      SAR: 11250,
      AUD: 4500,
      INR: 149000,
    },
  },
  "threshold-enterprise": {
    amounts: {
      USD: 3000,
      PKR: 440000,
      AED: 11000,
      CAD: 4100,
      GBP: 2399,
      EUR: 2750,
      SAR: 11250,
      AUD: 4500,
      INR: 149000,
    },
  },
} as const satisfies Record<string, RegionalPriceEntry>;

export type RegionalPriceKey = keyof typeof REGIONAL_PRICES;

/**
 * Formats a numeric price cleanly using Intl.NumberFormat with maximumFractionDigits: 0
 * (e.g., PKR 85,000, $999, AED 3,500, CA$1,350, £799, €899, SAR 3,600, A$1,499, ₹45,000).
 */
export function formatRegionalAmount(
  amount: number,
  currency: CurrencyCode,
  options?: { prefix?: string; suffix?: string }
): string {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/\u00A0/g, " ");

  const prefix = options?.prefix ?? "";
  const suffix = options?.suffix ?? "";
  return `${prefix}${formatted}${suffix}`;
}

export function getRegionalAmount(
  key: RegionalPriceKey,
  currency: CurrencyCode
): number {
  return REGIONAL_PRICES[key].amounts[currency];
}

export function formatRegionalPriceKey(
  key: RegionalPriceKey,
  currency: CurrencyCode,
  override?: { prefix?: string; suffix?: string }
): string {
  const entry: RegionalPriceEntry = REGIONAL_PRICES[key];
  return formatRegionalAmount(entry.amounts[currency], currency, {
    prefix: override?.prefix !== undefined ? override.prefix : entry.prefix,
    suffix: override?.suffix !== undefined ? override.suffix : entry.suffix,
  });
}

/** Map package IDs from lib/packages.ts to centralized regional price keys */
export const PACKAGE_ID_TO_PRICE_KEY: Record<string, RegionalPriceKey> = {
  starter: "pkg-starter",
  growth: "pkg-growth",
  scale: "pkg-scale",
  "cms-launch": "pkg-cms-launch",
  "cms-shopify-growth": "pkg-cms-shopify-growth",
  "cms-enterprise": "pkg-cms-enterprise",
  "mobile-ui-ux": "pkg-mobile-ui-ux",
  "mobile-mvp-build": "pkg-mobile-mvp-build",
  "mobile-full-scale": "pkg-mobile-full-scale",
  "seo-local": "pkg-seo-local",
  "seo-growth": "pkg-seo-growth",
  "seo-authority": "pkg-seo-authority",
};

/** Map service IDs from lib/services.ts to centralized regional price keys */
export const SERVICE_ID_TO_PRICE_KEY: Record<string, RegionalPriceKey> = {
  "cms-website-design": "service-cms-website-design",
  "shopify-ecommerce": "service-shopify-ecommerce",
  "mobile-app-design": "service-mobile-app-design",
  "mobile-app-development": "service-mobile-app-development",
  "website-design": "service-website-design",
  "web-development": "service-web-development",
  "seo-services": "service-seo-services",
  "conversion-optimization": "service-conversion-optimization",
  "speed-maintenance": "service-speed-maintenance",
};

/** Map CMS platform IDs from lib/services.ts to centralized regional price keys */
export const CMS_PLATFORM_ID_TO_PRICE_KEY: Record<string, RegionalPriceKey> = {
  wordpress: "platform-wordpress",
  shopify: "platform-shopify",
  wix: "platform-wix",
  "other-cms": "platform-other-cms",
};

/** Map add-on names from lib/packages.ts to centralized regional price keys */
export const ADDON_NAME_TO_PRICE_KEY: Record<string, RegionalPriceKey> = {
  "Ongoing Care & Speed Retainer": "addon-care-retainer",
  "CMS Speed Overhaul & Migration": "addon-cms-overhaul",
  "Targeted Google Search Sprint": "addon-seo-sprint",
  "Mobile App Maintenance & Store Care": "addon-mobile-care",
};

/** Map USD dollar tokens embedded in prose (FAQs, comparison cells, proposal labels) */
const USD_AMOUNT_TO_KEY: Readonly<Record<string, RegionalPriceKey>> = {
  "150": "addon-care-retainer",
  "200": "addon-mobile-care",
  "250": "addon-cms-overhaul",
  "350": "addon-seo-sprint",
  "500": "pkg-starter",
  "700": "pkg-mobile-ui-ux",
  "750": "pkg-seo-growth",
  "1,500": "pkg-growth",
  "2,000": "pkg-mobile-mvp-build",
  "3,000": "pkg-scale",
  "4,000": "pkg-mobile-full-scale",
};

/**
 * Replaces known baseline USD price tokens in prose or select labels with the
 * corresponding centralized fixed regional price for the active currency.
 */
export function localizePriceCopy(
  text: string,
  currency: CurrencyCode
): string {
  if (currency === "USD") return text;
  return text.replace(/\$(\d{1,3}(?:,\d{3})*)(\+)?/g, (match, num, plus) => {
    const key = USD_AMOUNT_TO_KEY[num];
    if (!key) return match;
    const amount = REGIONAL_PRICES[key].amounts[currency];
    return formatRegionalAmount(amount, currency, {
      suffix: plus ? "+" : "",
    });
  });
}
