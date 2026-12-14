import { NextResponse, type NextRequest } from "next/server";

import { ACCESS_COOKIE, REFRESH_COOKIE, REFRESH_MAX_AGE, cookieOptions, refreshSession, secondsLeft } from "@/lib/admin/auth";

// Keeps an admin signed in: when the short-lived access token is about to
// expire, swap the refresh token for a new pair before the page renders.
// Runs only on /admin pages; the public site is untouched.
export async function proxy(request: NextRequest) {
  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const refresh = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refresh || secondsLeft(access) > 60) return NextResponse.next();

  const tokens = await refreshSession(refresh);
  if (!tokens) {
    // Refresh token expired or revoked: clear it; the page shows the login.
    request.cookies.delete(ACCESS_COOKIE);
    request.cookies.delete(REFRESH_COOKIE);
    const res = NextResponse.next({ request });
    res.cookies.set(ACCESS_COOKIE, "", cookieOptions(0));
    res.cookies.set(REFRESH_COOKIE, "", cookieOptions(0));
    return res;
  }

  // Pass the new tokens to this render and save them in the browser.
  request.cookies.set(ACCESS_COOKIE, tokens.access_token);
  request.cookies.set(REFRESH_COOKIE, tokens.refresh_token);
  const res = NextResponse.next({ request });
  res.cookies.set(ACCESS_COOKIE, tokens.access_token, cookieOptions(tokens.expires_in));
  res.cookies.set(REFRESH_COOKIE, tokens.refresh_token, cookieOptions(REFRESH_MAX_AGE));
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
