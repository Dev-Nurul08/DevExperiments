import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Clock,
  Compass,
  Expand,
  FileArchive,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface HeroShowcaseProps {
  school: SchoolProfile;
  onOpenLightbox: () => void;
}

type ShowcaseTab = 'crest' | 'archive' | 'timings';

export function HeroShowcase({ school, onOpenLightbox }: HeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('crest');

  return (
    <section id="overview" className="editorial-grid-bg border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border border-ink bg-card px-3 py-1.5 text-xs font-mono uppercase tracking-wider">
              <span className="inline-flex items-center gap-2 font-semibold text-ink">
                <span className="w-2 h-2 bg-saffron inline-block" aria-hidden="true" />
                <span>01 / Campus Overview</span>
              </span>
              <span className="hidden sm:inline text-muted" aria-hidden="true">·</span>
              <span className="text-primary font-semibold">Araria, Bihar · 854318</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-ink leading-[1.08]">
              International-Standard Schooling,{' '}
              <span className="text-primary italic font-medium">Rooted in Shankarpur.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              {school.mission}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#enquire"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-primary text-white font-semibold text-sm sm:text-base border border-ink frame-offset-gold hover:bg-deep transition-colors"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={school.contact.phoneHref}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-card text-ink font-semibold text-sm sm:text-base border border-ink hover:bg-surface transition-colors"
              >
                <Phone className="w-4 h-4 text-saffron" />
                <span className="font-mono">{school.contact.phoneDisplay}</span>
              </a>

              <a
                href="#programs"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-primary hover:text-deep underline underline-offset-4"
              >
                Explore Programs
              </a>
            </div>

            {/* Verified Quick Fact Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-ink bg-card divide-y sm:divide-y-0 sm:divide-x divide-border mt-4">
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted">
                  <Clock className="w-3.5 h-3.5 text-saffron" />
                  <span>School Hours</span>
                </div>
                <div className="mt-1 font-semibold text-sm text-ink">Mon – Sat · 08:00 – 02:00</div>
                <div className="text-xs text-muted">Sunday Closed</div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>Landmark</span>
                </div>
                <div className="mt-1 font-semibold text-sm text-ink">{school.address.landmark}</div>
                <div className="text-xs text-muted">Saifganj – Mahthawa Rd, Parwaha</div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-muted">
                  <Award className="w-3.5 h-3.5 text-ochre" />
                  <span>Care Options</span>
                </div>
                <div className="mt-1 font-semibold text-sm text-ink">Day Scholar & Hostel</div>
                <div className="text-xs text-muted">CBSE-Oriented Curriculum</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Showcase Column */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-ink frame-offset overflow-hidden">
              {/* Interactive Detail Tabs */}
              <div
                role="tablist"
                aria-label="Campus showcase details"
                className="grid grid-cols-3 border-b border-ink bg-surface font-mono text-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'crest'}
                  onClick={() => setActiveTab('crest')}
                  className={`py-3 px-2 font-semibold transition-colors border-r border-border ${
                    activeTab === 'crest'
                      ? 'bg-deep text-white'
                      : 'text-ink hover:bg-card'
                  }`}
                >
                  Official Crest
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'archive'}
                  onClick={() => setActiveTab('archive')}
                  className={`py-3 px-2 font-semibold transition-colors border-r border-border ${
                    activeTab === 'archive'
                      ? 'bg-deep text-white'
                      : 'text-ink hover:bg-card'
                  }`}
                >
                  School Profile
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'timings'}
                  onClick={() => setActiveTab('timings')}
                  className={`py-3 px-2 font-semibold transition-colors ${
                    activeTab === 'timings'
                      ? 'bg-deep text-white'
                      : 'text-ink hover:bg-card'
                  }`}
                >
                  Desk & GPS
                </button>
              </div>

              {activeTab === 'crest' && (
                <div>
                  <div className="relative bg-seal p-6 sm:p-8 flex flex-col items-center justify-center border-b border-ink">
                    <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-ochre p-1 bg-seal">
                      <img
                        src="/assets/school-crest.png"
                        alt="Official Crest of Shivaay International School Shankarpur"
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={onOpenLightbox}
                      className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-card text-ink text-xs font-mono font-semibold border border-ochre hover:bg-surface transition-colors"
                    >
                      <Expand className="w-3.5 h-3.5 text-saffron" />
                      <span>Inspect Full Crest in Lightbox</span>
                    </button>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Emblem · SISS
                      </span>
                      <span className="font-mono text-[11px] text-muted">670×670 Source</span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Official emblem of <strong className="text-ink">Shivaay International School, Shankarpur</strong>{' '}
                      symbolizing open knowledge, student growth, and cultural discipline.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'archive' && (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase text-primary font-semibold">
                      <FileArchive className="w-4 h-4" />
                      <span>Verified Campus Highlights</span>
                    </div>
                    <span className="font-mono text-[11px] text-muted">
                      Record: {school.archiveMeta.snapshotDate}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {school.archivedNotices.map((notice) => (
                      <li
                        key={notice.title}
                        className="p-3.5 bg-surface border border-border text-sm space-y-1"
                      >
                        <div className="font-mono text-[11px] uppercase text-saffron font-semibold">
                          {notice.dateLabel}
                        </div>
                        <div className="text-ink leading-snug">{notice.title}</div>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1 flex items-center justify-between text-xs border-t border-border">
                    <span className="text-muted">Official Facebook Page & Video</span>
                    <a
                      href={school.socials.facebookVideo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono font-semibold text-primary hover:underline"
                    >
                      Watch School Reel →
                    </a>
                  </div>
                </div>
              )}

              {activeTab === 'timings' && (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase text-primary font-semibold border-b border-border pb-3">
                    <Compass className="w-4 h-4" />
                    <span>Campus Schedule & Coordinates</span>
                  </div>

                  <div className="space-y-2.5">
                    {school.timings.map((t) => (
                      <div
                        key={t.days}
                        className="flex items-center justify-between p-3 bg-surface border border-border text-sm"
                      >
                        <div>
                          <div className="font-semibold text-ink">{t.days}</div>
                          {t.note && <div className="text-xs text-muted">{t.note}</div>}
                        </div>
                        <span className="font-mono text-xs font-semibold text-primary">{t.hours}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 bg-paper border border-border space-y-1.5 text-xs">
                    <div className="font-mono uppercase text-muted">Verified GPS Location</div>
                    <div className="font-mono text-sm font-semibold text-ink">
                      {school.coordinates.lat}° N, {school.coordinates.lon}° E
                    </div>
                    <div className="text-muted">{school.coordinates.confidenceLabel}</div>
                    <a
                      href="#location"
                      className="inline-block pt-1 font-mono font-semibold text-saffron hover:underline"
                    >
                      Open Interactive Location Guide →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
