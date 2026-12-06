// Text wordmark, as in the app. The burgundy full stop is the one place the
// accent appears in the brand mark.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[1.75rem] leading-none text-navy ${className}`}>
      OnCue<span className="text-burgundy">.</span>
    </span>
  );
}
