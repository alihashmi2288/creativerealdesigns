"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AUTO_CURRENCY_STORAGE_KEY,
  DEFAULT_CURRENCY,
  GEO_COOKIE_NAME,
  MANUAL_CURRENCY_COOKIE_NAME,
  PREFERRED_CURRENCY_STORAGE_KEY,
  detectCurrencyFromBrowser,
  formatRegionalAmount,
  formatRegionalPriceKey,
  getRegionalAmount,
  isCacheFresh,
  isSupportedCurrency,
  localizePriceCopy,
  parseGeoCookie,
  resolveCountryResult,
  type AutoCurrencyCacheEntry,
  type CurrencyCode,
  type RegionalPriceKey,
} from "@/src/config/regionalPricing";

const API_GEO_TIMEOUT_MS = 1000;
const IP_FALLBACK_TIMEOUT_MS = 1200;
const MANUAL_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type CurrencySelectionMode = "manual" | "auto" | "url" | "default";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (nextCurrency: CurrencyCode) => void;
  resetToAuto: () => void;
  isDetecting: boolean;
  detectedCountry: string | null;
  selectionMode: CurrencySelectionMode;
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
  timeoutMs: number,
  externalSignal?: AbortSignal
): Promise<T | null> {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timerId);
      return null;
    }
    externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }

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
    if (externalSignal) {
      externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  try {
    const prefix = `${name}=`;
    const parts = document.cookie.split(";");
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return trimmed.slice(prefix.length);
      }
    }
    return null;
  } catch {
    return null;
  }
}

function writeCookie(name: string, value: string, maxAgeSeconds: number): void {
  if (typeof document === "undefined") return;
  try {
    const secure =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${name}=${encodeURIComponent(
      value
    )}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
  } catch {
    // Ignore cookie errors in restricted browsing contexts.
  }
}

function clearCookie(name: string): void {
  if (typeof document === "undefined") return;
  try {
    document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted browsing contexts.
  }
}

function readManualCurrency(): CurrencyCode | null {
  try {
    const stored = window.localStorage.getItem(PREFERRED_CURRENCY_STORAGE_KEY);
    if (isSupportedCurrency(stored)) return stored;
  } catch {
    // Ignore localStorage access errors.
  }
  const cookieVal = readCookie(MANUAL_CURRENCY_COOKIE_NAME);
  if (cookieVal) {
    const decoded = decodeURIComponent(cookieVal).trim();
    if (isSupportedCurrency(decoded)) return decoded;
  }
  return null;
}

function writeManualCurrency(currency: CurrencyCode): void {
  try {
    window.localStorage.setItem(PREFERRED_CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Ignore localStorage access errors.
  }
  writeCookie(MANUAL_CURRENCY_COOKIE_NAME, currency, MANUAL_COOKIE_MAX_AGE);
}

function clearManualCurrency(): void {
  try {
    window.localStorage.removeItem(PREFERRED_CURRENCY_STORAGE_KEY);
  } catch {
    // Ignore localStorage access errors.
  }
  clearCookie(MANUAL_CURRENCY_COOKIE_NAME);
}

function readAutoCurrencyCache(): AutoCurrencyCacheEntry | null {
  try {
    const raw = window.localStorage.getItem(AUTO_CURRENCY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AutoCurrencyCacheEntry>;
    return isCacheFresh(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeAutoCurrencyCache(entry: AutoCurrencyCacheEntry): void {
  try {
    window.localStorage.setItem(
      AUTO_CURRENCY_STORAGE_KEY,
      JSON.stringify(entry)
    );
  } catch {
    // Ignore localStorage access errors.
  }
}

function readUrlCurrencyOverride(): CurrencyCode | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const param = params.get("currency")?.trim().toUpperCase();
    return isSupportedCurrency(param) ? param : null;
  } catch {
    return null;
  }
}

interface IpRaceResult {
  country: string;
  currency: CurrencyCode;
}

async function raceExternalIpApis(): Promise<IpRaceResult | null> {
  const sharedController = new AbortController();

  const tryCountryIs = async (): Promise<IpRaceResult> => {
    const data = await fetchJsonWithTimeout<{ country?: string | null }>(
      "https://api.country.is/",
      IP_FALLBACK_TIMEOUT_MS,
      sharedController.signal
    );
    const resolved = resolveCountryResult(data?.country);
    if (!resolved.country || !resolved.currency) {
      throw new Error("country.is returned no valid country");
    }
    return { country: resolved.country, currency: resolved.currency };
  };

  const tryIpWho = async (): Promise<IpRaceResult> => {
    const data = await fetchJsonWithTimeout<{ country_code?: string | null }>(
      "https://ipwho.is/",
      IP_FALLBACK_TIMEOUT_MS,
      sharedController.signal
    );
    const resolved = resolveCountryResult(data?.country_code);
    if (!resolved.country || !resolved.currency) {
      throw new Error("ipwho.is returned no valid country");
    }
    return { country: resolved.country, currency: resolved.currency };
  };

  try {
    const winner = await Promise.any([tryCountryIs(), tryIpWho()]);
    sharedController.abort();
    return winner;
  } catch {
    return null;
  }
}

function getBrowserFallbackCurrency(): CurrencyCode {
  let timeZone: string | undefined;
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    timeZone = undefined;
  }
  const language =
    typeof navigator !== "undefined" ? navigator.language : undefined;
  return detectCurrencyFromBrowser(timeZone, language);
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // Initialize with DEFAULT_CURRENCY so SSR and initial hydration always match.
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [detectedCountry, setDetectedCountry] = useState<string | null>(null);
  const [selectionMode, setSelectionMode] =
    useState<CurrencySelectionMode>("default");
  const manualOverrideRef = useRef<boolean>(false);
  const detectionRunIdRef = useRef<number>(0);

  const runAsyncDetection = useCallback(async (skipCache: boolean) => {
    const runId = ++detectionRunIdRef.current;
    const isStale = () => runId !== detectionRunIdRef.current || manualOverrideRef.current;

    if (!skipCache) {
      const geoCookie = parseGeoCookie(readCookie(GEO_COOKIE_NAME));
      if (geoCookie) {
        if (isStale()) return;
        setCurrencyState(geoCookie.currency);
        setDetectedCountry(geoCookie.country);
        setSelectionMode("auto");
        setIsDetecting(false);
        writeAutoCurrencyCache({
          currency: geoCookie.currency,
          country: geoCookie.country,
          source: "edge-cookie",
          timestamp: Date.now(),
        });
        return;
      }

      const cached = readAutoCurrencyCache();
      if (cached) {
        if (isStale()) return;
        setCurrencyState(cached.currency);
        setDetectedCountry(cached.country);
        setSelectionMode("auto");
        setIsDetecting(false);
        return;
      }
    }

    setIsDetecting(true);

    // Step 1: First-party Edge endpoint (/api/geo) — Vercel primary, multi-CDN fallback
    const geoData = await fetchJsonWithTimeout<{
      country?: string | null;
      currency?: string | null;
      supported?: boolean;
      source?: string;
    }>("/api/geo", API_GEO_TIMEOUT_MS);

    if (isStale()) return;
    if (geoData) {
      const resolved = resolveCountryResult(geoData.country);
      if (resolved.country && resolved.currency) {
        // Even if country is outside our 9 currencies (e.g. JP), stop waterfall deterministically.
        setCurrencyState(resolved.currency);
        setDetectedCountry(resolved.country);
        setSelectionMode("auto");
        setIsDetecting(false);
        writeAutoCurrencyCache({
          currency: resolved.currency,
          country: resolved.country,
          source: "api-geo",
          timestamp: Date.now(),
        });
        return;
      }
    }

    // Step 2: Parallel race of two public IP endpoints (aborts loser immediately)
    const ipResult = await raceExternalIpApis();
    if (isStale()) return;
    if (ipResult) {
      setCurrencyState(ipResult.currency);
      setDetectedCountry(ipResult.country);
      setSelectionMode("auto");
      setIsDetecting(false);
      writeAutoCurrencyCache({
        currency: ipResult.currency,
        country: ipResult.country,
        source: "ip-fallback",
        timestamp: Date.now(),
      });
      return;
    }

    // Step 3: Instant browser timezone & locale fallback (1h TTL so IP can re-verify later)
    const browserCurrency = getBrowserFallbackCurrency();
    if (isStale()) return;
    setCurrencyState(browserCurrency);
    setDetectedCountry(null);
    setSelectionMode("auto");
    setIsDetecting(false);
    writeAutoCurrencyCache({
      currency: browserCurrency,
      country: null,
      source: "browser-fallback",
      timestamp: Date.now(),
    });
  }, []);

  const setCurrency = useCallback((nextCurrency: CurrencyCode) => {
    if (!isSupportedCurrency(nextCurrency)) return;
    manualOverrideRef.current = true;
    detectionRunIdRef.current += 1; // Cancel any in-flight detection
    setCurrencyState(nextCurrency);
    setSelectionMode("manual");
    setIsDetecting(false);
    writeManualCurrency(nextCurrency);
  }, []);

  const resetToAuto = useCallback(() => {
    manualOverrideRef.current = false;
    clearManualCurrency();
    try {
      window.localStorage.removeItem(AUTO_CURRENCY_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    void runAsyncDetection(false);
  }, [runAsyncDetection]);

  // Synchronous pre-paint resolution eliminates USD -> PKR flash on return visits
  // and on first visits when Vercel/CDN proxy.ts stamped the crd_geo cookie.
  useIsomorphicLayoutEffect(() => {
    // 1. Explicit URL query override (e.g. ?currency=PKR for shared quote links)
    const urlCurrency = readUrlCurrencyOverride();
    if (urlCurrency) {
      setCurrencyState(urlCurrency);
      setSelectionMode("url");
      setIsDetecting(false);
      return;
    }

    // 2. Saved manual user preference
    const manual = readManualCurrency();
    if (manual) {
      manualOverrideRef.current = true;
      setCurrencyState(manual);
      setSelectionMode("manual");
      setIsDetecting(false);
      return;
    }

    // 3. Edge-stamped geo cookie from proxy.ts (zero network delay on first visit)
    const geoCookie = parseGeoCookie(readCookie(GEO_COOKIE_NAME));
    if (geoCookie) {
      setCurrencyState(geoCookie.currency);
      setDetectedCountry(geoCookie.country);
      setSelectionMode("auto");
      setIsDetecting(false);
      writeAutoCurrencyCache({
        currency: geoCookie.currency,
        country: geoCookie.country,
        source: "edge-cookie",
        timestamp: Date.now(),
      });
      return;
    }

    // 4. Cached auto-detection from previous visit (24h IP / 1h timezone TTL)
    const cached = readAutoCurrencyCache();
    if (cached) {
      setCurrencyState(cached.currency);
      setDetectedCountry(cached.country);
      setSelectionMode("auto");
      setIsDetecting(false);
      return;
    }

    // 5. Cold visit with no edge header/cookie — run fast async detection
    void runAsyncDetection(true);
  }, [runAsyncDetection]);

  // Cross-tab sync when a user changes or resets currency in another open tab
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === PREFERRED_CURRENCY_STORAGE_KEY) {
        if (isSupportedCurrency(event.newValue)) {
          manualOverrideRef.current = true;
          detectionRunIdRef.current += 1;
          setCurrencyState(event.newValue);
          setSelectionMode("manual");
          setIsDetecting(false);
        } else if (event.newValue === null) {
          manualOverrideRef.current = false;
          void runAsyncDetection(false);
        }
      } else if (
        event.key === AUTO_CURRENCY_STORAGE_KEY &&
        !manualOverrideRef.current &&
        event.newValue
      ) {
        try {
          const parsed = JSON.parse(
            event.newValue
          ) as Partial<AutoCurrencyCacheEntry>;
          if (isCacheFresh(parsed)) {
            setCurrencyState(parsed.currency);
            setDetectedCountry(parsed.country);
            setSelectionMode("auto");
            setIsDetecting(false);
          }
        } catch {
          // Ignore malformed storage updates.
        }
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [runAsyncDetection]);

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
      resetToAuto,
      isDetecting,
      detectedCountry,
      selectionMode,
      formatAmount,
      formatPriceKey,
      getPriceValue,
      localizeCopy,
    }),
    [
      currency,
      setCurrency,
      resetToAuto,
      isDetecting,
      detectedCountry,
      selectionMode,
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
