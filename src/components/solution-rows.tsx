"use client";

import { useId, useState } from "react";

import { ChevronDown } from "@/components/icons";

export type Solution = { problem: string; title: string; body: string };

// "Making careers in fitness…": each row shows the problem (red) and how
// OnCue answers it (bold). Tap a row to read more; one row is open at a time.
export function SolutionRows({ items }: { items: readonly Solution[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="border-t border-line">
      {items.map((item, i) => (
        <Row key={item.title} {...item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </ul>
  );
}

function Row({ problem, title, body, open, onToggle }: Solution & { open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-line py-7">
      <p className="text-body leading-[1.4] text-burgundy">{problem}</p>
      <h3 className="mt-2.5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-[1.375rem] leading-[1.2] font-bold text-navy"
        >
          <span>{title}</span>
          <ChevronDown
            aria-hidden
            className={`size-[22px] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-1.5 text-body text-navy-muted">{body}</p>
        </div>
      </div>
    </li>
  );
}
