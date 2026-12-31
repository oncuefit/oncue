"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { Bookmark, Check, Search, Sprout } from "@/components/icons";

// A peek at the product where a photo would go: four cards drawn as in the
// app (profile, an opening, studio search, messages). People move through it
// themselves: swipe on phones, swipe on a trackpad, the dots, or the arrow
// keys. One gesture always moves exactly one card.
// Every card is the same size (308px tall), whatever is on it. Each reads like
// a phone screen part-way scrolled: content runs past the bottom edge, is cut
// off there and fades out (see Fade). That cut-off is intentional.
const card = "relative h-[308px] overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]";
const chip = "rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold";
const lookingFor = "mt-[13px] border-t border-line pt-[9px] text-[0.6875rem] font-semibold tracking-[0.1em] text-navy-muted uppercase";

// Fades a card's last lines into the card, as if the screen keeps scrolling.
function Fade({ tall = false }: { tall?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-b from-paper/0 to-paper ${tall ? "h-11" : "h-7"}`}
    />
  );
}

// Headshots live in /public/peek. Leave a photo as null to show initials.
const people = {
  sam: { name: "Sam Felder", initials: "SF", photo: "/peek/sam-felder.jpg" as string | null },
  eli: { name: "Eli Brandt", initials: "EB", photo: null as string | null },
  grace: { name: "Grace Alwan", initials: "GA", photo: "/peek/grace-alwan.jpg" as string | null },
  molly: { name: "Molly Mook", initials: "MM", photo: "/peek/molly-mook.jpg" as string | null },
  laison: { name: "Laison Dunnavant", initials: "LD", photo: "/peek/laison-dunnavant.jpg" as string | null },
  madison: { name: "Madison Love", initials: "ML", photo: null as string | null },
};

function Face({ person, className }: { person: (typeof people)[keyof typeof people]; className: string }) {
  return person.photo ? (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static headshot in a mock card
    <img src={person.photo} alt="" className={`${className} bg-sky-soft object-cover`} />
  ) : (
    <span className={`${className} flex items-center justify-center bg-sky-soft text-navy-muted`}>{person.initials}</span>
  );
}

// Made-up studio logos for the mock cards.
function FlowYogaLogo() {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#6f8566]">
      <svg aria-hidden viewBox="0 0 36 36" className="size-9" fill="none" stroke="#f3f0e9" strokeWidth={1.8} strokeLinecap="round">
        <path d="M7 15 C11 11.5,15 11.5,19 15 S27 18.5,29 15" />
        <path d="M7 20 C11 16.5,15 16.5,19 20 S27 23.5,29 20" />
        <path d="M7 25 C11 21.5,15 21.5,19 25 S27 28.5,29 25" opacity={0.6} />
      </svg>
    </span>
  );
}

function NavlPilatesLogo() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-[11px] bg-[#b8674a]">
      <svg role="img" aria-label="NAVL Pilates logo" viewBox="0 0 36 36" className="size-8" fill="none" stroke="#f6ede4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 28.5 V17.25 A7.5 7.5 0 0 1 25.5 17.25 V28.5" strokeWidth={2} />
        <path d="M14.25 28.5 V18 L21.75 28.5 V18" strokeWidth={1.6} />
      </svg>
    </span>
  );
}

const slides: { label: string; badge: string; card: ReactNode }[] = [
  {
    label: "Your profile",
    badge: "Message candidate",
    card: (
      <div className={card}>
        <div className="h-10 bg-[linear-gradient(135deg,var(--oc-navy),var(--oc-navy-muted))]" />
        <div className="px-[1.125rem] pb-3.5">
          <Face person={people.sam} className="-mt-8 size-16 rounded-full border-4 border-paper text-[1.25rem]" />
          <div className="mt-1.5 font-display text-[1.625rem] leading-none">Sam Felder</div>
          <div className="mt-1 flex items-center gap-3.5 text-[0.75rem]">
            <span className="text-navy-muted">New York, NY</span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="size-[7px] rounded-full bg-sky" />
              Ready to teach
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Strength training", "HIIT", "Boxing", "Spin"].map((m) => (
              <span key={m} className={chip}>
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.6875rem] font-semibold">
              <Check className="size-3" />
              NSCA CPT
            </span>
          </div>
          <div className="mt-[11px] flex gap-6 border-t border-line pt-[5px]">
            {[
              ["3+", "years"],
              ["Part-time", "availability"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-[0.9375rem] font-bold">{n}</div>
                <div className="text-[0.6875rem] text-navy-muted">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 text-[0.75rem] leading-[1.4] font-semibold">About Sam</div>
          <p className="mt-0.5 text-[0.75rem] leading-[1.45] text-navy-muted">
            Spin was my first love as an instructor, and I quickly became hooked on leading strength &amp; boxing
            modalities. I blend intensity, encouragement, and fun, whether we&rsquo;re on a bike, on a bag, or picking up
            a pair of weights. Expect playlists that keep you coming back for more.
          </p>
        </div>
        <Fade />
      </div>
    ),
  },
  {
    label: "Openings for instructors",
    badge: "Apply to teach",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5">
          <FlowYogaLogo />
          <div>
            <div className="text-[0.75rem] text-navy-muted">Flow Yoga Collective</div>
            <div className="font-display text-[1.375rem] leading-none">Vinyasa Instructor</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-0.5 text-[0.6875rem] font-semibold text-ivory">
            <Sprout className="size-3" /> New instructors welcome
          </span>
          <span className={chip}>Yoga</span>
          <span className={chip}>Part-time</span>
        </div>
        <div className={lookingFor}>Looking for</div>
        <ul className="mt-1.5 flex flex-col gap-2 text-[0.8125rem] leading-[1.45]">
          {[
            "RYT-200 complete or in progress",
            "Minimum 2 classes / week",
            "Permanent schedule spot within 2 months",
            "Availability in February for in-person instructor training",
          ].map((r) => (
            <li key={r} className="flex items-center gap-2">
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-sky-soft">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              {r}
            </li>
          ))}
        </ul>
        <Fade tall />
      </div>
    ),
  },
  {
    label: "Studio search",
    badge: "32 instructors match",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-[0.75rem] text-navy-muted">
          <Search className="size-3.5" /> Find instructors
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {["Spin", "Brooklyn", "0+ years", "Ready to teach"].map((f) => (
            <span key={f} className="rounded-full bg-sky-soft px-[7px] py-0.5 text-[0.625rem] font-semibold whitespace-nowrap">
              {f}
            </span>
          ))}
        </div>
        {/* Five rows: only the top of the last shows before the card cuts off. */}
        <ul className="mt-1.5 divide-y divide-line">
          {(
            [
              [people.eli, "Spin · New", true],
              [people.grace, "Spin · 1 yr", true],
              [people.molly, "Spin · 3 yrs", true],
              [people.laison, "Spin · 10+ yrs", true],
              [people.madison, "Spin · 1 yr", false],
            ] as const
          ).map(([p, d, saved]) => (
            <li key={p.name} className="flex items-center gap-2.5 py-[5px]">
              <Face person={p} className="size-8 shrink-0 rounded-full text-[0.5rem]" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[0.8125rem] font-semibold">{p.name}</div>
                <div className="text-[0.6875rem] text-navy-muted">{d}</div>
              </div>
              <span className="rounded-full border border-navy px-2.5 py-0.5 text-[0.6875rem] font-semibold">View</span>
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                  saved ? "bg-burgundy text-paper" : "border border-burgundy bg-paper text-burgundy"
                }`}
              >
                <Bookmark className="size-3" strokeWidth={2.5} />
              </span>
            </li>
          ))}
        </ul>
        <Fade />
      </div>
    ),
  },
  {
    label: "Messages",
    badge: "New message from a studio",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5 border-b border-line pb-3">
          <NavlPilatesLogo />
          <div className="text-[0.8125rem] font-semibold">NAVL Pilates</div>
        </div>
        {/* A window onto the thread: the first message tucks just under the
            name bar and the last runs off the bottom, as if it continues. */}
        <div className="h-[245px] overflow-hidden">
          <div className="-mt-1.5 flex flex-col gap-2 text-[0.8125rem] leading-[1.375]">
          <p className="max-w-[88%] shrink-0 rounded-2xl rounded-bl-md bg-sand px-3 py-2">
            Hi Ellie! We&rsquo;re looking for an instructor to take over a weekday morning slot and will be holding
            auditions next week. Are you interested?
          </p>
          <p className="ml-auto max-w-[80%] shrink-0 rounded-2xl rounded-br-md bg-navy px-3 py-2 text-ivory">
            I&rsquo;d love to! I&rsquo;ll apply on your studio&rsquo;s profile.
          </p>
          <p className="max-w-[88%] shrink-0 rounded-2xl rounded-bl-md bg-sand px-3 py-2">
            Perfect! You&rsquo;ll see all the info on our posting, but it&rsquo;s at our Flatiron location on Wed,
            Jan 6 at 7pm. Please prepare a 10 min mat flow, incorporating the Series of Five and at least one prop,
            using your own playlist.
          </p>
          </div>
        </div>
        <Fade />
      </div>
    ),
  },
];

const ease = "ease-[cubic-bezier(0.65,0,0.35,1)]";

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProductPeek() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // The card we're heading to, so a quick second gesture builds on the first
  // even while the first glide is still under way.
  const target = useRef(0);

  const goTo = useCallback((i: number) => {
    const el = scroller.current;
    if (!el) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    target.current = next;
    setActive(next);
    el.scrollTo({ left: next * el.clientWidth, behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);

  // Trackpads (and shift + mouse wheel): one swipe = one card. A swipe ends
  // in a long tail of "momentum" wheel events; those are ignored until the
  // fingers start a new swipe (a pause, or the deltas rising again).
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let lastAt = 0;
    let lastSize = 0;
    let movedAt = -Infinity;
    let used = false;
    function onWheel(e: WheelEvent) {
      const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return; // up/down scrolls the page
      e.preventDefault();
      const now = performance.now();
      const size = Math.abs(dx);
      const fresh = now - lastAt > 160 || (now - movedAt > 350 && size > 12 && size > lastSize * 1.6);
      lastAt = now;
      lastSize = size;
      if (fresh) used = false;
      if (used || size < 4) return;
      used = true;
      movedAt = now;
      goTo(target.current + (dx > 0 ? 1 : -1));
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goTo]);

  // Finger swipes are native scroll-snap; follow along for the dots.
  const settle = useRef<number | undefined>(undefined);
  function onScroll() {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      target.current = i;
      setActive(i);
    }, 120);
  }

  // Keep the current card in place when the window (and card width) changes.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      el.scrollTo({ left: target.current * el.clientWidth, behavior: "auto" });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div className="relative rounded-[1.5rem] bg-sky-soft">
        <div
          ref={scroller}
          onScroll={onScroll}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(target.current + (e.key === "ArrowRight" ? 1 : -1));
            }
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="A look at OnCue. Use the arrow keys to move between cards."
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[1.5rem] [scrollbar-width:none] focus-visible:outline-offset-4 motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((s, i) => (
            <div
              key={s.label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
              className="h-[376px] w-full shrink-0 snap-start px-7 pt-7 [scroll-snap-stop:always]"
            >
              {s.card}
            </div>
          ))}
        </div>

        {slides.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.badge}
              aria-hidden={!on}
              className={`pointer-events-none absolute top-[340px] -left-3 z-10 flex items-center gap-2.5 rounded-[0.875rem] bg-navy px-4 py-3 text-small font-semibold text-ivory shadow-[0_12px_30px_rgb(18_54_79/0.2)] transition-[opacity,transform] motion-reduce:transition-none ${
                on ? `translate-y-0 opacity-100 delay-200 duration-500 ${ease}` : "translate-y-2 opacity-0 duration-200"
              }`}
            >
              <span className="size-2 rounded-full bg-sky" />
              {s.badge}
              <span className="text-sky-soft">→</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-center">
        {slides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-label={`Show card ${i + 1}: ${s.label}`}
            aria-current={i === active}
            onClick={() => goTo(i)}
            className="group flex h-8 items-center px-1"
          >
            <span
              className={`block h-2 rounded-full transition-[width,background-color] duration-500 motion-reduce:transition-none ${ease} ${
                i === active ? "w-6 bg-navy" : "w-2 bg-line group-hover:bg-navy-control"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
