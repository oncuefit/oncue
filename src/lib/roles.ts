// Card copy is Eden's value-proposition wording (Dec 2026).
// Order matters: it's the order on the page and in the form (Eden, Dec 2026).
export const roles = [
  {
    value: "future_instructor",
    label: "I want to be an instructor",
    short: "Aspiring instructor",
    asA: "an aspiring instructor",
    blurb: "Everything you need to start instructing, all in one place. Know which studios are hiring, and what they're looking for.",
  },
  {
    value: "instructor",
    label: "I'm an instructor",
    short: "Instructor",
    asA: "an instructor",
    blurb: "Find opportunities that match your goals, so your next move is a plan instead of a leap.",
  },
  {
    value: "studio",
    label: "We're a studio",
    short: "Studio",
    asA: "a studio",
    blurb: "Access our instructor network to source and build your team with intention. Filter to discover talent by modality, location, and experience.",
  },
] as const;

export type Role = (typeof roles)[number]["value"];

export const roleValues = roles.map((r) => r.value) as readonly Role[];

// Role cards elsewhere on the page pre-select a role in the waitlist form.
export const PICK_ROLE_EVENT = "oncue:pick-role";
