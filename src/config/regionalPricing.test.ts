import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CURRENCY_OPTIONS,
  REGIONAL_PRICES,
  SUPPORTED_CURRENCIES,
  detectCurrencyFromBrowser,
  detectCurrencyFromLocale,
  detectCurrencyFromTimezone,
  formatRegionalAmount,
  formatRegionalPriceKey,
  isSupportedCurrency,
  localizePriceCopy,
  mapCountryToCurrency,
  sanitizeCountryCode,
  type RegionalPriceKey,
} from "./regionalPricing";

describe("Regional Pricing Configuration & Detection", () => {
  it("defines exactly 9 supported currencies and matching dropdown options", () => {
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

  it("preserves updated USD baseline package prices", () => {
    assert.equal(formatRegionalPriceKey("pkg-starter", "USD"), "$500");
    assert.equal(formatRegionalPriceKey("pkg-growth", "USD"), "$1,500");
    assert.equal(formatRegionalPriceKey("pkg-scale", "USD"), "$3,000+");
    assert.equal(formatRegionalPriceKey("pkg-cms-launch", "USD"), "$500");
    assert.equal(formatRegionalPriceKey("pkg-cms-shopify-growth", "USD"), "$1,500");
    assert.equal(formatRegionalPriceKey("pkg-cms-enterprise", "USD"), "$3,000+");
    assert.equal(formatRegionalPriceKey("pkg-mobile-ui-ux", "USD"), "$700");
    assert.equal(formatRegionalPriceKey("pkg-mobile-mvp-build", "USD"), "$2,000");
    assert.equal(formatRegionalPriceKey("pkg-mobile-full-scale", "USD"), "$4,000+");
    assert.equal(formatRegionalPriceKey("pkg-seo-local", "USD"), "$350/mo");
    assert.equal(formatRegionalPriceKey("pkg-seo-growth", "USD"), "$750/mo");
    assert.equal(formatRegionalPriceKey("pkg-seo-authority", "USD"), "$1,500+/mo");
  });

  it("maps ISO country codes accurately and rejects malformed values", () => {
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
    ];
    for (const code of euCountries) {
      assert.equal(mapCountryToCurrency(code), "EUR", `${code} should map to EUR`);
    }

    assert.equal(mapCountryToCurrency("ZZ"), null);
    assert.equal(mapCountryToCurrency(""), null);
    assert.equal(mapCountryToCurrency(null), null);
    assert.equal(sanitizeCountryCode("PK<script>"), null);
    assert.equal(sanitizeCountryCode("USA"), null);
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
      "CMS Launch — WordPress / Wix / Squarespace ($500) and Full-Scale ($4,000+)";
    assert.equal(localizePriceCopy(sample, "USD"), sample);
    assert.equal(
      localizePriceCopy(sample, "PKR"),
      "CMS Launch — WordPress / Wix / Squarespace (PKR 75,000) and Full-Scale (PKR 585,000+)"
    );
    assert.equal(
      localizePriceCopy(sample, "GBP"),
      "CMS Launch — WordPress / Wix / Squarespace (£399) and Full-Scale (£3,199+)"
    );
  });
});
