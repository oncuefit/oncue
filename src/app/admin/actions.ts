"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  cookieOptions,
  fetchSignups,
  signInWithPassword,
  signOutSession,
} from "@/lib/admin/auth";

export type LoginState = { error?: string; email?: string };

export async function signIn(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };

  const tokens = await signInWithPassword(email, password);
  if (!tokens) return { error: "That email and password don't match an OnCue account.", email };

  // Check access before saving a session, so a non-admin gets a clear answer.
  const check = await fetchSignups(tokens.access_token);
  if (check.status === "not_admin") {
    await signOutSession(tokens.access_token);
    return { error: "This account doesn't have access to the admin page.", email };
  }
  if (check.status !== "ok") {
    await signOutSession(tokens.access_token);
    return { error: "We couldn't sign you in just now. Please try again in a minute.", email };
  }

  const jar = await cookies();
  jar.set(ACCESS_COOKIE, tokens.access_token, cookieOptions(tokens.expires_in));
  jar.set(REFRESH_COOKIE, tokens.refresh_token, cookieOptions(REFRESH_MAX_AGE));
  redirect("/admin");
}

export async function signOut() {
  const jar = await cookies();
  const access = jar.get(ACCESS_COOKIE)?.value;
  if (access) await signOutSession(access);
  jar.set(ACCESS_COOKIE, "", cookieOptions(0));
  jar.set(REFRESH_COOKIE, "", cookieOptions(0));
  redirect("/admin/login");
}
