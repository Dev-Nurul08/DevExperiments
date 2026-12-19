import { CAMPUS_HIGHLIGHTS } from '../data/fallbackSchoolData';

export function HighlightsSection() {
  return (
    <section id="highlights" className="border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-technical text-xs uppercase tracking-widest text-brand font-semibold">
              03 / Campus Care &amp; Highlights
            </div>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink leading-tight">
              Built for Parent Clarity &amp; Daily Convenience
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted max-w-sm">
            Every detail highlighted here reflects verified campus records—with direct office verification for timings
            and admissions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAMPUS_HIGHLIGHTS.map((item) => (
            <article
              key={item.index}
              className="bg-card border border-border p-5 flex flex-col justify-between space-y-4 hover:border-border-strong transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-technical text-xs font-bold px-2 py-0.5 bg-sun-tint border border-sun text-ink">
                    {item.index}
                  </span>
                  <span className="font-technical text-[11px] text-brand-deep uppercase tracking-wide">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-editorial font-bold text-lg text-ink leading-snug">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.detail}</p>
              </div>
              <div className="h-1 w-12 bg-brand" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
