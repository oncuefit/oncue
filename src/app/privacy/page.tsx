import type { Metadata } from "next";

import { Bullets, Lead, LegalPage, Mail, Para, Section } from "@/components/legal";

export const metadata: Metadata = { title: "Privacy Policy · OnCue" };

// Text from the "OnCue landing page review v3" design (Privacy board), Dec 2026.
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      other="terms"
      intro={
        <>
          OnCue Fit LLC (&ldquo;OnCue,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) runs oncuefit.com. This policy explains
          what we collect when you visit the site or join our waitlist, and what we do with it.
        </>
      }
    >
      <Section title="What we collect">
        <Bullets>
          <li>
            <Lead>What you give us:</Lead> whether you&rsquo;re an aspiring instructor, an instructor or a studio; your
            email address; and your city, both as you typed it and as you selected it.
          </li>
          <li>
            <Lead>How you found us:</Lead> the website or campaign link that brought you here, which is sent with your
            signup.
          </li>
          <li>
            <Lead>Messages:</Lead> anything you send us by email.
          </li>
          <li>
            <Lead>Technical data:</Lead> our hosting provider may log standard information such as IP address, browser
            type and time of visit.
          </li>
        </Bullets>
        <Para>
          Our form also has a hidden field used only to catch spam bots. Please don&rsquo;t send us sensitive
          information, such as government ID or payment details.
        </Para>
      </Section>
      <Section title="How we use it">
        <Para>
          We use this information to manage the waitlist, email you about OnCue&rsquo;s launch, events and updates,
          understand where interest is coming from, plan the service, answer you, prevent spam and abuse, and meet legal
          obligations.
        </Para>
      </Section>
      <Section title="Who we share it with">
        <Bullets>
          <li>
            <Lead>Service providers</Lead> that help us run the site and waitlist: Vercel (website hosting), Supabase
            (signup storage), Resend (sending emails) and Google Workspace (our email inbox).
          </li>
          <li>
            <Lead>Authorities or others</Lead>, when the law requires it or to protect people&rsquo;s rights and safety.
          </li>
          <li>
            <Lead>A successor</Lead>, if OnCue is involved in a merger, financing or sale. Your information would stay
            subject to this policy unless we tell you otherwise.
          </li>
        </Bullets>
        <Para>
          We don&rsquo;t sell your personal information or share it for targeted advertising. We won&rsquo;t give your
          waitlist details to studios or instructors without your permission.
        </Para>
      </Section>
      <Section title="Cookies and tracking">
        <Para>
          Our site doesn&rsquo;t use advertising or cross-site tracking cookies, and we don&rsquo;t let third parties
          track you across other sites through ours. Because we don&rsquo;t track you across sites, we don&rsquo;t
          respond differently to &ldquo;Do Not Track&rdquo; signals. Instagram and TikTok have their own policies, which
          apply if you follow our links to them.
        </Para>
      </Section>
      <Section title="How long we keep it">
        <Para>
          We keep waitlist information until you ask us to delete it, or until 24 months after you join if you
          haven&rsquo;t become an OnCue user, whichever comes first. If you unsubscribe, we keep your email address on a
          do-not-email list so we can honor your choice.
        </Para>
      </Section>
      <Section title="Your choices">
        <Bullets>
          <li>
            <Lead>Unsubscribe</Lead> by following the instructions in any marketing email, or by emailing <Mail />.
          </li>
          <li>
            <Lead>See, correct or delete</Lead> your information by emailing <Mail />. We may ask you to confirm the
            request from the email address you signed up with.
          </li>
        </Bullets>
        <Para>
          Depending on where you live, you may have other rights under local law, and we&rsquo;ll honor those that apply.
        </Para>
      </Section>
      <Section title="Security">
        <Para>
          We use reasonable safeguards to protect your information. No system is completely secure, so we can&rsquo;t
          guarantee it.
        </Para>
      </Section>
      <Section title="Age">
        <Para>
          The waitlist is for people 18 and older. We don&rsquo;t knowingly collect information from children under 13.
          If you think a child has signed up, email us and we&rsquo;ll delete the information.
        </Para>
      </Section>
      <Section title="Visitors outside the US">
        <Para>OnCue is based in the United States, and information you give us is processed there.</Para>
      </Section>
      <Section title="Changes">
        <Para>
          We&rsquo;ll post any changes here and update the effective date. If a change is significant, we&rsquo;ll also
          email people on the waitlist before it takes effect.
        </Para>
      </Section>
      <Section title="Contact">
        <Para>
          OnCue Fit LLC, <Mail />
        </Para>
      </Section>
    </LegalPage>
  );
}
