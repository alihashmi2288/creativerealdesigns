"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_CURRENCY,
  PREFERRED_CURRENCY_STORAGE_KEY,
  detectCurrencyFromBrowser,
  formatRegionalAmount,
  formatRegionalPriceKey,
  getRegionalAmount,
  isSupportedCurrency,
  localizePriceCopy,
  mapCountryToCurrency,
  type CurrencyCode,
  type RegionalPriceKey,
} from "@/src/config/regionalPricing";

const NETWORK_TIMEOUT_MS = 1500;

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (nextCurrency: CurrencyCode) => void;
  isDetecting: boolean;
  formatAmount: (
    amount: number,
    options?: { prefix?: string; suffix?: string }
  ) => string;
  formatPriceKey: (
    key: RegionalPriceKey,
    override?: { prefix?: string; suffix?: string }
  ) => string;
  getPriceValue: (key: RegionalPriceKey) => number;
  localizeCopy: (text: string) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined
);

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs: number = NETWORK_TIMEOUT_MS
): Promise<T | null> {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timerId);
  }
}

function readStoredCurrency(): CurrencyCode | null {
  try {
    const stored = window.localStorage.getItem(PREFERRED_CURRENCY_STORAGE_KEY);
    return isSupportedCurrency(stored) ? stored : null;
  } catch {
    return null;
  }
}

function writeStoredCurrency(currency: CurrencyCode): void {
  try {
    window.localStorage.setItem(PREFERRED_CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Ignore storage errors in privacy-restricted browsing contexts.
  }
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // Initialize with DEFAULT_CURRENCY so SSR and initial hydration always match.
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [isDetecting, setIsDetecting] = useState<boolean>(true);
  const manualOverrideRef = React.useRef<boolean>(false);

  const setCurrency = useCallback((nextCurrency: CurrencyCode) => {
    if (!isSupportedCurrency(nextCurrency)) return;
    manualOverrideRef.current = true;
    setCurrencyState(nextCurrency);
    setIsDetecting(false);
    writeStoredCurrency(nextCurrency);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const applyDetected = (detected: CurrencyCode) => {
      if (cancelled || manualOverrideRef.current) return;
      setCurrencyState(detected);
      setIsDetecting(false);
    };

    const runDetectionWaterfall = async () => {
      // Step 1: Manual Override in localStorage
      const savedCurrency = readStoredCurrency();
      if (savedCurrency) {
        applyDetected(savedCurrency);
        return;
      }

      // Step 2: Vercel Native Edge IP Endpoint (/api/geo)
      const geoData = await fetchJsonWithTimeout<{
        country?: string | null;
        currency?: string | null;
      }>("/api/geo", NETWORK_TIMEOUT_MS);

      if (cancelled || manualOverrideRef.current) return;
      if (geoData && isSupportedCurrency(geoData.currency)) {
        applyDetected(geoData.currency);
        return;
      }

      // Step 3: Free IP API #1 (https://api.country.is/)
      const countryIsData = await fetchJsonWithTimeout<{
        country?: string | null;
      }>("https://api.country.is/", NETWORK_TIMEOUT_MS);

      if (cancelled || manualOverrideRef.current) return;
      const countryIsCurrency = mapCountryToCurrency(countryIsData?.country);
      if (countryIsCurrency) {
        applyDetected(countryIsCurrency);
        return;
      }

      // Step 4: Free IP API #2 (https://ipwho.is/)
      const ipWhoData = await fetchJsonWithTimeout<{
        country_code?: string | null;
      }>("https://ipwho.is/", NETWORK_TIMEOUT_MS);

      if (cancelled || manualOverrideRef.current) return;
      const ipWhoCurrency = mapCountryToCurrency(ipWhoData?.country_code);
      if (ipWhoCurrency) {
        applyDetected(ipWhoCurrency);
        return;
      }

      // Step 5: Browser Timezone & Locale Fallback (defaulting to USD)
      let timeZone: string | undefined;
      try {
        timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        timeZone = undefined;
      }
      const language =
        typeof navigator !== "undefined" ? navigator.language : undefined;

      const browserCurrency = detectCurrencyFromBrowser(timeZone, language);
      applyDetected(browserCurrency);
    };

    void runDetectionWaterfall();

    return () => {
      cancelled = true;
    };
  }, []);

  const formatAmount = useCallback(
    (amount: number, options?: { prefix?: string; suffix?: string }) =>
      formatRegionalAmount(amount, currency, options),
    [currency]
  );

  const formatPriceKey = useCallback(
    (key: RegionalPriceKey, override?: { prefix?: string; suffix?: string }) =>
      formatRegionalPriceKey(key, currency, override),
    [currency]
  );

  const getPriceValue = useCallback(
    (key: RegionalPriceKey) => getRegionalAmount(key, currency),
    [currency]
  );

  const localizeCopy = useCallback(
    (text: string) => localizePriceCopy(text, currency),
    [currency]
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      isDetecting,
      formatAmount,
      formatPriceKey,
      getPriceValue,
      localizeCopy,
    }),
    [
      currency,
      setCurrency,
      isDetecting,
      formatAmount,
      formatPriceKey,
      getPriceValue,
      localizeCopy,
    ]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return ctx;
}
