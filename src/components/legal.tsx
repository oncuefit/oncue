import Link from "next/link";
import type { ReactNode } from "react";

import { CurrentYear } from "@/components/current-year";
import { Wordmark } from "@/components/wordmark";

export const CONTACT = "founders@oncuefit.com";

const linkMuted = "inline-flex min-h-11 items-center text-[0.8125rem] text-navy-muted underline underline-offset-[3px]";

// Footer links to the legal pages.
export function LegalLinks({ only }: { only?: "privacy" | "terms" }) {
  return (
    <div className="flex gap-6 md:gap-5">
      {only !== "terms" && (
        <Link href="/privacy" className={linkMuted}>
          Privacy Policy
        </Link>
      )}
      {only !== "privacy" && (
        <Link href="/terms" className={linkMuted}>
          Terms
        </Link>
      )}
    </div>
  );
}

// Bold lead-in for list items, in navy against the muted body text.
export function Lead({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-navy">{children}</strong>;
}

export function Mail() {
  return (
    <a href={`mailto:${CONTACT}`} className="font-semibold text-navy underline underline-offset-[3px]">
      {CONTACT}
    </a>
  );
}

// Shared layout for the Privacy Policy and Terms pages.
export function LegalPage({
  title,
  intro,
  other,
  children,
}: {
  title: string;
  intro: ReactNode;
  other: "privacy" | "terms";
  children: ReactNode;
}) {
  return (
    <div className="leading-[1.65]">
      <header className="mx-auto flex w-full max-w-[70rem] items-center justify-between gap-5 px-5 pt-7">
        <Link href="/" aria-label="OnCue home" className="inline-flex min-h-11 items-center">
          <Wordmark />
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center text-[0.875rem] font-semibold text-navy">
          Back to home
        </Link>
      </header>
      <main className="mx-auto w-full max-w-[45rem] px-5 pt-[72px] pb-24">
        <h1 className="font-display text-[3rem] leading-[1.05]">{title}</h1>
        <p className="mt-3.5 text-[0.875rem] font-semibold text-navy-muted">Effective January 1, 2027</p>
        <p className="mt-7 text-[1.125rem] leading-[1.6]">{intro}</p>
        {children}
      </main>
      <footer className="mx-auto w-full max-w-[70rem] px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line py-6 text-navy-muted">
          <p className="text-[0.8125rem]">
            © <CurrentYear /> ONCUE FIT LLC. For the people behind fitness.
          </p>
          <LegalLinks only={other} />
        </div>
      </footer>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-11">
      <h2 className="text-[1.25rem] leading-[1.3] font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Bullets({ children }: { children: ReactNode }) {
  return <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-navy-muted">{children}</ul>;
}

export function Para({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-navy-muted">{children}</p>;
}
