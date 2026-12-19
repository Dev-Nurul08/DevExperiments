import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Expand,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface HeroSectionProps {
  profile: SchoolProfile;
  onEnquireClick: () => void;
}

type HeroTab = 'crest' | 'campus' | 'visit';

export function HeroSection({ profile, onEnquireClick }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTab>('crest');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <section id="overview" className="border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Column: Authentic Identity & Primary Actions */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-sun-tint border border-sun text-ink text-xs font-technical font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 bg-sun-burnt" aria-hidden="true" />
                {profile.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface border border-border text-ink-muted text-xs font-technical">
                <ShieldCheck className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                GPS Pin {profile.mapConfidencePercent}% Verified
              </span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="font-editorial font-bold text-[1.85rem] sm:text-4xl lg:text-[2.85rem] text-ink leading-[1.14] tracking-tight">
                Warm Early Learning &amp; Trusted Day Care in{' '}
                <span className="text-brand-deep underline decoration-sun decoration-4 underline-offset-4">
                  Borhadewadi, Moshi
                </span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                <strong className="text-ink font-semibold">{profile.name}</strong> ({profile.emblemTitle}) serves
                young learners and working parents at{' '}
                <span className="text-ink font-medium">{profile.addressLine}</span> in {profile.city}. Explore our
                early-learning tracks, verify campus coordinates, and connect directly with the school desk.
              </p>
            </div>

            {/* Verified Location & Contact Quick Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-card border border-border p-3.5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-technical text-[11px] uppercase tracking-wider text-ink-subtle">
                    Campus Address
                  </div>
                  <div className="text-sm font-medium text-ink mt-0.5 leading-snug">
                    {profile.addressLine}, {profile.locality}, {profile.city} {profile.pincode}
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border p-3.5 flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-technical text-[11px] uppercase tracking-wider text-ink-subtle">
                    Direct School Desk
                  </div>
                  <a
                    href={`tel:${profile.mobileRaw}`}
                    className="block font-technical text-sm font-semibold text-brand-deep mt-0.5 hover:underline"
                  >
                    {profile.mobileDisplay}
                  </a>
                  <div className="font-technical text-xs text-ink-muted truncate">
                    {profile.emails[0]}
                  </div>
                </div>
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex items-center gap-2 px-5 py-3 bg-brand text-canvas font-semibold text-sm border border-brand-deep shadow-offset-sun hover:bg-brand-deep transition-colors"
              >
                <span>Request Admission Info</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`tel:${profile.mobileRaw}`}
                className="inline-flex items-center gap-2 px-4 py-3 bg-card text-ink font-semibold text-sm border border-border-strong hover:bg-surface transition-colors"
              >
                <Phone className="w-4 h-4 text-brand" aria-hidden="true" />
                <span>Call {profile.mobileDisplay}</span>
              </a>

              <a
                href={profile.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-surface text-ink-muted font-medium text-sm border border-border hover:text-ink hover:border-border-strong transition-colors"
              >
                <Compass className="w-4 h-4 text-sun-burnt" aria-hidden="true" />
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Framed Identity Card with Interactive Detail Tabs + Lightbox */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border-strong shadow-offset-deep">
              {/* Interactive Tab Switcher */}
              <div
                className="grid grid-cols-3 border-b border-border bg-surface text-xs font-technical font-semibold"
                role="tablist"
                aria-label="Campus showcase details"
              >
                {(
                  [
                    { id: 'crest', label: 'Brand Crest' },
                    { id: 'campus', label: 'Campus Fact Sheet' },
                    { id: 'visit', label: 'Parent Visit Guide' },
                  ] as const
                ).map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-3 px-2 text-center border-r last:border-r-0 border-border transition-colors ${
                        selected
                          ? 'bg-card text-brand-deep border-b-2 border-b-brand'
                          : 'text-ink-muted hover:text-ink hover:bg-canvas'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              {activeTab === 'crest' && (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="relative bg-canvas border border-border p-4 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="group w-full flex flex-col items-center focus-visible:outline-brand"
                      aria-label="Open full-screen preview of Vision Smart Kidz Pre-School official crest"
                    >
                      <img
                        src={profile.logoUrl}
                        alt={`${profile.emblemTitle} official preschool emblem`}
                        className="w-full max-w-[260px] aspect-square object-contain logo-multiply transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                      <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-surface border border-border text-[11px] font-technical text-ink-muted group-hover:text-brand-deep group-hover:border-brand transition-colors">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                        Tap to Inspect Crest Sheet
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1 border-t border-border text-xs">
                    <div>
                      <div className="font-semibold text-ink">{profile.emblemTitle}</div>
                      <div className="font-technical text-ink-subtle mt-0.5">
                        {profile.locality} · {profile.city}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-brand-tint border border-brand text-brand-deep font-technical font-semibold shrink-0">
                      PIN {profile.pincode}
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'campus' && (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-editorial font-bold text-lg text-ink">Verified Record</span>
                    <span className="font-technical text-[11px] px-2 py-0.5 bg-sun-tint border border-sun text-ink font-semibold">
                      OPEN ENQUIRY
                    </span>
                  </div>
                  <dl className="divide-y divide-border text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-technical text-xs uppercase text-ink-subtle">Listed Name</dt>
                      <dd className="text-right font-medium text-ink">{profile.shortName}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-technical text-xs uppercase text-ink-subtle">Category</dt>
                      <dd className="text-right font-medium text-ink">{profile.categoryLabel}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-technical text-xs uppercase text-ink-subtle">Locality</dt>
                      <dd className="text-right font-medium text-ink">{profile.locality}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-technical text-xs uppercase text-ink-subtle">Coordinates</dt>
                      <dd className="text-right font-technical text-xs text-brand-deep">
                        {profile.lat.toFixed(6)}, {profile.lon.toFixed(6)}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-technical text-xs uppercase text-ink-subtle">Phone</dt>
                      <dd className="text-right font-technical text-xs font-semibold text-ink">
                        {profile.mobileDisplay}
                      </dd>
                    </div>
                  </dl>
                  <p className="text-xs text-ink-muted bg-surface border border-border p-3 leading-relaxed">
                    {profile.timingsDisclosure}
                  </p>
                </div>
              )}

              {activeTab === 'visit' && (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="border-b border-border pb-3">
                    <span className="font-editorial font-bold text-lg text-ink">
                      What to Ask on Your Campus Visit
                    </span>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-muted">
                    <li className="flex items-start gap-2.5">
                      <span className="font-technical text-xs font-bold px-1.5 py-0.5 bg-brand text-canvas mt-0.5">
                        01
                      </span>
                      <span>
                        Confirm age-appropriate batch placement across Playgroup, Nursery, Jr. KG, or Sr. KG.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-technical text-xs font-bold px-1.5 py-0.5 bg-brand text-canvas mt-0.5">
                        02
                      </span>
                      <span>
                        Check current morning preschool hours and afternoon Day Care availability with the office.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-technical text-xs font-bold px-1.5 py-0.5 bg-brand text-canvas mt-0.5">
                        03
                      </span>
                      <span>
                        Review official fee terms, admission documents, and pickup/drop-off safety routines in person.
                      </span>
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={onEnquireClick}
                    className="w-full py-2.5 px-4 bg-brand-deep text-canvas text-sm font-semibold hover:bg-brand transition-colors"
                  >
                    Schedule Campus Visit Now
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Full-Screen Crest & Identity Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="bg-canvas border-2 border-brand-deep shadow-offset-sun max-w-lg w-full p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
              <div>
                <h2 id="lightbox-title" className="font-editorial font-bold text-xl text-ink">
                  {profile.emblemTitle}
                </h2>
                <p className="font-technical text-xs text-ink-muted mt-0.5">
                  Official School Crest · {profile.addressLine}, {profile.locality}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-9 h-9 border border-border-strong bg-surface flex items-center justify-center text-ink hover:bg-brand hover:text-canvas transition-colors"
                aria-label="Close lightbox preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-card border border-border p-4 flex items-center justify-center">
              <img
                src={profile.logoUrl}
                alt={`${profile.emblemTitle} high-resolution crest`}
                className="w-full max-w-[340px] aspect-square object-contain logo-multiply"
              />
            </div>

            <div className="bg-surface border border-border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-technical">
              <span className="text-ink font-semibold">{profile.mobileDisplay}</span>
              <span className="text-ink-muted">
                {profile.lat.toFixed(6)}° N, {profile.lon.toFixed(6)}° E
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
