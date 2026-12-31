import { CurrentYear } from "@/components/current-year";
import { LegalLinks } from "@/components/legal";
import { ProductPeek } from "@/components/product-peek";
import { RoleCard } from "@/components/role-card";
import { CONTACT_EMAIL, INSTAGRAM_URL, InstagramIcon, MailIcon, TIKTOK_URL, TikTokIcon } from "@/components/social";
import { SolutionRows } from "@/components/solution-rows";
import { buttonPrimary, buttonSecondary, sizeDefault, sizeSmall } from "@/components/styles";
import { WaitlistCard } from "@/components/waitlist-form";
import { Wordmark } from "@/components/wordmark";
import { roles } from "@/lib/roles";

// Each row: the problem people have today (red), how OnCue solves it (bold),
// and more detail when the row is opened.
const solutions = [
  {
    problem: "You can\u2019t audition for a role you never hear about",
    title: "Connect directly with studios that are hiring",
    body: "See open instructing roles and what each one requires.",
  },
  {
    problem: "A resume doesn\u2019t show how you teach",
    title: "One profile with everything studios care about",
    body: "Your availability, modalities, certifications, experience, and playlists, all in one place.",
  },
  {
    problem: "Studio hiring runs on word of mouth and Instagram DMs",
    title: "Build your instructor team, all in one place",
    body: "Discover instructors by modality, location, and experience. Reach out to candidates directly.",
  },
  {
    problem: "Instructing can feel like a solo job",
    title: "A community that gets it",
    body: "Follow instructors you love, share wins, and swap advice with people in the fitness community.",
    comingLater: true,
  },
] as const;

const page = "mx-auto w-full max-w-[70rem] px-5 md:px-10";

export default function Home() {
  return (
    <>
      <header className={`${page} flex items-center justify-between pt-8 md:pt-7`}>
        <a href="#top" aria-label="OnCue home">
          <Wordmark />
        </a>
        <div className="flex items-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OnCue on Instagram (opens in a new tab)"
            className="flex size-11 items-center justify-center rounded-full border border-navy text-navy transition-colors hover:bg-navy hover:text-ivory md:size-10"
          >
            <InstagramIcon className="size-[18px]" />
          </a>
          {/* Phones: the hero's own button is right below, so the header keeps just the icon. */}
          <a href="#join" className={`${buttonPrimary} ${sizeSmall} max-md:hidden`}>
            Join the waitlist
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className={`${page} grid items-center gap-12 pt-14 pb-16 md:grid-cols-[1fr_22rem] md:gap-16 md:pt-20 md:pb-24`}>
          <div>
            <p className="eyebrow">Coming soon</p>
            <h1 className="mt-4 font-display text-[2.375rem] leading-[1.05] md:text-[3.25rem] md:leading-[1.02]">
              For the people behind fitness.
            </h1>
            <p className="mt-5 max-w-[32rem] text-body-lg text-navy-muted">
              The network for instructors, studios, and everyone in between.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#join" className={`${buttonPrimary} ${sizeDefault}`}>
                Join the waitlist
              </a>
              <a href="#how" className={`${buttonSecondary} ${sizeDefault}`}>
                See how it works
              </a>
            </div>
          </div>
          <ProductPeek />
        </section>

        {/* Three ways to use OnCue */}
        <section className="bg-navy">
          <div className={`${page} py-16 md:py-24`}>
            <h2 className="text-eyebrow font-semibold tracking-[0.14em] text-sky-soft uppercase">How will you use OnCue?</h2>
            <div className="mt-5 grid gap-3.5 md:grid-cols-3">
              {roles.map((r) => (
                <RoleCard key={r.value} role={r} />
              ))}
            </div>
          </div>
        </section>

        {/* How OnCue solves it */}
        <section id="how" className="pt-16 md:pb-16">
          <div className={page}>
            <h2 className="font-display text-[2.375rem] leading-[1.08] md:text-[3rem] md:leading-[1.05]">
              Making careers in fitness
              <br className="md:hidden" /> as inclusive as fitness itself.
            </h2>
            <div className="mt-10">
              <SolutionRows items={solutions} />
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="join" className="bg-navy">
          <div className={`${page} py-16 md:py-24`}>
            <WaitlistCard
              intro={
                <>
                  <h2 className="font-display text-[1.875rem] leading-[1.1] text-balance md:text-[2.25rem]">
                    Join us early
                  </h2>
                  <p className="mt-3 text-[0.875rem] text-pretty text-navy-muted">Be the first to know when OnCue launches.</p>
                </>
              }
            />
          </div>
        </section>
      </main>

      <footer className={page}>
        <div className="flex flex-col gap-4 border-t border-line py-8 text-small text-navy-muted md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-6">
          <Wordmark className="h-7 self-start md:self-auto" />
          <ul className="flex flex-wrap items-center gap-x-5">
            {[
              { href: INSTAGRAM_URL, Icon: InstagramIcon, label: "@oncue.fit", name: "Instagram" },
              { href: TIKTOK_URL, Icon: TikTokIcon, label: "@oncue.fit", name: "TikTok" },
              { href: `mailto:${CONTACT_EMAIL}`, Icon: MailIcon, label: CONTACT_EMAIL, name: "Email" },
            ].map(({ href, Icon, label, name }) => (
              <li key={name}>
                <a
                  href={href}
                  // Social profiles open in a new tab so the waitlist stays open; email opens the mail app.
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-semibold text-navy hover:underline hover:underline-offset-4"
                >
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{name}: </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 md:w-full md:flex-row-reverse md:items-center md:justify-between md:gap-5">
            <LegalLinks />
            <p className="text-[0.8125rem]">
              © <CurrentYear /> ONCUE FIT LLC. For the people behind fitness.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
