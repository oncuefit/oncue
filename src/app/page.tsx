import { BriefcaseIcon, ChatIcon, IdIcon, PinIcon } from "@/components/icons";
import { ProductPeek } from "@/components/product-peek";
import { RoleCard } from "@/components/role-card";
import { buttonPrimary, buttonSecondary, sizeDefault, sizeSmall } from "@/components/styles";
import { WaitlistForm } from "@/components/waitlist-form";
import { Wordmark } from "@/components/wordmark";
import { roles } from "@/lib/roles";

const features = [
  {
    icon: IdIcon,
    title: "A profile that does the talking",
    body: "Your formats, certifications, experience and links in one professional profile, instead of a résumé nobody reads.",
  },
  {
    icon: PinIcon,
    title: "Get found by studios nearby",
    body: "Studios search by format, area and experience, so the right ones come to you.",
  },
  {
    icon: BriefcaseIcon,
    title: "Hiring without the group chats",
    body: "Studios post openings, save candidates and track every conversation in one place.",
  },
  {
    icon: ChatIcon,
    title: "A community that gets it",
    body: "Follow instructors you admire, share wins and swap advice with people who teach.",
  },
];

const page = "mx-auto w-full max-w-[70rem] px-5 md:px-10";

export default function Home() {
  return (
    <>
      <header className={`${page} flex items-center justify-between pt-8 md:pt-7`}>
        <a href="#top" aria-label="OnCue home">
          <Wordmark />
        </a>
        <a href="#join" className={`${buttonPrimary} ${sizeSmall}`}>
          Join the waitlist
        </a>
      </header>

      <main id="top">
        {/* Hero */}
        <section className={`${page} grid items-center gap-12 pt-14 pb-16 md:grid-cols-[1fr_22rem] md:gap-16 md:pt-20 md:pb-24`}>
          <div>
            <p className="eyebrow">Coming soon · For fitness instructors &amp; studios</p>
            <h1 className="mt-4 font-display text-display md:text-[4.25rem] md:leading-[0.98]">
              Where fitness instructors and studios connect, <em>OnCue.</em>
            </h1>
            <p className="mt-5 max-w-[32rem] text-body-lg text-navy-muted">
              The professional home for your teaching career. Join the waitlist and be first in when we open in your city.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#join" className={`${buttonPrimary} ${sizeDefault}`}>
                Join the waitlist
              </a>
              <a href="#how" className={`${buttonSecondary} ${sizeDefault}`}>
                See what&rsquo;s coming
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <ProductPeek />
          </div>
        </section>

        {/* Three ways to use OnCue */}
        <section className={`${page} border-t border-line pt-10 pb-16 md:pt-12 md:pb-24`}>
          <h2 className="eyebrow">How will you use OnCue?</h2>
          <div className="mt-5 grid gap-3.5 md:grid-cols-3">
            {roles.map((r) => (
              <RoleCard key={r.value} role={r} />
            ))}
          </div>
        </section>

        {/* What's coming */}
        <section id="how" className="bg-paper py-16 md:py-24">
          <div className={page}>
            <p className="eyebrow">What&rsquo;s coming</p>
            <h2 className="mt-3 max-w-[38rem] font-display text-h1 md:text-[3rem] md:leading-[1.05]">
              Your whole teaching career, <em>in one place.</em>
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-14">
              {features.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-sky-soft text-navy">
                    <Icon />
                  </span>
                  <div>
                    <h3 className="text-h3 font-semibold">{title}</h3>
                    <p className="mt-1.5 text-navy-muted">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="join" className={`${page} py-16 md:py-24`}>
          <div className="grid gap-10 rounded-xl border border-line bg-paper p-6 shadow-[0_20px_50px_rgb(18_54_79/0.08)] md:grid-cols-[18rem_1fr] md:gap-14 md:p-12">
            <div>
              <p className="eyebrow">The waitlist</p>
              <h2 className="mt-3 font-display text-h1 md:text-[2.75rem]">
                Be first in when we <em>open.</em>
              </h2>
              <p className="mt-4 text-navy-muted">
                We&rsquo;re opening city by city. Tell us who you are and where you teach, and we&rsquo;ll invite you as soon as
                OnCue is live near you.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <footer className={`${page} flex flex-col gap-3 border-t border-line py-8 text-small text-navy-muted sm:flex-row sm:items-center sm:justify-between`}>
        <Wordmark className="text-[1.375rem]" />
        <p>© {new Date().getFullYear()} OnCue. The career network for fitness instructors and studios.</p>
      </footer>
    </>
  );
}
