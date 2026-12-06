// A peek at the product where a photo would go: an instructor profile card
// and the "studios hiring near you" banner, drawn as in the app.
export function ProductPeek() {
  return (
    <div aria-hidden className="relative mx-auto h-[23.5rem] w-full max-w-[22rem] rounded-[1.5rem] bg-sky-soft select-none">
      <div className="absolute inset-x-7 top-7 overflow-hidden rounded-lg border border-line bg-paper shadow-[0_12px_30px_rgb(18_54_79/0.12)]">
        <div className="h-14 bg-[linear-gradient(135deg,var(--oc-navy),var(--oc-navy-muted))]" />
        <div className="px-[1.125rem] pb-4">
          <div className="-mt-8 flex size-16 items-center justify-center rounded-full border-4 border-paper bg-sky-soft text-[1.25rem] font-semibold">
            MR
          </div>
          <div className="mt-1.5 font-display text-[1.625rem] leading-none">Maya Rivera</div>
          <div className="mt-1 text-[0.75rem] text-navy-muted">Brooklyn, New York</div>
          <div className="mt-1 flex items-center gap-1.5 text-[0.75rem] font-semibold">
            <span className="size-[7px] rounded-full bg-sky" />
            Actively looking
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Pilates", "Barre"].map((t) => (
              <span key={t} className="rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-3 flex gap-5 border-t border-line pt-2.5">
            {[
              ["5+ years", "teaching"],
              ["3", "certifications"],
              ["2", "modalities"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-[0.9375rem] font-bold">{n}</div>
                <div className="text-[0.6875rem] text-navy-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-7 -left-3 flex items-center gap-2.5 rounded-[0.875rem] bg-navy px-4 py-3 text-small font-semibold text-ivory shadow-[0_12px_30px_rgb(18_54_79/0.2)] md:-left-6">
        <span className="size-2 rounded-full bg-sky" />
        3 studios hiring near you
        <span className="text-sky-soft">→</span>
      </div>
    </div>
  );
}
