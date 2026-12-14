"use client";

import { useActionState } from "react";

import { CircleAlert } from "@/components/icons";
import { buttonPrimary, field, sizeDefault } from "@/components/styles";

import { signIn, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, {});

  return (
    <form action={action} className="mt-6 grid gap-4" noValidate>
      {state.error && (
        <p role="alert" className="flex items-start gap-2 rounded-md bg-sand px-4 py-3 text-small text-navy">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </p>
      )}
      <label className="grid gap-1.5">
        <span className="text-small font-semibold text-navy">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.email}
          className={field}
        />
      </label>
      <label className="grid gap-1.5">
        <span className="text-small font-semibold text-navy">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      <button type="submit" disabled={pending} className={`${buttonPrimary} ${sizeDefault} mt-2 w-full`}>
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
