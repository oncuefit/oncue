import Link from "next/link";
import type { Metadata } from "next";

import { Lead, LegalPage, Mail } from "@/components/legal";

export const metadata: Metadata = { title: "Waitlist Terms · OnCue" };

const link = "font-semibold text-navy underline underline-offset-[3px]";

// Text from the "OnCue landing page review v3" design (Terms board), Dec 2026.
export default function Terms() {
  return (
    <LegalPage
      title="Waitlist Terms"
      other="privacy"
      intro={
        <>
          These terms are an agreement between you and OnCue Fit LLC (&ldquo;OnCue,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us&rdquo;). They cover oncuefit.com and our waitlist. By joining the waitlist, you agree to them. The
          full OnCue service will have its own terms.
        </>
      }
    >
      <ol className="mt-9 flex list-decimal flex-col gap-5 pl-7 text-navy-muted">
        <li>
          <Lead>Who can join.</Lead> You must be at least 18. If you join for a studio, you confirm that you&rsquo;re
          allowed to act for it.
        </li>
        <li>
          <Lead>What joining means.</Lead> Joining is free and tells us you&rsquo;re interested. It doesn&rsquo;t create
          an OnCue account or guarantee access, early access, timing, pricing or features.
        </li>
        <li>
          <Lead>No promise of work or hires.</Lead> OnCue hasn&rsquo;t launched. Joining isn&rsquo;t a job application,
          and we don&rsquo;t promise interviews, auditions, jobs, candidates or hires. We aren&rsquo;t the employer of
          anyone on the waitlist.
        </li>
        <li>
          <Lead>Samples.</Lead> Profiles, postings, messages and match counts on the site are illustrations. Features may
          change before launch.
        </li>
        <li>
          <Lead>Your information.</Lead> Give us accurate information, and sign up only yourself or a studio you
          represent. Our{" "}
          <Link href="/privacy" className={link}>
            Privacy Policy
          </Link>{" "}
          explains how we use it.
        </li>
        <li>
          <Lead>Emails.</Lead> We&rsquo;ll email you about OnCue&rsquo;s launch, events and updates. You can unsubscribe
          at any time.
        </li>
        <li>
          <Lead>Fair use.</Lead> Don&rsquo;t submit false or automated signups, scrape the site, interfere with it, or
          use it unlawfully. We may remove signups that break these terms.
        </li>
        <li>
          <Lead>Our content.</Lead> The site&rsquo;s name, logo, text and design belong to OnCue or its licensors. You may
          not use them without permission, except to share a link to the site.
        </li>
        <li>
          <Lead>Feedback.</Lead> If you send us ideas, we may use them without owing you anything.
        </li>
        <li>
          <Lead>No warranties.</Lead> The site and waitlist are provided &ldquo;as is&rdquo; and &ldquo;as
          available,&rdquo; without warranties of any kind, to the extent the law allows.
        </li>
        <li>
          <Lead>Limit of liability.</Lead> To the extent the law allows, OnCue isn&rsquo;t liable for indirect,
          incidental, special or consequential damages, and our total liability relating to the site or waitlist is
          limited to $100. Nothing here limits liability that can&rsquo;t legally be limited.
        </li>
        <li>
          <Lead>Leaving.</Lead> You can leave the waitlist at any time by emailing <Mail />. We may change or close the
          waitlist.
        </li>
        <li>
          <Lead>Governing law.</Lead> New York law governs these terms, without regard to conflict-of-law rules.
          Disputes will be heard in the state or federal courts in New York County, New York, unless the law gives you
          the right to bring them elsewhere.
        </li>
        <li>
          <Lead>Changes.</Lead> We&rsquo;ll post updates here with a new effective date and email you about significant
          ones. Updates apply from then on, not to earlier events.
        </li>
        <li>
          <Lead>Contact.</Lead> OnCue Fit LLC, <Mail />
        </li>
      </ol>
    </LegalPage>
  );
}
