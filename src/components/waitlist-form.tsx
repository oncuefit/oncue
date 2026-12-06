"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";

import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { AlertIcon, CheckIcon, roleIcons } from "@/components/icons";
import { buttonPrimary, buttonSecondary, field, sizeDefault, sizeSmall } from "@/components/styles";
import { PICK_ROLE_EVENT, roles, type Role } from "@/lib/roles";

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-small font-medium text-navy">
      <AlertIcon width={16} height={16} />
      {children}
    </p>
  );
}

export function WaitlistForm() {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });
  const [role, setRole] = useState<Role | "">("");
  const sourceRef = useRef<HTMLInputElement>(null);

  // Role cards further up the page pre-select a role here.
  useEffect(() => {
    const onPick = (e: Event) => setRole((e as CustomEvent<Role>).detail);
    window.addEventListener(PICK_ROLE_EVENT, onPick);
    const params = new URLSearchParams(window.location.search);
    const utm = [params.get("utm_source"), params.get("utm_campaign")].filter(Boolean).join(" / ");
    // Where they came from (campaign link or referring site), for Eden's records.
    if (sourceRef.current)
      sourceRef.current.defaultValue =
        utm || params.get("ref") || (document.referrer ? new URL(document.referrer).hostname : "");
    return () => window.removeEventListener(PICK_ROLE_EVENT, onPick);
  }, []);

  if (state.status === "done") return <Done city={state.city} />;

  const err = state.status === "error" ? state : null;
  const values = err?.values;

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      // Submit without React's automatic form reset, so a fix-the-typo retry
      // keeps everything the person already chose.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {err?.message && (
        <div role="alert" className="flex items-start gap-2 rounded-md bg-sand px-4 py-3 text-small font-medium text-navy">
          <AlertIcon width={18} height={18} className="mt-px shrink-0" />
          {err.message}
        </div>
      )}

      <fieldset>
        <legend className="mb-3 text-small font-semibold">I am…</legend>
        <div className="grid gap-2.5 sm:grid-cols-3" aria-describedby={err?.fields?.role ? "role-error" : undefined}>
          {roles.map((r) => {
            const Icon = roleIcons[r.value];
            return (
              <label
                key={r.value}
                className="relative flex cursor-pointer items-center gap-3 rounded-md border border-line bg-paper px-3.5 py-3 transition-colors hover:border-navy-control has-checked:border-navy has-checked:bg-sky-soft has-focus-visible:shadow-[0_0_0_3px_var(--oc-sky-soft)] sm:flex-col sm:items-start sm:gap-2.5"
              >
                <input
                  type="radio"
                  name="role"
                  value={r.value}
                  checked={role === r.value}
                  onChange={() => setRole(r.value)}
                  className="peer sr-only"
                  required
                />
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-sky-soft text-navy peer-checked:bg-paper">
                  <Icon />
                </span>
                <span className="text-small leading-snug font-semibold">{r.label}</span>
                <CheckIcon
                  width={16}
                  height={16}
                  className="ml-auto hidden text-navy peer-checked:block sm:absolute sm:top-3 sm:right-3"
                />
              </label>
            );
          })}
        </div>
        <FieldError id="role-error">{err?.fields?.role}</FieldError>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-small font-semibold">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            defaultValue={values?.email}
            aria-invalid={!!err?.fields?.email || undefined}
            aria-describedby={err?.fields?.email ? "email-error" : undefined}
            className={field}
            required
          />
          <FieldError id="email-error">{err?.fields?.email}</FieldError>
        </div>
        <div>
          <label htmlFor="city" className="mb-2 block text-small font-semibold">City</label>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Brooklyn, NY"
            defaultValue={values?.city}
            aria-invalid={!!err?.fields?.city || undefined}
            aria-describedby={err?.fields?.city ? "city-error" : undefined}
            className={field}
            required
          />
          <FieldError id="city-error">{err?.fields?.city}</FieldError>
        </div>
      </div>

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={sourceRef} type="hidden" name="source" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button type="submit" disabled={pending} className={`${buttonPrimary} ${sizeDefault}`}>
          {pending ? "Adding you…" : "Join the waitlist"}
        </button>
        <p className="text-small text-navy-muted">One email when OnCue opens near you. No spam.</p>
      </div>
    </form>
  );
}

function Done({ city }: { city: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin;
    const data = { title: "OnCue", text: "The career network for fitness instructors and studios. Join the waitlist:", url };
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
        /* closed the share sheet */
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }

  return (
    <div role="status" className="flex flex-col items-start gap-4 py-2">
      <span className="flex size-12 items-center justify-center rounded-full bg-sky-soft text-navy">
        <CheckIcon width={22} height={22} />
      </span>
      <h3 className="font-display text-h1">You&rsquo;re on the list.</h3>
      <p className="max-w-[34rem] text-body-lg text-navy-muted">
        We&rsquo;ll email you as soon as OnCue opens{city ? ` in ${city}` : ""}. Know an instructor or studio who&rsquo;d want in?
      </p>
      <button type="button" onClick={share} className={`${buttonSecondary} ${sizeSmall}`}>
        {copied ? "Link copied" : "Share OnCue"}
      </button>
    </div>
  );
}
