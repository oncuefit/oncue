// Pill buttons, as in the app (src/components/ui/button.tsx there). Primary is
// sky with navy text; white text on sky is never used.
const btn =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

export const buttonPrimary = `${btn} border-transparent bg-sky text-navy hover:bg-sky-hover`;
export const buttonSecondary = `${btn} border-navy bg-transparent text-navy hover:bg-navy hover:text-ivory`;
export const sizeDefault = "h-12 px-6 text-body";
export const sizeSmall = "h-10 px-4 text-small";

// 16px text prevents iOS zoom-on-focus.
export const field =
  "h-12 w-full min-w-0 rounded-md border border-input bg-paper px-4 text-body text-navy outline-none transition-[border-color,box-shadow] placeholder:text-navy-muted focus-visible:border-navy focus-visible:shadow-[0_0_0_3px_var(--oc-sky-soft)] focus-visible:outline-none aria-invalid:border-2 aria-invalid:border-burgundy";
