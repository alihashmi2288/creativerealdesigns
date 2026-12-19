import { NextResponse, type NextRequest } from "next/server";
import {
  GEO_COOKIE_NAME,
  MANUAL_CURRENCY_COOKIE_NAME,
  resolveGeoFromHeaders,
  serializeGeoCookie,
} from "@/src/config/regionalPricing";

const GEO_COOKIE_MAX_AGE = 60 * 60 * 24; // 24 hours

export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  // Never override a user's explicit manual currency selection.
  if (request.cookies.get(MANUAL_CURRENCY_COOKIE_NAME)?.value) {
    return response;
  }

  const resolved = resolveGeoFromHeaders(request.headers);
  if (!resolved.country || !resolved.currency) {
    return response;
  }

  const nextCookieValue = serializeGeoCookie(
    resolved.country,
    resolved.currency
  );
  const existingCookieValue = request.cookies.get(GEO_COOKIE_NAME)?.value;

  if (existingCookieValue !== nextCookieValue) {
    response.cookies.set(GEO_COOKIE_NAME, nextCookieValue, {
      path: "/",
      maxAge: GEO_COOKIE_MAX_AGE,
      sameSite: "lax",
      httpOnly: false,
      secure: request.nextUrl.protocol === "https:",
    });
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run only on page routes so static assets, fonts, metadata files,
     * and API routes stay completely untouched.
     */
    "/((?!api|_next/static|_next/image|favicon\\.ico|favicon\\.svg|icon\\.svg|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|pricing\\.md|.*\\.(?:svg|png|jpg|jpeg|webp|avif|gif|ico|css|js|woff|woff2|mp4)$).*)",
  ],
};
