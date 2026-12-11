import { NextResponse } from "next/server";
import {
  mapCountryToCurrency,
  sanitizeCountryCode,
} from "@/src/config/regionalPricing";

export const runtime = "edge";

export async function GET(request: Request) {
  const rawCountry = request.headers.get("x-vercel-ip-country");
  const country = sanitizeCountryCode(rawCountry);
  const currency = country ? mapCountryToCurrency(country) : null;

  return NextResponse.json(
    {
      country,
      currency,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
