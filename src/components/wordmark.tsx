// The OnCue wordmark (public/oncue-wordmark.svg), as in the Dec 2026 mockup.
// Height comes from the caller (34px in the header, 28px in the footer).
export function Wordmark({ className = "h-[34px]" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a small static SVG
  return <img src="/oncue-wordmark.svg" alt="OnCue" width={2522} height={1039} className={`block w-auto ${className}`} />;
}
