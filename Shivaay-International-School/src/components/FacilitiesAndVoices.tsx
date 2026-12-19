import { ExternalLink, Film, Quote, ShieldCheck } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface FacilitiesAndVoicesProps {
  school: SchoolProfile;
}

export function FacilitiesAndVoices({ school }: FacilitiesAndVoicesProps) {
  return (
    <section id="campus" className="py-14 sm:py-20 bg-paper border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-saffron font-semibold">
              04 / Salient Features, Activities & Community Voices
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              Why Families Trust Shivaay International
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Grounded in personal teacher-student mentorship, holistic activities, and genuine
            words shared by our students, alumni, and hostel staff.
          </p>
        </div>

        {/* 6 Salient Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {school.pillars.map((pillar, index) => (
            <div
              key={pillar.id}
              className="p-6 bg-card border border-ink flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                  <span className="font-mono text-xs text-primary font-semibold uppercase">
                    Pillar 0{index + 1}
                  </span>
                  <span className="font-mono text-[11px] text-muted">{pillar.subtitle}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Co-Curricular Activities & Verified Video Highlight */}
        <div className="bg-surface border border-ink p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                Campus Life & Events
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                Co-Curricular Activities & Community Spirit
              </h3>
            </div>
            <a
              href={school.socials.facebookVideo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-deep text-white text-xs font-mono font-semibold border border-ink hover:bg-primary transition-colors self-start sm:self-auto"
            >
              <Film className="w-4 h-4 text-ochre" />
              <span>Watch Campus Video on Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {school.activities.map((activity) => (
              <div key={activity.id} className="p-5 bg-card border border-border space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-saffron font-semibold">
                  {activity.category}
                </div>
                <h4 className="font-display text-lg font-semibold text-ink">{activity.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Testimonials (No Fake Star Ratings) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink">
                Student, Alumni & Warden Reflections
              </h3>
              <p className="text-xs text-muted mt-0.5">
                Authentic voices preserved verbatim in spirit from the school&apos;s archived site
                ({school.archiveMeta.snapshotDate}).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface border border-border font-mono text-[11px] text-primary font-semibold self-start">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Archive Quotes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {school.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="p-5 sm:p-6 bg-card border border-ink flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <Quote className="w-5 h-5 text-ochre" aria-hidden="true" />
                  <p className="text-sm text-muted leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <footer className="pt-3 border-t border-border">
                  <div className="font-display font-semibold text-base text-ink">
                    {item.author}
                  </div>
                  <div className="font-mono text-[11px] text-primary uppercase tracking-wider">
                    {item.role}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
