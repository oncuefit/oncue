"use client";

import { useEffect, useState } from "react";

import { Check, Hourglass, MapPin, Search, Sprout } from "@/components/icons";

// A peek at the product where a photo would go: one slide per part of
// OnCue (profile, studio search, opportunities, messages), drawn as in the
// app. Glides on its own; dots let people jump; still for reduced motion.
const card = "overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]";
const chip = "rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold";

const features = [
  {
    label: "Your profile",
    banner: "2 studios hiring new instructors",
    card: (
              <div className="overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]">
                  <div className="h-14 bg-[linear-gradient(135deg,var(--oc-navy),var(--oc-navy-muted))]" />
                  <div className="px-[1.125rem] pb-4">
                    <div className="-mt-8 flex size-16 items-center justify-center rounded-full border-4 border-paper bg-sky-soft text-[1.25rem] font-semibold">
                      PS
                    </div>
                    <div className="mt-1.5 font-display text-[1.625rem] leading-none">Priya Shah</div>
                    <div className="mt-1 text-[0.75rem] text-navy-muted">Chicago, IL</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[0.75rem] font-semibold">
                      <span className="size-[7px] rounded-full bg-sky" />
                      Getting started
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className={chip}>Yoga</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.6875rem] font-semibold"><Hourglass className="size-3" />Certification pending</span>
                    </div>
                    <div className="mt-3 flex gap-5 border-t border-line pt-2.5">
                      {[["0 years","teaching"],["1","in progress"],["1","modality"]].map(([n, l]) => (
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
    label: "Openings for new instructors",
    banner: "No experience needed",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-navy text-[0.75rem] font-semibold text-ivory">FY</span>
          <div>
            <div className="text-[0.75rem] text-navy-muted">Flow Yoga Collective</div>
            <div className="font-display text-[1.375rem] leading-none">Apprentice Instructor</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-0.5 text-[0.6875rem] font-semibold text-ivory">
            <Sprout className="size-3" /> New instructors welcome
          </span>
          <span className={chip}>Yoga</span>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[0.6875rem] font-semibold tracking-[0.1em] text-navy-muted uppercase">Looking for</div>
        <ul className="mt-1.5 flex flex-col gap-1.5 text-[0.8125rem]">
          {["Teacher training done or in progress", "No teaching experience needed", "Mentorship included"].map((r) => (
            <li key={r} className="flex items-center gap-2">
              <span className="flex size-4 items-center justify-center rounded-full bg-sky-soft"><Check className="size-2.5" strokeWidth={3} /></span>
              {r}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    label: "Studio search",
    banner: "12 instructors match",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-[0.75rem] text-navy-muted">
          <Search className="size-3.5" /> Find instructors
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className={chip}>Pilates</span>
          <span className={chip}>Brooklyn</span>
          <span className={chip}>3+ years</span>
        </div>
        <ul className="mt-3 divide-y divide-line">
          {[
            ["MR", "Maya Rivera", "Reformer · 5+ yrs"],
            ["AL", "Ana Lopez", "Mat Pilates · 4 yrs"],
            ["DK", "Dev Kapoor", "Reformer · 3 yrs"],
          ].map(([i, n, d]) => (
            <li key={n} className="flex items-center gap-2.5 py-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-sky-soft text-[0.6875rem] font-semibold">{i}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[0.8125rem] font-semibold">{n}</div>
                <div className="text-[0.6875rem] text-navy-muted">{d}</div>
              </div>
              <span className="rounded-full border border-navy px-2.5 py-0.5 text-[0.6875rem] font-semibold">View</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    label: "Opportunities",
    banner: "You meet every requirement",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-md bg-navy text-[0.75rem] font-semibold text-ivory">NP</span>
          <div>
            <div className="text-[0.75rem] text-navy-muted">Northside Pilates</div>
            <div className="font-display text-[1.375rem] leading-none">Reformer Instructor</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className={chip}>2 mornings a week</span>
          <span className={`${chip} inline-flex items-center gap-1`}><MapPin className="size-3" />Brooklyn</span>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[0.6875rem] font-semibold tracking-[0.1em] text-navy-muted uppercase">Looking for</div>
        <ul className="mt-1.5 flex flex-col gap-1.5 text-[0.8125rem]">
          {["Reformer certification", "2+ years teaching", "Available weekday mornings"].map((r) => (
            <li key={r} className="flex items-center gap-2">
              <span className="flex size-4 items-center justify-center rounded-full bg-sky-soft"><Check className="size-2.5" strokeWidth={3} /></span>
              {r}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    label: "Messages",
    banner: "New message from a studio",
    card: (
      <div className={`${card} p-4`}>
        <div className="flex items-center gap-2.5 border-b border-line pb-3">
          <span className="flex size-8 items-center justify-center rounded-md bg-navy text-[0.6875rem] font-semibold text-ivory">NP</span>
          <div className="text-[0.8125rem] font-semibold">Northside Pilates</div>
        </div>
        <div className="mt-3 flex flex-col gap-2 text-[0.8125rem] leading-snug">
          <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-sand px-3 py-2">Hi Priya! We loved your profile. Want to shadow a class next week?</p>
          <p className="ml-auto max-w-[70%] rounded-2xl rounded-br-md bg-navy px-3 py-2 text-ivory">I&rsquo;d love to! Tuesday works for me.</p>
          <p className="max-w-[60%] rounded-2xl rounded-bl-md bg-sand px-3 py-2">Perfect, see you then.</p>
        </div>
      </div>
    ),
  },
];

const INTERVAL_MS = 4500;
const ease = "ease-[cubic-bezier(0.65,0,0.35,1)]";
// A copy of the first card sits after the last, so the loop always glides
// forward; once it lands on the copy we jump back to the real first card.
const slides = [...features, features[0]];

export function ProductPeek() {
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const active = pos % features.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setPos((p) => p + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  // Snap from the copy back to the real first card, with no visible motion.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  function onGlideEnd() {
    if (pos === features.length) {
      setAnimate(false);
      setPos(0);
    }
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[22rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden className="relative h-[23.5rem] rounded-[1.5rem] bg-sky-soft select-none">
        <div className="absolute inset-0 overflow-hidden rounded-[1.5rem]">
          <div
            onTransitionEnd={onGlideEnd}
            className={`flex h-full will-change-transform motion-reduce:transition-none ${
              animate ? `transition-transform duration-[900ms] ${ease}` : ""
            }`}
            style={{ transform: `translateX(-${pos * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div key={i} className="w-full shrink-0 px-7 pt-7">
                {slide.card}
              </div>
            ))}
          </div>
        </div>
        {features.map((p, i) => {
          const on = i === active;
          return (
            <div
              key={p.banner}
              className={`absolute bottom-7 -left-3 flex items-center gap-2.5 rounded-[0.875rem] bg-navy px-4 py-3 text-small font-semibold text-ivory shadow-[0_12px_30px_rgb(18_54_79/0.2)] transition-[opacity,transform] motion-reduce:transition-none md:-left-6 ${
                on
                  ? `translate-y-0 opacity-100 delay-[450ms] duration-500 ${ease}`
                  : "pointer-events-none translate-y-2 opacity-0 duration-200"
              }`}
            >
              <span className="size-2 rounded-full bg-sky" />
              {p.banner}
              <span className="text-sky-soft">→</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {features.map((p, i) => (
          <button
            key={p.banner}
            type="button"
            aria-label={`Show ${p.label}`}
            aria-current={i === active}
            onClick={() => {
              setAnimate(true);
              setPos(i);
            }}
            className={`h-2 rounded-full transition-[width,background-color] duration-500 ${ease} ${
              i === active ? "w-6 bg-navy" : "w-2 bg-line hover:bg-navy-control"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
