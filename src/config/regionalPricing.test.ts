import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  AUTO_CACHE_TTL_MS,
  CURRENCY_OPTIONS,
  FALLBACK_CACHE_TTL_MS,
  REGIONAL_PRICES,
  SUPPORTED_CURRENCIES,
  detectCurrencyFromBrowser,
  detectCurrencyFromLocale,
  detectCurrencyFromTimezone,
  formatRegionalAmount,
  formatRegionalPriceKey,
  isCacheFresh,
  isSupportedCurrency,
  localizePriceCopy,
  mapCountryToCurrency,
  parseGeoCookie,
  resolveCountryResult,
  resolveGeoFromHeaders,
  sanitizeCountryCode,
  serializeGeoCookie,
  type RegionalPriceKey,
} from "./regionalPricing.ts";

describe("Regional Pricing Configuration & Detection", () => {
  it("defines exactly 9 supported currencies and matching clean dropdown options", () => {
    assert.deepEqual(
      [...SUPPORTED_CURRENCIES],
      ["USD", "PKR", "AED", "CAD", "GBP", "EUR", "SAR", "AUD", "INR"]
    );
    assert.equal(CURRENCY_OPTIONS.length, 9);
    for (const opt of CURRENCY_OPTIONS) {
      assert.ok(isSupportedCurrency(opt.code));
      assert.ok(opt.label.includes(opt.code));
    }
  });

  it("provides positive rounded baseline prices for all 9 currencies across every catalog entry", () => {
    const keys = Object.keys(REGIONAL_PRICES) as RegionalPriceKey[];
    assert.ok(keys.length >= 23);
    for (const key of keys) {
      const entry = REGIONAL_PRICES[key];
      for (const currency of SUPPORTED_CURRENCIES) {
        const value = entry.amounts[currency];
        assert.equal(typeof value, "number", `${key}.${currency} must be a number`);
        assert.ok(
          Number.isInteger(value) && value > 0,
          `${key}.${currency} must be a positive integer`
        );
      }
    }
  });

  it("preserves updated USD guideline package prices ($300 / $1,200 / $2,500+)", () => {
    assert.equal(formatRegionalPriceKey("pkg-starter", "USD"), "$300");
    assert.equal(formatRegionalPriceKey("pkg-growth", "USD"), "$1,200");
    assert.equal(formatRegionalPriceKey("pkg-scale", "USD"), "$2,500+");
    assert.equal(formatRegionalPriceKey("pkg-cms-launch", "USD"), "$300");
    assert.equal(formatRegionalPriceKey("pkg-cms-shopify-growth", "USD"), "$1,200");
    assert.equal(formatRegionalPriceKey("pkg-cms-enterprise", "USD"), "$2,500+");
    assert.equal(formatRegionalPriceKey("pkg-starter", "PKR"), "PKR 45,000");
    assert.equal(formatRegionalPriceKey("pkg-growth", "PKR"), "PKR 175,000");
    assert.equal(formatRegionalPriceKey("pkg-scale", "PKR"), "PKR 365,000+");
    assert.equal(formatRegionalPriceKey("pkg-mobile-ui-ux", "USD"), "$700");
    assert.equal(formatRegionalPriceKey("pkg-mobile-mvp-build", "USD"), "$2,000");
    assert.equal(formatRegionalPriceKey("pkg-mobile-full-scale", "USD"), "$4,000+");
    assert.equal(formatRegionalPriceKey("pkg-seo-local", "USD"), "$350/mo");
    assert.equal(formatRegionalPriceKey("pkg-seo-growth", "USD"), "$750/mo");
    assert.equal(formatRegionalPriceKey("pkg-seo-authority", "USD"), "$1,500+/mo");
  });

  it("maps ISO country codes accurately including full Eurozone and rejects malformed/sentinel values", () => {
    assert.equal(mapCountryToCurrency("PK"), "PKR");
    assert.equal(mapCountryToCurrency("us"), "USD");
    assert.equal(mapCountryToCurrency(" AE "), "AED");
    assert.equal(mapCountryToCurrency("CA"), "CAD");
    assert.equal(mapCountryToCurrency("GB"), "GBP");
    assert.equal(mapCountryToCurrency("SA"), "SAR");
    assert.equal(mapCountryToCurrency("AU"), "AUD");
    assert.equal(mapCountryToCurrency("IN"), "INR");

    const euCountries = [
      "DE", "FR", "ES", "IT", "NL", "BE", "AT",
      "IE", "PT", "GR", "FI", "SE", "PL", "DK",
      "LU", "SK", "SI", "EE", "LV", "LT", "MT", "CY", "HR",
    ];
    for (const code of euCountries) {
      assert.equal(mapCountryToCurrency(code), "EUR", `${code} should map to EUR`);
    }

    assert.equal(mapCountryToCurrency("ZZ"), null);
    assert.equal(mapCountryToCurrency("XX"), null);
    assert.equal(mapCountryToCurrency("T1"), null);
    assert.equal(mapCountryToCurrency(""), null);
    assert.equal(mapCountryToCurrency(null), null);
    assert.equal(sanitizeCountryCode("PK<script>"), null);
    assert.equal(sanitizeCountryCode("USA"), null);
    assert.equal(sanitizeCountryCode("XX"), null);
    assert.equal(sanitizeCountryCode("T1"), null);
  });

  it("resolves supported and unsupported countries deterministically", () => {
    assert.deepEqual(resolveCountryResult("pk"), {
      country: "PK",
      currency: "PKR",
      supported: true,
    });
    assert.deepEqual(resolveCountryResult("US"), {
      country: "US",
      currency: "USD",
      supported: true,
    });
    assert.deepEqual(resolveCountryResult("JP"), {
      country: "JP",
      currency: "USD",
      supported: false,
    });
    assert.deepEqual(resolveCountryResult("XX"), {
      country: null,
      currency: null,
      supported: false,
    });
  });

  it("resolves CDN headers in priority order and skips invalid sentinels", () => {
    const makeHeaders = (map: Record<string, string>) => ({
      get: (name: string) => map[name.toLowerCase()] ?? null,
    });

    assert.deepEqual(
      resolveGeoFromHeaders(
        makeHeaders({
          "x-vercel-ip-country": "PK",
          "cf-ipcountry": "US",
        })
      ),
      {
        country: "PK",
        currency: "PKR",
        supported: true,
        source: "x-vercel-ip-country",
      }
    );

    assert.deepEqual(
      resolveGeoFromHeaders(
        makeHeaders({
          "cf-ipcountry": "XX",
          "cloudfront-viewer-country": "PK",
        })
      ),
      {
        country: "PK",
        currency: "PKR",
        supported: true,
        source: "cloudfront-viewer-country",
      }
    );

    assert.deepEqual(
      resolveGeoFromHeaders(
        makeHeaders({
          "x-nf-geo": JSON.stringify({ country: { code: "US" } }),
        })
      ),
      {
        country: "US",
        currency: "USD",
        supported: true,
        source: "x-nf-geo",
      }
    );

    assert.deepEqual(
      resolveGeoFromHeaders(
        makeHeaders({
          "x-vercel-ip-country": "JP",
        })
      ),
      {
        country: "JP",
        currency: "USD",
        supported: false,
        source: "x-vercel-ip-country",
      }
    );

    assert.deepEqual(resolveGeoFromHeaders(makeHeaders({})), {
      country: null,
      currency: null,
      supported: false,
      source: "none",
    });
  });

  it("serializes/parses geo cookies and validates cache TTL boundaries", () => {
    const serialized = serializeGeoCookie("PK", "PKR");
    assert.equal(serialized, "PK:PKR");
    assert.deepEqual(parseGeoCookie(serialized), { country: "PK", currency: "PKR" });
    assert.deepEqual(parseGeoCookie("PK%3APKR"), { country: "PK", currency: "PKR" });
    assert.equal(parseGeoCookie("XX:USD"), null);
    assert.equal(parseGeoCookie("PK:XYZ"), null);
    assert.equal(parseGeoCookie(""), null);

    const now = 1_700_000_000_000;
    assert.equal(
      isCacheFresh(
        { currency: "PKR", country: "PK", source: "api-geo", timestamp: now - AUTO_CACHE_TTL_MS + 1000 },
        now
      ),
      true
    );
    assert.equal(
      isCacheFresh(
        { currency: "PKR", country: "PK", source: "api-geo", timestamp: now - AUTO_CACHE_TTL_MS },
        now
      ),
      false
    );
    assert.equal(
      isCacheFresh(
        { currency: "PKR", country: null, source: "browser-fallback", timestamp: now - FALLBACK_CACHE_TTL_MS + 1000 },
        now
      ),
      true
    );
    assert.equal(
      isCacheFresh(
        { currency: "PKR", country: null, source: "browser-fallback", timestamp: now - FALLBACK_CACHE_TTL_MS },
        now
      ),
      false
    );
  });

  it("resolves browser timezone and locale fallbacks with USD default", () => {
    assert.equal(detectCurrencyFromTimezone("Asia/Karachi"), "PKR");
    assert.equal(detectCurrencyFromTimezone("America/New_York"), "USD");
    assert.equal(detectCurrencyFromTimezone("Asia/Dubai"), "AED");
    assert.equal(detectCurrencyFromTimezone("America/Toronto"), "CAD");
    assert.equal(detectCurrencyFromTimezone("Europe/London"), "GBP");
    assert.equal(detectCurrencyFromTimezone("Asia/Riyadh"), "SAR");
    assert.equal(detectCurrencyFromTimezone("Australia/Sydney"), "AUD");
    assert.equal(detectCurrencyFromTimezone("Asia/Kolkata"), "INR");
    assert.equal(detectCurrencyFromTimezone("Asia/Calcutta"), "INR");
    assert.equal(detectCurrencyFromTimezone("Europe/Berlin"), "EUR");

    assert.equal(detectCurrencyFromLocale("en-PK"), "PKR");
    assert.equal(detectCurrencyFromLocale("en-GB"), "GBP");
    assert.equal(detectCurrencyFromLocale("en-IN"), "INR");
    assert.equal(detectCurrencyFromLocale("en-AU"), "AUD");
    assert.equal(detectCurrencyFromLocale("fr-FR"), "EUR");
    assert.equal(detectCurrencyFromLocale("en"), null);

    assert.equal(detectCurrencyFromBrowser("Asia/Karachi", "en-US"), "PKR");
    assert.equal(detectCurrencyFromBrowser("Etc/UTC", "en-GB"), "GBP");
    assert.equal(detectCurrencyFromBrowser("Etc/UTC", "ja-JP"), "USD");
  });

  it("formats all 9 currencies cleanly with zero fraction digits", () => {
    assert.equal(formatRegionalAmount(999, "USD"), "$999");
    assert.equal(formatRegionalAmount(85000, "PKR"), "PKR 85,000");
    assert.equal(formatRegionalAmount(3500, "AED"), "AED 3,500");
    assert.equal(formatRegionalAmount(1350, "CAD"), "CA$1,350");
    assert.equal(formatRegionalAmount(799, "GBP"), "£799");
    assert.equal(formatRegionalAmount(899, "EUR"), "€899");
    assert.equal(formatRegionalAmount(3600, "SAR"), "SAR 3,600");
    assert.equal(formatRegionalAmount(1499, "AUD"), "A$1,499");
    assert.equal(formatRegionalAmount(45000, "INR"), "₹45,000");
  });

  it("localizes embedded USD prices inside prose and proposal option labels", () => {
    const sample =
      "CMS Launch — WordPress / Wix / Squarespace ($300), Growth ($1,200), Scale ($2,500+), Full-Scale ($4,000+)";
    assert.equal(localizePriceCopy(sample, "USD"), sample);
    assert.equal(
      localizePriceCopy(sample, "PKR"),
      "CMS Launch — WordPress / Wix / Squarespace (PKR 45,000), Growth (PKR 175,000), Scale (PKR 365,000+), Full-Scale (PKR 585,000+)"
    );
    assert.equal(
      localizePriceCopy(sample, "GBP"),
      "CMS Launch — WordPress / Wix / Squarespace (£239), Growth (£949), Scale (£1,999+), Full-Scale (£3,199+)"
    );
  });
});
