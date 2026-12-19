import { useEffect, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  QrCode,
  X,
} from 'lucide-react';
import { ARRIVAL_ROUTES } from '../data/fallbackSchoolData';
import { useClipboard } from '../hooks/useClipboard';
import type { SchoolProfile } from '../types/school';

interface LocationSectionProps {
  profile: SchoolProfile;
}

type MapViewMode = 'embed' | 'guide';

export function LocationSection({ profile }: LocationSectionProps) {
  const [arrivalId, setArrivalId] = useState<string>(ARRIVAL_ROUTES[0].id);
  const [viewMode, setViewMode] = useState<MapViewMode>('embed');
  const [directionModalOpen, setDirectionModalOpen] = useState(false);
  const { copiedKey, copyText } = useClipboard();

  useEffect(() => {
    if (!directionModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDirectionModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [directionModalOpen]);

  const activeRoute = ARRIVAL_ROUTES.find((r) => r.id === arrivalId) ?? ARRIVAL_ROUTES[0];
  const gpsPair = `${profile.lat.toFixed(6)}, ${profile.lon.toFixed(6)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${(profile.lon - 0.007).toFixed(6)}%2C${(
    profile.lat - 0.006
  ).toFixed(6)}%2C${(profile.lon + 0.007).toFixed(6)}%2C${(profile.lat + 0.006).toFixed(
    6
  )}&layer=mapnik&marker=${profile.lat.toFixed(6)}%2C${profile.lon.toFixed(6)}`;

  return (
    <section id="location" className="border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-technical text-xs uppercase tracking-widest text-brand font-semibold">
              04 / Location, GPS &amp; Directions
            </div>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink leading-tight">
              Find Us Easily on Moshi Road, Borhadewadi
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Copy the exact campus address or GPS pin in one tap, explore local arrival corridors, or open a quick
              pocket Direction Card for family drop-offs.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDirectionModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-deep text-canvas text-xs sm:text-sm font-semibold border border-brand-deep shadow-offset-sun hover:bg-brand transition-colors shrink-0"
          >
            <QrCode className="w-4 h-4 text-sun" aria-hidden="true" />
            <span>Open Quick Direction Card</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Address, 1-Tap Copy Buttons & Arrival Mode Tabs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-card border border-border-strong shadow-offset p-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <div className="font-technical text-[11px] uppercase tracking-wider text-ink-subtle">
                    Verified Campus Address
                  </div>
                  <div className="font-editorial font-bold text-lg text-ink leading-snug">
                    {profile.addressLine}, {profile.locality}
                  </div>
                  <div className="text-sm text-ink-muted">
                    {profile.city}, {profile.state} — {profile.pincode}
                  </div>
                </div>
              </div>

              <div className="bg-surface border border-border p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="font-technical text-[10px] uppercase text-ink-subtle">GPS Pin</div>
                  <div className="font-technical text-xs sm:text-sm font-semibold text-brand-deep">
                    {profile.lat.toFixed(6)}° N, {profile.lon.toFixed(6)}° E
                  </div>
                </div>
                <span className="font-technical text-[11px] px-2 py-0.5 bg-sun-tint border border-sun text-ink">
                  {profile.mapConfidencePercent}% Match
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText('address', profile.fullAddress)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-surface border border-border-strong text-xs font-technical font-semibold text-ink hover:bg-brand hover:text-canvas transition-colors"
                >
                  {copiedKey === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText('gps', gpsPair)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-surface border border-border-strong text-xs font-technical font-semibold text-ink hover:bg-brand hover:text-canvas transition-colors"
                >
                  {copiedKey === 'gps' ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GPS Copied</span>
                    </>
                  ) : (
                    <>
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy GPS</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Arrival Mode Tabs */}
            <div className="bg-surface border border-border p-5 space-y-4">
              <div className="font-technical text-xs uppercase tracking-wider text-ink-subtle font-semibold">
                Arrival Corridor Guide
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Arrival routes">
                {ARRIVAL_ROUTES.map((route) => {
                  const active = route.id === arrivalId;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setArrivalId(route.id)}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-brand text-canvas border-brand-deep'
                          : 'bg-card border-border text-ink-muted hover:text-ink'
                      }`}
                    >
                      {route.label}
                    </button>
                  );
                })}
              </div>

              <div className="bg-card border border-border p-4 space-y-2">
                <div className="font-technical text-xs font-semibold text-brand-deep">
                  {activeRoute.corridor}
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{activeRoute.summary}</p>
                <p className="text-xs font-technical text-ink-subtle pt-1 border-t border-border">
                  Tip: {activeRoute.pinTip}
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel: Live Map / Street Guide View Switcher */}
          <div className="lg:col-span-7 bg-card border border-border-strong shadow-offset-deep">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-surface border-b border-border">
              <div className="inline-flex border border-border-strong bg-card" role="tablist" aria-label="Map view switcher">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'embed'}
                  onClick={() => setViewMode('embed')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-technical font-semibold transition-colors ${
                    viewMode === 'embed' ? 'bg-brand text-canvas' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Interactive Map</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'guide'}
                  onClick={() => setViewMode('guide')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-technical font-semibold border-l border-border-strong transition-colors ${
                    viewMode === 'guide' ? 'bg-brand text-canvas' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Street &amp; Pin Guide</span>
                </button>
              </div>

              <a
                href={profile.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-technical font-semibold text-brand-deep hover:underline"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {viewMode === 'embed' ? (
              <div className="relative bg-surface">
                <iframe
                  title="Smartkidz Preschool Borhadewadi Moshi Map"
                  src={osmEmbedUrl}
                  className="w-full h-[340px] sm:h-[390px] border-0 block"
                  loading="lazy"
                />
                <div className="px-4 py-2.5 bg-card border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs font-technical text-ink-muted">
                  <span>Pin: {profile.addressLine}, {profile.locality}</span>
                  <span>{gpsPair}</span>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8 space-y-5 min-h-[390px] flex flex-col justify-between bg-card">
                <div className="space-y-4">
                  <div className="inline-block px-2.5 py-1 bg-sun-tint border border-sun font-technical text-xs font-semibold text-ink">
                    STRUCTURED CAMPUS PIN SHEET
                  </div>
                  <h3 className="font-editorial font-bold text-2xl text-ink">{profile.name}</h3>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="p-3 bg-surface border border-border">
                      <dt className="font-technical text-[11px] uppercase text-ink-subtle">Street Parcel</dt>
                      <dd className="font-semibold text-ink mt-1">{profile.addressLine}</dd>
                    </div>
                    <div className="p-3 bg-surface border border-border">
                      <dt className="font-technical text-[11px] uppercase text-ink-subtle">Neighbourhood</dt>
                      <dd className="font-semibold text-ink mt-1">{profile.locality}</dd>
                    </div>
                    <div className="p-3 bg-surface border border-border">
                      <dt className="font-technical text-[11px] uppercase text-ink-subtle">Municipality &amp; PIN</dt>
                      <dd className="font-semibold text-ink mt-1">
                        {profile.city} · {profile.pincode}
                      </dd>
                    </div>
                    <div className="p-3 bg-surface border border-border">
                      <dt className="font-technical text-[11px] uppercase text-ink-subtle">Exact Coordinates</dt>
                      <dd className="font-technical font-semibold text-brand-deep mt-1">{gpsPair}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                  <a
                    href={profile.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand text-canvas text-xs font-semibold hover:bg-brand-deep transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Launch Turn-by-Turn Navigation</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setDirectionModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface border border-border-strong text-xs font-semibold text-ink hover:bg-canvas transition-colors"
                  >
                    <span>Show Pocket Direction Card</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Direction Card Modal */}
      {directionModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="direction-card-title"
          onClick={() => setDirectionModalOpen(false)}
        >
          <div
            className="bg-canvas border-2 border-brand-deep shadow-offset-sun max-w-md w-full p-5 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
              <div>
                <div className="font-technical text-[11px] uppercase tracking-wider text-brand font-semibold">
                  Pocket Direction Card
                </div>
                <h3 id="direction-card-title" className="font-editorial font-bold text-xl text-ink mt-0.5">
                  {profile.shortName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDirectionModalOpen(false)}
                className="w-9 h-9 border border-border-strong bg-surface flex items-center justify-center text-ink hover:bg-brand hover:text-canvas transition-colors"
                aria-label="Close direction card"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-card border border-border p-4 space-y-3 text-sm">
              <div>
                <div className="font-technical text-[10px] uppercase text-ink-subtle">Address</div>
                <div className="font-semibold text-ink mt-0.5">{profile.fullAddress}</div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                <div>
                  <div className="font-technical text-[10px] uppercase text-ink-subtle">GPS Coordinates</div>
                  <div className="font-technical text-xs font-semibold text-brand-deep mt-0.5">{gpsPair}</div>
                </div>
                <div>
                  <div className="font-technical text-[10px] uppercase text-ink-subtle">Campus Phone</div>
                  <a
                    href={`tel:${profile.mobileRaw}`}
                    className="inline-flex items-center gap-1 font-technical text-xs font-semibold text-ink mt-0.5 hover:underline"
                  >
                    <Phone className="w-3 h-3 text-brand" />
                    {profile.mobileDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => copyText('modal-addr', `${profile.shortName}\n${profile.fullAddress}\nGPS: ${gpsPair}\nPhone: ${profile.mobileDisplay}`)}
                className="py-2.5 px-3 bg-surface border border-border-strong text-xs font-technical font-semibold text-ink hover:bg-card transition-colors inline-flex items-center justify-center gap-1.5"
              >
                {copiedKey === 'modal-addr' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'modal-addr' ? 'Copied Card' : 'Copy Full Card'}</span>
              </button>
              <a
                href={profile.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 bg-brand text-canvas text-xs font-semibold border border-brand-deep hover:bg-brand-deep transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
