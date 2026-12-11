"use client";

import { useEffect, useState } from "react";

import { BadgeCheck, Hourglass } from "@/components/icons";

// A peek at the product where a photo would go: instructor profile cards at
// every stage, from "certification pending" to seven years in, drawn as in
// the app. Cycles on its own; dots let people jump; still for reduced motion.
const profiles = [
  {
    initials: "MR",
    name: "Maya Rivera",
    city: "Brooklyn, NY",
    status: "Actively looking",
    tags: ["Pilates", "Barre"],
    stats: [
      ["5+ years", "teaching"],
      ["3", "certifications"],
      ["2", "modalities"],
    ],
    banner: "3 studios hiring near you",
  },
  {
    initials: "JE",
    name: "Jordan Ellis",
    city: "Austin, TX",
    status: "Open to new classes",
    tags: ["Boxing", "HIIT"],
    stats: [
      ["7 years", "teaching"],
      ["2", "certifications"],
      ["2", "modalities"],
    ],
    banner: "A studio wants to connect",
  },
  {
    initials: "PS",
    name: "Priya Shah",
    city: "Chicago, IL",
    status: "Getting started",
    tags: ["Yoga"],
    pending: "Certification pending",
    stats: [
      ["0 years", "teaching"],
      ["1", "in progress"],
      ["1", "modality"],
    ],
    banner: "2 studios hiring new instructors",
  },
  {
    initials: "SK",
    name: "Sam Kim",
    city: "Los Angeles, CA",
    status: "Actively looking",
    tags: ["Cycling", "Strength"],
    stats: [
      ["2 years", "teaching"],
      ["1", "certification"],
      ["2", "modalities"],
    ],
    banner: "New opportunity: Cycling",
  },
];

const INTERVAL_MS = 4500;
const ease = "ease-[cubic-bezier(0.65,0,0.35,1)]";
// A copy of the first card sits after the last, so the loop always glides
// forward; once it lands on the copy we jump back to the real first card.
const slides = [...profiles, profiles[0]];

export function ProductPeek() {
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const active = pos % profiles.length;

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
    if (pos === profiles.length) {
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
            {slides.map((p, i) => (
              <div key={i} className="w-full shrink-0 px-7 pt-7">
              <div className="overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]">
                  <div className="h-14 bg-[linear-gradient(135deg,var(--oc-navy),var(--oc-navy-muted))]" />
                  <div className="px-[1.125rem] pb-4">
                    <div className="-mt-8 flex size-16 items-center justify-center rounded-full border-4 border-paper bg-sky-soft text-[1.25rem] font-semibold">
                      {p.initials}
                    </div>
                    <div className="mt-1.5 font-display text-[1.625rem] leading-none">{p.name}</div>
                    <div className="mt-1 text-[0.75rem] text-navy-muted">{p.city}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[0.75rem] font-semibold">
                      <span className="size-[7px] rounded-full bg-sky" />
                      {p.status}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold">
                          {t}
                        </span>
                      ))}
                      {p.pending ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.6875rem] font-semibold">
                          <Hourglass className="size-3" />
                          {p.pending}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.6875rem] font-semibold">
                          <BadgeCheck className="size-3" />
                          Certified
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex gap-5 border-t border-line pt-2.5">
                      {p.stats.map(([n, l]) => (
                        <div key={l}>
                          <div className="text-[0.9375rem] font-bold">{n}</div>
                          <div className="text-[0.6875rem] text-navy-muted">{l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {profiles.map((p, i) => {
          const on = i === active;
          return (
            <div
              key={p.name}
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
        {profiles.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-label={`Show example profile ${i + 1} of ${profiles.length}`}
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
