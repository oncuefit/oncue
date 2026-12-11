"use client";

import { ArrowRight, roleIcons } from "@/components/icons";
import { PICK_ROLE_EVENT, roles } from "@/lib/roles";

type R = (typeof roles)[number];

// One of "the three ways to use OnCue". Clicking it jumps to the waitlist with
// this role already chosen.
export function RoleCard({ role }: { role: R }) {
  const Icon = roleIcons[role.value];
  return (
    <a
      href="#join"
      onClick={() => window.dispatchEvent(new CustomEvent(PICK_ROLE_EVENT, { detail: role.value }))}
      className="group flex flex-col rounded-lg border border-line bg-paper p-5 transition-[border-color,box-shadow] hover:border-navy-control hover:shadow-[0_8px_24px_rgb(18_54_79/0.08)] md:p-6"
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-sky-soft text-navy">
        <Icon aria-hidden className="size-5" />
      </span>
      <span className="mt-4 text-h3 font-semibold">{role.label}</span>
      <span className="mt-2 text-small text-navy-muted">{role.blurb}</span>
      <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-navy">
        Join as {role.short.toLowerCase()}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
