import { ProductPeek } from "@/components/product-peek";
import { Reveal } from "@/components/reveal";
import { RoleCard } from "@/components/role-card";
import { buttonPrimary, buttonSecondary, sizeDefault, sizeSmall } from "@/components/styles";
import { WaitlistCard } from "@/components/waitlist-form";
import { Wordmark } from "@/components/wordmark";
import { roles } from "@/lib/roles";

// The problem people have today, then how OnCue solves it.
const solutions = [
  {
    problem: "A r\u00e9sum\u00e9 can\u2019t show how you teach.",
    title: "A profile built for instructors.",
    body: "Your formats, certifications, experience and class links in one place, so studios see what you bring to the room.",
  },
  {
    problem: "Breaking in is hard when no one knows you yet.",
    title: "A clear path to your first class.",
    body: "Build your profile while you train, see which studios hire new instructors, and know exactly what they\u2019re looking for.",
  },
  {
    problem: "Great instructors get missed by studios nearby.",
    title: "Get found by the right studios.",
    body: "Studios search by modality, location and experience, so opportunities that match your goals come to you.",
  },
  {
    problem: "Hiring happens in DMs, group chats and word of mouth.",
    title: "Hiring made simple.",
    body: "Studios find instructors who fit their classes and handle hiring from first message to first class.",
  },
  {
    problem: "Teaching can feel like a solo job.",
    title: "A community that gets it.",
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
            <p className="eyebrow">Coming soon</p>
            <h1 className="mt-4 font-display text-display md:text-[4rem] md:leading-[1]">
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
        <section className={`${page} border-t border-line pt-10 pb-16 md:pt-12 md:pb-24`}>
          <h2 className="eyebrow">How will you use OnCue?</h2>
          <div className="mt-5 grid gap-3.5 md:grid-cols-3">
            {roles.map((r) => (
              <RoleCard key={r.value} role={r} />
            ))}
          </div>
        </section>

        {/* How OnCue solves it */}
        <section id="how" className="bg-paper py-16 md:py-24">
          <div className={page}>
            <p className="eyebrow">How OnCue helps</p>
            <h2 className="mt-3 max-w-[40rem] font-display text-h1 md:text-[3rem] md:leading-[1.05]">
              Fitness careers run on who you know. We&rsquo;re changing that.
            </h2>
            <div className="mt-12 flex flex-col gap-9 md:mt-16 md:gap-11">
              {solutions.map(({ problem, title, body }, i) => (
                <Reveal key={title}>
                  <div className="group grid gap-3 md:grid-cols-[1fr_1fr] md:gap-16">
                    <p className="font-display text-[1.75rem] leading-[1.15] text-balance text-navy-muted transition-colors duration-500 group-hover:text-navy md:text-[2.25rem]">
                      {problem}
                    </p>
                    <p className="text-body-lg text-navy-muted md:pt-2">
                      <span className="font-semibold text-navy">{title}</span> {body}
                    </p>
                  </div>
                  {i < solutions.length - 1 && <div aria-hidden className="mt-9 h-px w-12 bg-sky md:mt-11" />}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="join" className={`${page} py-16 md:py-24`}>
          <WaitlistCard
            intro={
              <>
                <p className="eyebrow">The waitlist</p>
                <h2 className="mt-3 font-display text-h1 text-balance md:text-[2.75rem] md:leading-[1.05]">
                  Be one of the first.
                </h2>
              </>
            }
          />
        </section>
      </main>

      <footer className={`${page} flex flex-col gap-3 border-t border-line py-8 text-small text-navy-muted sm:flex-row sm:items-center sm:justify-between`}>
        <Wordmark className="text-[1.375rem]" />
        <p>© {new Date().getFullYear()} OnCue. For the people behind fitness.</p>
      </footer>
    </>
  );
}
