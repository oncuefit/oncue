// Sign-in for the admin page. Admins use their normal OnCue app account
// (same Supabase project). We talk to Supabase Auth over plain HTTP, like
// the waitlist form does, so the site needs no extra library or secret key:
// only the public URL + publishable key it already has.
//
// The session lives in two httpOnly cookies scoped to /admin, so they are
// never readable by page scripts and never sent to the public pages.

export const ACCESS_COOKIE = "oc_admin_at";
export const REFRESH_COOKIE = "oc_admin_rt";
// How long "stay signed in" lasts before you log in again.
export const REFRESH_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/admin",
  maxAge,
});

export type Tokens = { access_token: string; refresh_token: string; expires_in: number };

function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}

async function tokenRequest(grant: "password" | "refresh_token", body: object): Promise<Tokens | null> {
  const c = config();
  if (!c) return null;
  try {
    const res = await fetch(`${c.url}/auth/v1/token?grant_type=${grant}`, {
      method: "POST",
      headers: { apikey: c.key, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<Tokens>;
    if (!data.access_token || !data.refresh_token) return null;
    return { access_token: data.access_token, refresh_token: data.refresh_token, expires_in: data.expires_in ?? 3600 };
  } catch {
    return null;
  }
}

export const signInWithPassword = (email: string, password: string) =>
  tokenRequest("password", { email, password });

export const refreshSession = (refresh_token: string) => tokenRequest("refresh_token", { refresh_token });

// Ends this browser's session only (the app on other devices stays signed in).
export async function signOutSession(access_token: string) {
  const c = config();
  if (!c) return;
  await fetch(`${c.url}/auth/v1/logout?scope=local`, {
    method: "POST",
    headers: { apikey: c.key, Authorization: `Bearer ${access_token}` },
    cache: "no-store",
  }).catch(() => {});
}

// Seconds until the access token expires (negative if it already has).
// Only used to decide when to refresh; Supabase checks the token itself.
export function secondsLeft(token: string | undefined): number {
  if (!token) return -1;
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8"));
    return typeof payload.exp === "number" ? payload.exp - Math.floor(Date.now() / 1000) : -1;
  } catch {
    return -1;
  }
}

export type Signup = {
  email: string;
  role: string;
  city: string;
  source: string | null;
  created_at: string;
};

export type ListResult =
  | { status: "ok"; rows: Signup[]; joinedThisWeek: number; year: number }
  | { status: "signed_out" }
  | { status: "not_admin" }
  | { status: "error" };

// Reads the waitlist as the signed-in person. The database decides whether
// they're allowed (private.waitlist_admins); this code never can.
export async function fetchSignups(access_token: string): Promise<ListResult> {
  const c = config();
  if (!c) {
    console.error("Admin: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY are not set.");
    return { status: "error" };
  }
  try {
    const res = await fetch(`${c.url}/rest/v1/rpc/waitlist_admin_signups`, {
      method: "POST",
      headers: { apikey: c.key, Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
    });
    if (res.status === 401) return { status: "signed_out" };
    if (!res.ok) {
      const text = await res.text();
      if (text.includes("not_admin")) return { status: "not_admin" };
      console.error("Admin: waitlist_admin_signups failed", res.status, text);
      return { status: "error" };
    }
    const data = (await res.json()) as Signup[] | null;
    const rows = Array.isArray(data) ? data : [];
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    const joinedThisWeek = rows.filter((r) => new Date(r.created_at).getTime() > weekAgo).length;
    return { status: "ok", rows, joinedThisWeek, year: new Date(now).getFullYear() };
  } catch (err) {
    console.error("Admin: network error", err);
    return { status: "error" };
  }
}
