"use client";

import { ArrowRight, roleIcons } from "@/components/icons";
import { PICK_ROLE_EVENT, roles } from "@/lib/roles";

type R = (typeof roles)[number];

// One of "the three ways to use OnCue", on the navy band. Clicking it jumps to
// the waitlist with this role already chosen.
export function RoleCard({ role }: { role: R }) {
  const Icon = roleIcons[role.value];
  return (
    <a
      href="#join"
      onClick={() => window.dispatchEvent(new CustomEvent(PICK_ROLE_EVENT, { detail: role.value }))}
      className="group flex flex-col rounded-lg border border-ivory/20 bg-paper/6 p-5 text-paper transition-[border-color,background-color] hover:border-ivory/40 hover:bg-paper/10 md:p-6"
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-sky-soft text-navy">
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="mt-4 text-h3 font-semibold">{role.label}</span>
      <span className="mt-2 text-small text-sky-soft">{role.blurb}</span>
      {/* Sky-hover, one step lighter than sky, so this 14px link passes AA on the card. */}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-small font-semibold text-sky-hover">
        Join as {role.short.toLowerCase()}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
