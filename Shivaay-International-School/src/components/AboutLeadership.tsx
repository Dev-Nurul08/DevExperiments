import { BookOpenCheck, HeartHandshake, Sparkles, UserCheck, Users } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface AboutLeadershipProps {
  school: SchoolProfile;
}

const FOUNDATION_STEPS = [
  {
    code: 'F-01',
    title: 'Active Learning',
    description:
      'Learning support thoughtfully structured to nurture children into confident, well-rounded learners.',
    icon: Sparkles,
  },
  {
    code: 'F-02',
    title: 'Fulfill With Love',
    description:
      'A caring foundation stage paired with early orientation toward competitive academic readiness.',
    icon: HeartHandshake,
  },
  {
    code: 'F-03',
    title: 'Joyful & Safe Atmosphere',
    description:
      'Warm, playful, secure classrooms where young students look forward to arriving each morning.',
    icon: BookOpenCheck,
  },
  {
    code: 'F-04',
    title: 'Dedicated Teachers',
    description:
      'Qualified educators committed to steady academic guidance and personal student attention.',
    icon: UserCheck,
  },
];

export function AboutLeadership({ school }: AboutLeadershipProps) {
  return (
    <section id="about" className="py-14 sm:py-20 bg-paper border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-saffron font-semibold">
              02 / Leadership & School Philosophy
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              Guided by Care, Discipline & Purpose
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Serving families across Shankarpur, Parwaha, and Forbesganj with accessible,
            international-standard schooling and personal mentorship.
          </p>
        </div>

        {/* Director / Principal Message + Foundation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-7 bg-card border border-ink frame-offset p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                Director&apos;s & Principal&apos;s Message
              </span>
              <span className="font-mono text-xs text-muted">Shivaay International School</span>
            </div>

            <h3 className="font-display text-2xl font-semibold text-ink">
              {school.principalMessage.salutation}
            </h3>

            <div className="space-y-4 text-muted text-sm sm:text-base leading-relaxed">
              {school.principalMessage.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-ink text-sm">
                  {school.principalMessage.signatories}
                </div>
                <div className="text-xs font-mono text-muted">
                  Saifganj – Mahthawa Rd., Shankarpur, Forbesganj
                </div>
              </div>
              <a
                href="#enquire"
                className="font-mono text-xs font-semibold text-primary hover:underline"
              >
                Schedule Campus Meeting →
              </a>
            </div>
          </article>

          {/* 4 Foundation Stage Cards ("Learn With Fun") */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-deep text-paper p-5 border border-ink">
              <div className="font-mono text-xs uppercase tracking-wider text-ochre">
                Foundation Stage · Learn With Fun
              </div>
              <p className="mt-1.5 text-sm text-paper/90 leading-relaxed">
                Children in their foundational years need a warm, playful, caring, secure, and
                stimulating environment — built around four core commitments:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {FOUNDATION_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.code}
                    className="p-4 bg-surface border border-border flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 bg-card border border-ink flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-saffron font-semibold">
                          {step.code}
                        </span>
                        <h3 className="font-display text-base font-semibold text-ink">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Verified Leadership & Faculty Directory */}
        <div className="pt-4 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Leadership, Faculty & Hostel Care Team
              </h3>
            </div>
            <span className="font-mono text-xs text-muted hidden sm:inline">
              Verified Campus Directory
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {school.faculty.map((member) => (
              <div
                key={`${member.name}-${member.role}`}
                className="p-5 bg-card border border-ink flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-semibold text-ink">
                      {member.name}
                    </h4>
                    <div className="text-sm font-semibold text-primary mt-0.5">{member.role}</div>
                  </div>
                  <span className="px-2 py-0.5 bg-surface border border-border font-mono text-[10px] uppercase tracking-wider text-muted shrink-0">
                    {member.category}
                  </span>
                </div>

                <div className="pt-3 border-t border-border font-mono text-xs text-muted">
                  {member.qualification}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
