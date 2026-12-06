export const roles = [
  {
    value: "instructor",
    label: "I'm an instructor",
    short: "Instructor",
    blurb: "Show studios your experience, certifications and style, and get found for the classes you want to teach.",
  },
  {
    value: "future_instructor",
    label: "I want to be an instructor",
    short: "Future instructor",
    blurb: "Training now or thinking about it? Build your profile early and be ready for your first class.",
  },
  {
    value: "studio",
    label: "We're a studio",
    short: "Studio",
    blurb: "Discover instructors near you, see who fits your format, and manage hiring in one place.",
  },
] as const;

export type Role = (typeof roles)[number]["value"];

export const roleValues = roles.map((r) => r.value) as readonly Role[];

// Role cards elsewhere on the page pre-select a role in the waitlist form.
export const PICK_ROLE_EVENT = "oncue:pick-role";
