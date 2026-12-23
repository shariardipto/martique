import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const PRIVATE = /^\/(dashboard|checkout|cart|payment|profile)(\/|$)/;

/**
 * Two quick jobs before a page loads: note where the visitor is, and send
 * signed-out visitors to the login page. The real login and role checks happen
 * in the dashboard layouts and again in the API.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (PRIVATE.test(pathname) && !getSessionCookie(request)) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(login);
  }

  const response = NextResponse.next();
  // Checked on every page, so the currency follows someone who travels.
  const country = request.headers.get("x-vercel-ip-country");
  const region = !country || country === "BD" ? "BD" : "INTL";
  if (request.cookies.get("region")?.value !== region) {
    response.cookies.set("region", region, { path: "/", sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\.[a-z0-9]+$).*)"],
};
