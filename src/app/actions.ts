"use server";

import { after } from "next/server";

import { sendWaitlistConfirmation } from "@/lib/email/waitlist-confirmation";
import { roleValues, type Role } from "@/lib/roles";

export type WaitlistState =
  | { status: "idle" }
  | { status: "error"; message?: string; fields?: Partial<Record<"email" | "role" | "city", string>>; values: Values }
  | { status: "done"; city: string; email: string };

type Values = { email: string; role: string; city: string; cityTyped?: string };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Adds someone to the waitlist via the database's join_waitlist() function.
// The website's key can only call that function: it can't read the list.
export async function joinWaitlist(_prev: WaitlistState, form: FormData): Promise<WaitlistState> {
  const values: Values = {
    email: String(form.get("email") ?? "").trim(),
    role: String(form.get("role") ?? ""),
    city: String(form.get("city") ?? "").trim().replace(/\s+/g, " "),
    cityTyped: String(form.get("city_typed") ?? "").trim().slice(0, 120),
  };

  // Honeypot: real people never see or fill this field.
  if (String(form.get("company") ?? "") !== "") return { status: "done", city: values.city, email: values.email };

  const fields: Partial<Record<"email" | "role" | "city", string>> = {};
  if (!EMAIL.test(values.email) || values.email.length > 254) fields.email = "Enter a valid email address.";
  if (!roleValues.includes(values.role as Role)) fields.role = "Choose the option that fits you best.";
  // The City field saves a city picked from its list as "City, ST"; something
  // typed but not picked arrives empty, with what was typed in city_typed.
  if (!values.city && values.cityTyped)
    fields.city = "Choose your city from the list, or pick “My city isn’t listed”.";
  else if (values.city.length < 2 || values.city.length > 120) fields.city = "Tell us which city you're in.";
  if (Object.keys(fields).length) return { status: "error", fields, values };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("Waitlist: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY are not set.");
    return { status: "error", message: "We couldn't add you just now. Please try again in a minute.", values };
  }

  const source = String(form.get("source") ?? "").slice(0, 200) || null;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/join_waitlist`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ p_email: values.email, p_role: values.role, p_city: values.city, p_source: source }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Waitlist: join_waitlist failed", res.status, await res.text());
      return { status: "error", message: "We couldn't add you just now. Please try again in a minute.", values };
    }
    // true only for a new signup, so each person gets one confirmation email.
    // (Before the v2 SQL update the function returns nothing: no email.)
    const isNew = (await res.json().catch(() => null)) === true;
    if (isNew) {
      const { email } = values;
      const role = values.role as Role;
      // After the response, so a slow email never slows the signup.
      after(() => sendWaitlistConfirmation({ email, role }));
    }
  } catch (err) {
    console.error("Waitlist: network error", err);
    return { status: "error", message: "We couldn't add you just now. Please try again in a minute.", values };
  }

  return { status: "done", city: values.city, email: values.email };
}
