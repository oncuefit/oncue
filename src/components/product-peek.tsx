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

const INTERVAL_MS = 3800;

export function ProductPeek() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % profiles.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className="relative mx-auto w-full max-w-[22rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden className="relative h-[23.5rem] rounded-[1.5rem] bg-sky-soft select-none">
        {profiles.map((p, i) => {
          const on = i === active;
          return (
            <div
              key={p.name}
              className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <div className="absolute inset-x-7 top-7 overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]">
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
              <div className="absolute bottom-7 -left-3 flex items-center gap-2.5 rounded-[0.875rem] bg-navy px-4 py-3 text-small font-semibold text-ivory shadow-[0_12px_30px_rgb(18_54_79/0.2)] md:-left-6">
                <span className="size-2 rounded-full bg-sky" />
                {p.banner}
                <span className="text-sky-soft">→</span>
              </div>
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
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
              i === active ? "w-6 bg-navy" : "w-2 bg-line hover:bg-navy-control"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
