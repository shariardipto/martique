import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

const PRIVATE = /^\/(dashboard|checkout|cart|payment|profile)(\/|$)/;

/**
 * Two quick jobs before a page loads: remember where the visitor is, and send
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
  if (!request.cookies.has("region")) {
    const country = request.headers.get("x-vercel-ip-country");
    response.cookies.set("region", !country || country === "BD" ? "BD" : "INTL", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\.[a-z0-9]+$).*)"],
};
