"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { Bookmark, Check, Hourglass, Search, Sprout } from "@/components/icons";

// A peek at the product where a photo would go: four cards drawn as in the
// app (profile, an opening, studio search, messages). People move through it
// themselves: swipe on phones, swipe on a trackpad, the dots, or the arrow
// keys. One gesture always moves exactly one card.
// Every card is the same size (308px tall), whatever is on it.
const card = "h-[308px] overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]";
const chip = "rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold";
const lookingFor = "mt-3 border-t border-line pt-2.5 text-[0.6875rem] font-semibold tracking-[0.1em] text-navy-muted uppercase";

// Headshots live in /public/peek. Leave a photo as null to show initials.
const people = {
  sam: { name: "Sam Felder", initials: "SF", photo: null as string | null },
  eli: { name: "Eli Brandt", initials: "EB", photo: null as string | null },
  grace: { name: "Grace Alwan", initials: "GA", photo: null as string | null },
  molly: { name: "Molly Mook", initials: "MM", photo: null as string | null },
  laison: { name: "Laison Dunnavant", initials: "LD", photo: null as string | null },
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

function NorthsidePilatesLogo() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-[11px] bg-[#b8674a]">
      <svg aria-hidden viewBox="0 0 36 36" className="size-8" fill="none" stroke="#f6ede4" strokeLinecap="round" strokeLinejoin="round">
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
        <div className="h-12 bg-[linear-gradient(135deg,var(--oc-navy),var(--oc-navy-muted))]" />
        <div className="px-[1.125rem] pb-3.5">
          <Face person={people.sam} className="-mt-8 size-16 rounded-full border-4 border-paper text-[1.25rem]" />
          <div className="mt-1.5 font-display text-[1.625rem] leading-none">Sam Felder</div>
          <div className="mt-1 text-[0.75rem] text-navy-muted">New York, NY</div>
          <div className="mt-1 flex items-center gap-1.5 text-[0.75rem] font-semibold">
            <span className="size-[7px] rounded-full bg-sky" />
            Ready to teach
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Strength training", "HIIT", "Boxing", "Spin"].map((m) => (
              <span key={m} className={chip}>
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.6875rem] font-semibold">
              <Hourglass className="size-3" />
              CPT pending
            </span>
          </div>
          <div className="mt-3 flex gap-6 border-t border-line pt-2.5">
            {[
              ["3+", "years"],
              ["4", "modalities"],
              ["Part-time", "availability"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-[0.9375rem] font-bold">{n}</div>
                <div className="text-[0.6875rem] text-navy-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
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
        </div>
        <div className={lookingFor}>Looking for</div>
        <ul className="mt-1.5 flex flex-col gap-1.5 text-[0.8125rem] leading-[1.45]">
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
      </div>
    ),
  },
  {
    label: "Studio search",
    badge: "32 instructors match",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-[0.75rem] text-navy-muted">
          <Search className="size-3.5" /> Find instructors
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {["Spin", "Brooklyn", "0+ years", "Ready to teach"].map((f) => (
            <span key={f} className="rounded-full bg-sky-soft px-[7px] py-0.5 text-[0.625rem] font-semibold whitespace-nowrap">
              {f}
            </span>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-line">
          {(
            [
              [people.eli, "Spin · New"],
              [people.grace, "Spin · 1 yr"],
              [people.molly, "Spin · 3 yrs"],
              [people.laison, "Spin · 10+ yrs"],
            ] as const
          ).map(([p, d]) => (
            <li key={p.name} className="flex items-center gap-2.5 py-[5px]">
              <Face person={p} className="size-8 shrink-0 rounded-full text-[0.5rem]" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[0.8125rem] font-semibold">{p.name}</div>
                <div className="text-[0.6875rem] text-navy-muted">{d}</div>
              </div>
              <span className="rounded-full border border-navy px-2.5 py-0.5 text-[0.6875rem] font-semibold">View</span>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-paper">
                <Bookmark className="size-3" strokeWidth={2.5} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    label: "Messages",
    badge: "New message from a studio",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5 border-b border-line pb-3">
          <NorthsidePilatesLogo />
          <div className="text-[0.8125rem] font-semibold">Northside Pilates</div>
        </div>
        {/* A fixed-height window onto the end of the thread, as in the app. */}
        <div className="mt-3 flex h-[220px] flex-col justify-end gap-2 overflow-hidden text-[0.8125rem] leading-[1.375]">
          <p className="max-w-[88%] shrink-0 rounded-2xl rounded-bl-md bg-sand px-3 py-2">
            Hi Priya! We&rsquo;re looking for an instructor to take over a weekday morning slot and will be holding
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
              className={`pointer-events-none absolute bottom-5 left-0 flex items-center gap-2.5 rounded-[0.875rem] bg-navy px-4 py-3 text-small font-semibold text-ivory shadow-[0_12px_30px_rgb(18_54_79/0.2)] transition-[opacity,transform] motion-reduce:transition-none md:bottom-7 md:-left-6 ${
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

      <div className="mt-2 flex justify-center">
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
