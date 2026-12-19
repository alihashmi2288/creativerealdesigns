import { NextResponse } from "next/server";
import {
  resolveCountryResult,
  resolveGeoFromHeaders,
  type HeaderGeoResolution,
} from "@/src/config/regionalPricing";

export const runtime = "edge";

export async function GET(request: Request) {
  let resolved: HeaderGeoResolution = resolveGeoFromHeaders(request.headers);

  // Dev-only query override for testing Pakistan/US/etc. locally without a VPN.
  if (process.env.NODE_ENV !== "production") {
    const url = new URL(request.url);
    const devCountry = url.searchParams.get("country");
    if (devCountry) {
      const devResolved = resolveCountryResult(devCountry);
      if (devResolved.country) {
        resolved = { ...devResolved, source: "dev-query" };
      }
    }
  }

  return NextResponse.json(
    {
      country: resolved.country,
      currency: resolved.currency,
      supported: resolved.supported,
      source: resolved.source,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    }
  );
}
