import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { PROGRAM_CATALOG } from '../data/fallbackSchoolData';
import type {
  AgeGroup,
  CarePreference,
  ContactMode,
  InquiryDraft,
  ProgramTrack,
} from '../types/school';

interface ProgramConfiguratorSectionProps {
  selectedTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  onSelectTrack: (track: ProgramTrack, suggestedAge: AgeGroup) => void;
  onSelectCare: (care: CarePreference) => void;
  onSelectContactMode: (mode: ContactMode) => void;
  onApplyToEnquiry: (draft: InquiryDraft) => void;
}

const CARE_OPTIONS: CarePreference[] = [
  'Morning Preschool',
  'Preschool + Day Care',
  'Campus Visit & Counselling',
];

const VISIT_MODES: ContactMode[] = [
  'In-Person Campus Tour',
  'Phone Callback',
  'Email Details',
];

export function ProgramConfiguratorSection({
  selectedTrack,
  carePreference,
  contactMode,
  onSelectTrack,
  onSelectCare,
  onSelectContactMode,
  onApplyToEnquiry,
}: ProgramConfiguratorSectionProps) {
  const activeProgram =
    PROGRAM_CATALOG.find((item) => item.track === selectedTrack) ?? PROGRAM_CATALOG[1];

  return (
    <section id="programs" className="border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-technical text-xs uppercase tracking-widest text-brand font-semibold">
              02 / Programs &amp; Day Care Explorer
            </div>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink leading-tight">
              Configure Your Child’s Stage &amp; Enquiry Plan
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Select a learning stage, care preference, and callback style below. Your selection automatically
              pre-fills the direct admission enquiry form.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-border text-xs font-technical text-ink-muted shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
            <span>Interactive Enquiry Builder</span>
          </div>
        </div>

        {/* 5 Track Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {PROGRAM_CATALOG.map((item) => {
            const isSelected = item.track === selectedTrack;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTrack(item.track, item.suggestedAge)}
                aria-pressed={isSelected}
                className={`text-left bg-card border transition-all flex flex-col justify-between p-4 ${
                  isSelected
                    ? 'border-brand-deep shadow-offset-sun ring-1 ring-brand-deep'
                    : 'border-border hover:border-border-strong'
                }`}
                style={{ borderTopWidth: '5px', borderTopColor: item.stripeColor }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-technical text-[11px] font-semibold text-ink-subtle">
                      {item.code}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-5 h-5 bg-brand text-canvas">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial font-bold text-lg text-ink leading-snug">
                    {item.track}
                  </h3>
                  <div className="font-technical text-xs text-brand-deep font-medium">
                    {item.suggestedAge}
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed pt-1">{item.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details + Care & Visit Options */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Track Breakdown */}
          <div className="lg:col-span-7 bg-surface border border-border-strong p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-technical text-xs font-semibold px-2.5 py-1 bg-card border border-border text-ink">
                  SELECTED STAGE · {activeProgram.track.toUpperCase()}
                </span>
                <span className="font-technical text-xs text-ink-muted">
                  Typical Age Band: {activeProgram.suggestedAge}
                </span>
              </div>
              <h3 className="font-editorial font-bold text-xl sm:text-2xl text-ink">
                {activeProgram.tagline}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">{activeProgram.summary}</p>
            </div>

            <div className="border-t border-border pt-4">
              <div className="font-technical text-[11px] uppercase tracking-wider text-ink-subtle mb-2.5">
                Core Daily Focus Areas
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeProgram.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="bg-card border border-border px-3 py-2.5 text-xs font-medium text-ink flex items-start gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 mt-1.5 shrink-0"
                      style={{ backgroundColor: activeProgram.stripeColor }}
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Care Preference + Visit Mode + Pre-fill Action */}
          <div className="lg:col-span-5 bg-card border border-brand-deep shadow-offset p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <label className="block font-technical text-xs uppercase tracking-wider text-ink-subtle mb-2">
                  1. Choose Care Schedule Interest
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {CARE_OPTIONS.map((opt) => {
                    const active = carePreference === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onSelectCare(opt)}
                        aria-pressed={active}
                        className={`px-3 py-2 text-left text-xs sm:text-sm font-medium border transition-colors flex items-center justify-between ${
                          active
                            ? 'bg-brand-tint border-brand text-brand-deep font-semibold'
                            : 'bg-canvas border-border text-ink-muted hover:text-ink'
                        }`}
                      >
                        <span>{opt}</span>
                        {active && <Check className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-technical text-xs uppercase tracking-wider text-ink-subtle mb-2">
                  2. Preferred Follow-Up Mode
                </label>
                <div className="flex flex-wrap gap-2">
                  {VISIT_MODES.map((mode) => {
                    const active = contactMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onSelectContactMode(mode)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-brand text-canvas border-brand-deep'
                            : 'bg-canvas border-border text-ink-muted hover:text-ink'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border space-y-3">
              <div className="bg-surface border border-border px-3 py-2 text-xs font-technical text-ink">
                Summary: <strong>{activeProgram.track}</strong> · {carePreference} · {contactMode}
              </div>
              <button
                type="button"
                onClick={() =>
                  onApplyToEnquiry({
                    programTrack: activeProgram.track,
                    carePreference,
                    contactMode,
                    childAgeGroup: activeProgram.suggestedAge,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-brand text-canvas text-sm font-semibold border border-brand-deep hover:bg-brand-deep transition-colors"
              >
                <span>Pre-Fill Admission Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
