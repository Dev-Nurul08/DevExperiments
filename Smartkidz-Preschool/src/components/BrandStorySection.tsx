import { ExternalLink, Info, Sparkles } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface BrandStorySectionProps {
  profile: SchoolProfile;
}

export function BrandStorySection({ profile }: BrandStorySectionProps) {
  return (
    <section id="about" className="border-b border-border bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Label */}
          <div className="lg:col-span-4 space-y-3">
            <div className="font-technical text-xs uppercase tracking-widest text-brand font-semibold">
              01 / Philosophy &amp; Identity
            </div>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink leading-tight">
              A Cheerful Foundation Built Around Childhood Curiosity
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Anchored by the <strong className="text-ink">{profile.emblemTitle}</strong> identity in{' '}
              {profile.locality}, Smartkidz brings early preschool learning and local day-care support together for
              growing families in {profile.city}.
            </p>
          </div>

          {/* Editorial Pillars Grid */}
          <div className="lg:col-span-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-card border border-border p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-technical text-xs font-semibold text-brand-deep bg-brand-tint px-2 py-0.5 border border-brand">
                    EARLY LEARNING
                  </span>
                  <Sparkles className="w-4 h-4 text-sun-burnt" aria-hidden="true" />
                </div>
                <h3 className="font-editorial font-bold text-lg text-ink">
                  Joyful Routine Before Formal Schooling
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  From early social play to pre-literacy and numeracy readiness, every stage helps children settle
                  happily into group learning without rush or pressure.
                </p>
              </div>

              <div className="bg-card border border-border p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-technical text-xs font-semibold text-ink bg-sun-tint px-2 py-0.5 border border-sun">
                    NEIGHBOURHOOD DAY CARE
                  </span>
                  <span className="font-technical text-xs text-ink-subtle">412105</span>
                </div>
                <h3 className="font-editorial font-bold text-lg text-ink">
                  Practical Support for Moshi Families
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Situated directly along {profile.addressLine}, parents in Borhadewadi and adjoining Moshi pockets
                  can coordinate morning preschool and extended care enquiries cleanly.
                </p>
              </div>
            </div>

            {/* Verified Disclosure & Official Community Link */}
            <div className="bg-card border border-border-strong p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Info className="w-4 h-4 text-brand mt-0.5 shrink-0" aria-hidden="true" />
                <div className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  <strong className="text-ink">Verified Campus Information:</strong> {profile.timingsDisclosure}
                </div>
              </div>
              <a
                href={profile.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface border border-border-strong text-xs font-technical font-semibold text-brand-deep hover:bg-brand hover:text-canvas transition-colors shrink-0"
              >
                <span>Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
