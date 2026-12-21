// Brand icons (lucide has none) and OnCue's social links.
type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function InstagramIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M9 12a4 4 0 1 0 4 4V3c.5 3 2.5 5 6 5" />
    </svg>
  );
}

export function MailIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export const INSTAGRAM_URL = "https://www.instagram.com/oncue.fit/";
export const TIKTOK_URL = "https://www.tiktok.com/@oncue.fit";
export const CONTACT_EMAIL = "founders@oncuefit.com";
