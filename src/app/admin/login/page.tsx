import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ACCESS_COOKIE } from "@/lib/admin/auth";

import { LoginForm } from "./login-form";

export default async function AdminLogin() {
  // Already signed in: go straight to the list.
  if ((await cookies()).get(ACCESS_COOKIE)?.value) redirect("/admin");

  return (
    <main className="mx-auto mt-16 w-full max-w-[26rem] md:mt-24">
      <div className="rounded-lg border bg-paper p-6 shadow-[0_1px_2px_rgb(18_54_79/0.04),0_12px_32px_-12px_rgb(18_54_79/0.12)] md:p-8">
        <p className="eyebrow">The waitlist</p>
        <h1 className="mt-2 font-display text-h1 text-navy">Log in</h1>
        <p className="mt-2 text-small text-navy-muted">Use your OnCue account. Only founders can open this page.</p>
        <LoginForm />
      </div>
    </main>
  );
}
