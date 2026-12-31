"use client";

import { useId, useState } from "react";

import { ChevronDown, Hourglass } from "@/components/icons";

export type Solution = { problem: string; title: string; body: string; comingLater?: boolean };

// "Making careers in fitness…": each row shows the problem (red serif headline)
// and how OnCue answers it (bold, with the arrow). Desktop: problem on the left,
// answer on the right. Phones: stacked. The first row starts open; opening one
// row closes the others.
export function SolutionRows({ items }: { items: readonly Solution[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-line">
      {items.map((item, i) => (
        <Row key={item.title} {...item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </ul>
  );
}

function Row({ problem, title, body, comingLater, open, onToggle }: Solution & { open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="flex flex-col border-b border-line py-8 md:flex-row md:flex-wrap md:items-start md:gap-x-8 md:gap-y-3 md:py-5">
      <div className="min-w-0 md:flex-[0_1_440px]">
        {comingLater && (
          <p className="flex min-h-[27px] items-center gap-1.5 text-[0.875rem] font-medium text-navy-muted">
            <Hourglass aria-hidden className="size-3.5" />
            <span>Coming later</span>
          </p>
        )}
        <h3
          className={`font-display text-[1.625rem] leading-[1.12] font-normal text-balance text-burgundy md:text-[1.75rem] ${
            comingLater ? "mt-3.5" : "md:mt-[7px]"
          }`}
        >
          {problem}
        </h3>
      </div>
      <div className={`min-w-0 md:flex-[1_1_380px] ${comingLater ? "mt-4 md:mt-0 md:pt-[34px]" : "mt-[26px] md:mt-0"}`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-[1.125rem] leading-[1.3] font-bold text-navy md:text-[1.25rem]"
        >
          <span className="text-balance">{title}</span>
          <ChevronDown
            aria-hidden
            className={`size-[22px] shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
        <div
          id={`${id}-panel`}
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <p className="mt-1.5 text-body text-pretty text-navy-muted">{body}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
