"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";

import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { CityField } from "@/components/city-field";
import { Check, CircleAlert, Link2, roleIcons, Share2 } from "@/components/icons";
import { buttonPrimary, buttonSecondary, field, sizeDefault } from "@/components/styles";
import { cleanEmail, suggestEmail } from "@/lib/email-address";
import { PICK_ROLE_EVENT, roles, type Role } from "@/lib/roles";

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-small font-medium text-burgundy">
      <CircleAlert aria-hidden className="size-4 shrink-0" />
      {children}
    </p>
  );
}

// The waitlist card: the intro beside the form, then a full-width success
// state once someone joins (so two headlines never sit side by side).
export function WaitlistCard({ intro }: { intro: ReactNode }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, { status: "idle" });
  return (
    <div className="rounded-xl border border-line bg-paper p-6 shadow-[0_20px_50px_rgb(18_54_79/0.08)] md:p-12">
      {state.status === "done" ? (
        <Done email={state.email} />
      ) : (
        <div className="grid gap-10 md:grid-cols-[18rem_1fr] md:gap-14">
          <div>{intro}</div>
          <WaitlistForm state={state} action={action} pending={pending} />
        </div>
      )}
    </div>
  );
}

// Other companies' click trackers, cleared from the address bar too (the site
// doesn't use them). Keep fbclid/ttclid if Meta or TikTok ads ever need them.
const TRACKERS = ["igsh", "igshid", "fbclid", "ttclid"];

// Email box: tidies stray punctuation when you leave the field. On Submit, a
// likely misspelling pauses the form once to ask "Did you mean
// name@gmail.com?" (tap to fix); pressing Submit again keeps what they typed.
// The question appears on Submit, not when leaving the field, so the Submit
// button never jumps out from under a click.
function EmailField({
  defaultValue,
  error,
  holdRef,
}: {
  defaultValue?: string;
  error?: string;
  holdRef: React.RefObject<(() => boolean) | null>;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [held, setHeld] = useState(false);
  const shownFor = useRef<string | null>(null);
  const tipRef = useRef<HTMLButtonElement>(null);
  const tidy = (v: string) => {
    const cleaned = cleanEmail(v);
    if (cleaned !== v) setValue(cleaned);
    return cleaned;
  };
  // Called by the form on Submit: true means "wait, show the suggestion first".
  useEffect(() => {
    holdRef.current = () => {
      const input = document.getElementById("email") as HTMLInputElement | null;
      const typed = tidy(input?.value ?? value);
      if (shownFor.current === typed && held) return false; // already asked once: keep theirs
      const s = suggestEmail(typed);
      if (!s) return false;
      setSuggestion(s);
      shownFor.current = typed;
      setHeld(true);
      requestAnimationFrame(() => tipRef.current?.focus());
      return true;
    };
  });
  const describedBy = [error ? "email-error" : null, suggestion ? "email-suggestion" : null].filter(Boolean).join(" ") || undefined;
  return (
    <>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (suggestion) setSuggestion(null);
          setHeld(false);
        }}
        onBlur={(e) => tidy(e.target.value)}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        className={field}
        required
      />
      {suggestion && (
        <p id="email-suggestion" className="mt-2 text-small text-navy" aria-live="polite">
          Did you mean{" "}
          <button
            ref={tipRef}
            type="button"
            className="font-semibold break-all underline underline-offset-[3px]"
            onClick={() => {
              setValue(suggestion);
              setSuggestion(null);
              setHeld(false);
              shownFor.current = null;
            }}
          >
            {suggestion}
          </button>
          ? <span className="text-navy-muted">Tap it to fix, or press Submit again to keep yours.</span>
        </p>
      )}
    </>
  );
}

// Read the source once, from the address the visitor arrived on, then tidy
// the address bar so they see plain oncuefit.com (no ?ref=, utm_ or tracker tags).
let arrivedFrom: string | null = null;
function landingSource() {
  if (arrivedFrom !== null) return arrivedFrom;
  const url = new URL(window.location.href);
  const p = url.searchParams;
  const utm = [p.get("utm_source"), p.get("utm_campaign")].filter(Boolean).join(" / ");
  arrivedFrom = utm || p.get("ref") || (document.referrer ? new URL(document.referrer).hostname : "");
  const tags = [...p.keys()].filter((k) => k === "ref" || k.startsWith("utm_") || TRACKERS.includes(k));
  if (tags.length) {
    tags.forEach((k) => p.delete(k));
    window.history.replaceState(window.history.state, "", url.pathname + (p.size ? `?${p}` : "") + url.hash);
  }
  return arrivedFrom;
}

function WaitlistForm({
  state,
  action,
  pending,
}: {
  state: WaitlistState;
  action: (data: FormData) => void;
  pending: boolean;
}) {
  const [role, setRole] = useState<Role | "">("");
  const sourceRef = useRef<HTMLInputElement>(null);
  const holdForEmailTypo = useRef<(() => boolean) | null>(null);

  // Role cards further up the page pre-select a role here.
  useEffect(() => {
    const onPick = (e: Event) => setRole((e as CustomEvent<Role>).detail);
    window.addEventListener(PICK_ROLE_EVENT, onPick);
    // Where they came from (clean link like oncuefit.com/share, campaign link,
    // or referring site), for Eden's records.
    if (sourceRef.current) sourceRef.current.defaultValue = landingSource();
    return () => window.removeEventListener(PICK_ROLE_EVENT, onPick);
  }, []);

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
        if (holdForEmailTypo.current?.()) return; // show "Did you mean…?" first
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      {err?.message && (
        <div role="alert" className="flex items-start gap-2 rounded-md bg-sand px-4 py-3 text-small font-medium text-burgundy">
          <CircleAlert aria-hidden className="mt-px size-[18px] shrink-0" />
          {err.message}
        </div>
      )}

      <fieldset>
        <legend className="sr-only">I am…</legend>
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
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-soft text-navy peer-checked:bg-paper">
                  <Icon aria-hidden className="size-[18px]" />
                </span>
                <span className="text-small leading-snug font-semibold">{r.label}</span>
                <Check
                  aria-hidden
                  className="ml-auto hidden size-4 text-navy peer-checked:block sm:absolute sm:top-3 sm:right-3"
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
          <EmailField defaultValue={values?.email} error={err?.fields?.email} holdRef={holdForEmailTypo} />
          <FieldError id="email-error">{err?.fields?.email}</FieldError>
        </div>
        <div>
          <label htmlFor="city" className="mb-2 block text-small font-semibold">City</label>
          <CityField
            defaultCity={values?.city}
            defaultTyped={values?.cityTyped}
            error={err?.fields?.city}
            errorId="city-error"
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

      <div>
        <button type="submit" disabled={pending} className={`${buttonPrimary} ${sizeDefault}`}>
          {pending ? "Adding you…" : "Submit"}
        </button>
      </div>
      <p className="text-[0.6875rem] leading-[1.55] text-balance text-navy-muted">
        By joining, you agree to our{" "}
        <Link href="/terms" className="underline underline-offset-[3px]">
          Terms
        </Link>{" "}
        and acknowledge our{" "}
        <Link href="/privacy" className="underline underline-offset-[3px]">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

function Done({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only capability check
    setCanShare(typeof navigator.share === "function");
    headingRef.current?.focus();
  }, []);

  // Shared links say oncuefit.com/share, so those signups show as "share".
  const url = () => `${window.location.origin}/share`;

  async function share() {
    try {
      await navigator.share({
        title: "OnCue",
        text: "OnCue is the network for instructors, studios, and everyone in between. Join the waitlist:",
        url: url(),
      });
    } catch {
      /* closed the share sheet */
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(url());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div role="status" className="mx-auto flex max-w-[36rem] flex-col items-center py-4 text-center md:py-6">
      <span className="flex size-16 items-center justify-center rounded-full bg-sky-soft text-navy">
        <Check aria-hidden className="size-7" strokeWidth={2.25} />
      </span>
      <p className="eyebrow mt-6">The waitlist</p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 font-display text-[1.875rem] leading-[1.1] outline-none md:text-[2.5rem]"
      >
        You&rsquo;re on the list.
      </h2>
      <p className="mt-4 text-body-lg text-navy-muted">
        We&rsquo;ll keep you posted at <span className="font-semibold break-all text-navy">{email}</span>.
      </p>
      <p className="mt-2 text-[0.8125rem] text-navy-muted">
        We just sent you a confirmation email. If you don&rsquo;t see it, check your junk or spam folder.
      </p>

      <div className="mt-8 w-full border-t border-line pt-8">
        <p className="font-semibold">Know someone who&rsquo;d want in? Send OnCue their way.</p>
        <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
          {canShare && (
            <button type="button" onClick={share} className={`${buttonPrimary} ${sizeDefault}`}>
              <Share2 aria-hidden className="size-[18px]" />
              Share OnCue
            </button>
          )}
          <button
            type="button"
            onClick={copy}
            className={`${canShare ? buttonSecondary : buttonPrimary} ${sizeDefault}`}
          >
            {copied ? <Check aria-hidden className="size-[18px]" /> : <Link2 aria-hidden className="size-[18px]" />}
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>
      </div>
    </div>
  );
}
