import { useState } from 'react';
import { ArrowDownRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import type { InquiryPayload, SchoolProfile } from '../types/school';

export interface ConfiguratorSelection {
  program: string;
  supportMode: InquiryPayload['supportMode'];
  inquiryType: InquiryPayload['inquiryType'];
}

interface ProgramConfiguratorProps {
  school: SchoolProfile;
  onApplySelection: (selection: ConfiguratorSelection) => void;
}

const SUPPORT_MODES: {
  value: InquiryPayload['supportMode'];
  label: string;
  detail: string;
}[] = [
  {
    value: 'Day Scholar (08:00 AM - 02:00 PM)',
    label: 'Day Scholar',
    detail: 'Mon – Sat · 08:00 AM – 02:00 PM campus classes',
  },
  {
    value: 'Hostel / Residential Care',
    label: 'Hostel & Residential Care',
    detail: 'Warden-supervised residential care & study support',
  },
];

const INQUIRY_PURPOSES: {
  value: InquiryPayload['inquiryType'];
  detail: string;
}[] = [
  {
    value: 'New Admission Enquiry',
    detail: 'Admission forms, class availability & schedule',
  },
  {
    value: 'Parent-Teacher / Campus Visit',
    detail: 'Meet teachers & visit Shankarpur campus',
  },
  {
    value: 'TC / School Records Query',
    detail: 'Transfer certificate verification & office records',
  },
];

export function ProgramConfigurator({ school, onApplySelection }: ProgramConfiguratorProps) {
  const [selectedProgram, setSelectedProgram] = useState<string>(
    school.programs[0]?.title ?? 'Learning Classes'
  );
  const [selectedSupport, setSelectedSupport] = useState<InquiryPayload['supportMode']>(
    'Day Scholar (08:00 AM - 02:00 PM)'
  );
  const [selectedPurpose, setSelectedPurpose] = useState<InquiryPayload['inquiryType']>(
    'New Admission Enquiry'
  );

  const activeProgramObj =
    school.programs.find((p) => p.title === selectedProgram) ?? school.programs[0];

  const handleContinue = () => {
    onApplySelection({
      program: selectedProgram,
      supportMode: selectedSupport,
      inquiryType: selectedPurpose,
    });
    const el = document.getElementById('enquire');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="programs" className="py-14 sm:py-20 bg-surface border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              03 / Academics & Program Configurator
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              Explore Programs & Tailor Your Enquiry
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Select a core academic or co-curricular focus along with your preferred care mode to
            pre-fill your admissions enquiry in one click.
          </p>
        </div>

        {/* 5 Curriculum Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {school.programs.map((program, idx) => {
            const isSelected = selectedProgram === program.title;
            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedProgram(program.title)}
                aria-pressed={isSelected}
                className={`text-left p-5 sm:p-6 border transition-colors flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-deep text-paper border-ink frame-offset-gold'
                    : 'bg-card text-ink border-ink hover:bg-paper'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                        isSelected ? 'text-ochre' : 'text-saffron'
                      }`}
                    >
                      0{idx + 1} · {program.tag}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-ochre shrink-0" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="font-display text-xl font-semibold">{program.title}</h3>
                  <p className={`text-sm leading-relaxed ${isSelected ? 'text-paper/85' : 'text-muted'}`}>
                    {program.summary}
                  </p>
                </div>

                <ul
                  className={`pt-3 border-t text-xs font-mono space-y-1.5 ${
                    isSelected ? 'border-paper/20 text-paper/90' : 'border-border text-muted'
                  }`}
                >
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 inline-block ${
                          isSelected ? 'bg-ochre' : 'bg-primary'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}

          {/* Interactive Configurator Summary Box */}
          <div className="p-5 sm:p-6 bg-card border border-ink frame-offset-primary flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                <Sparkles className="w-4 h-4 text-saffron" />
                <span>Step 2 & 3 · Configure Enquiry</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase text-muted">Support Preference</div>
                <div className="grid grid-cols-1 gap-2">
                  {SUPPORT_MODES.map((mode) => {
                    const active = selectedSupport === mode.value;
                    return (
                      <button
                        key={mode.value}
                        type="button"
                        onClick={() => setSelectedSupport(mode.value)}
                        className={`p-3 text-left border transition-colors ${
                          active
                            ? 'bg-primary text-white border-ink'
                            : 'bg-surface text-ink border-border hover:border-ink'
                        }`}
                      >
                        <div className="text-sm font-semibold">{mode.label}</div>
                        <div className={`text-xs ${active ? 'text-white/85' : 'text-muted'}`}>
                          {mode.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase text-muted">Enquiry Purpose</div>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_PURPOSES.map((purpose) => {
                    const active = selectedPurpose === purpose.value;
                    return (
                      <button
                        key={purpose.value}
                        type="button"
                        onClick={() => setSelectedPurpose(purpose.value)}
                        className={`px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-saffron text-white border-ink'
                            : 'bg-paper text-ink border-border hover:border-ink'
                        }`}
                      >
                        {purpose.value}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border space-y-3">
              <div className="text-xs text-muted flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Selected: <strong className="text-ink">{activeProgramObj?.title}</strong> ·{' '}
                  <strong className="text-ink">{selectedSupport}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={handleContinue}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-primary text-white text-sm font-semibold border border-ink hover:bg-deep transition-colors"
              >
                <span>Pre-Fill Enquiry Form</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
