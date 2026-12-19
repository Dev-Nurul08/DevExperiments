import { useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  Navigation,
  Route,
} from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface LocationArrivalProps {
  school: SchoolProfile;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onOpenDirectionModal: () => void;
}

type ArrivalTab = 'forbesganj' | 'landmark' | 'hours';
type MapView = 'guide' | 'embed' | 'coords';

export function LocationArrival({
  school,
  copiedKey,
  onCopy,
  onOpenDirectionModal,
}: LocationArrivalProps) {
  const [arrivalTab, setArrivalTab] = useState<ArrivalTab>('forbesganj');
  const [mapView, setMapView] = useState<MapView>('guide');

  const gpsText = `${school.coordinates.lat}, ${school.coordinates.lon}`;
  const googleEmbedSrc = `https://maps.google.com/maps?q=${school.coordinates.lat},${school.coordinates.lon}&z=15&output=embed`;

  return (
    <section id="location" className="py-14 sm:py-20 bg-surface border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              05 / Location & Campus Arrival Guide
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              Finding the Shankarpur Campus
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onCopy('address', school.address.formatted)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-card border border-ink text-xs font-mono font-semibold hover:bg-paper transition-colors"
            >
              {copiedKey === 'address' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-saffron" />
                  <span>Copy Address</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onCopy('gps', gpsText)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-card border border-ink text-xs font-mono font-semibold hover:bg-paper transition-colors"
            >
              {copiedKey === 'gps' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span>GPS Copied</span>
                </>
              ) : (
                <>
                  <Compass className="w-3.5 h-3.5 text-primary" />
                  <span>Copy GPS</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenDirectionModal}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white border border-ink text-xs font-mono font-semibold hover:bg-deep transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Direction Card</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Arrival Details & Tabs */}
          <div className="lg:col-span-5 bg-card border border-ink frame-offset flex flex-col justify-between">
            <div>
              <div className="p-5 sm:p-6 border-b border-border space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase text-saffron font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>Postal & Landmark Address</span>
                </div>
                <p className="text-base font-medium text-ink leading-relaxed">
                  {school.address.street}
                </p>
                <p className="text-sm text-muted">
                  <strong className="text-ink">{school.address.landmark}</strong> · PO-{' '}
                  {school.address.postOffice}, PS- {school.address.policeStation}, Distt.{' '}
                  {school.address.district}, {school.address.state} – {school.address.pincode}
                </p>
              </div>

              {/* Arrival Mode Tabs */}
              <div className="border-b border-border bg-surface grid grid-cols-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setArrivalTab('forbesganj')}
                  className={`py-3 px-2 font-semibold border-r border-border transition-colors ${
                    arrivalTab === 'forbesganj'
                      ? 'bg-deep text-white'
                      : 'text-ink hover:bg-card'
                  }`}
                >
                  Via Forbesganj
                </button>
                <button
                  type="button"
                  onClick={() => setArrivalTab('landmark')}
                  className={`py-3 px-2 font-semibold border-r border-border transition-colors ${
                    arrivalTab === 'landmark'
                      ? 'bg-deep text-white'
                      : 'text-ink hover:bg-card'
                  }`}
                >
                  Landmark Cue
                </button>
                <button
                  type="button"
                  onClick={() => setArrivalTab('hours')}
                  className={`py-3 px-2 font-semibold transition-colors ${
                    arrivalTab === 'hours' ? 'bg-deep text-white' : 'text-ink hover:bg-card'
                  }`}
                >
                  Gate Hours
                </button>
              </div>

              <div className="p-5 sm:p-6 min-h-[168px]">
                {arrivalTab === 'forbesganj' && (
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2 font-semibold text-ink">
                      <Route className="w-4 h-4 text-primary" />
                      <span>Saifganj – Mahthawa Road Approach</span>
                    </div>
                    <p className="text-muted leading-relaxed">
                      Accessible via Forbesganj and Parwaha connecting road along Saifganj –
                      Mahthawa Road toward Shankarpur in Araria district.
                    </p>
                    <p className="font-mono text-xs text-primary">
                      Pin Code: {school.address.pincode} · Police Station: {school.address.policeStation}
                    </p>
                  </div>
                )}

                {arrivalTab === 'landmark' && (
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2 font-semibold text-ink">
                      <MapPin className="w-4 h-4 text-saffron" />
                      <span>Near Shankarpur Petrol Pump</span>
                    </div>
                    <p className="text-muted leading-relaxed">
                      When arriving at Shankarpur on Saifganj – Mahthawa Road, ask for{' '}
                      <strong className="text-ink">Shankarpur Petrol Pump</strong> — the campus sits
                      right near this primary landmark under PO Parwaha.
                    </p>
                    <p className="font-mono text-xs text-muted">
                      Need guidance on arrival? Call {school.contact.phoneDisplay}.
                    </p>
                  </div>
                )}

                {arrivalTab === 'hours' && (
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2 font-semibold text-ink">
                      <Clock className="w-4 h-4 text-ochre" />
                      <span>Admissions & Parent Visit Window</span>
                    </div>
                    <ul className="space-y-1.5 text-muted">
                      {school.timings.map((t) => (
                        <li key={t.days} className="flex items-center justify-between">
                          <span>{t.days}</span>
                          <span className="font-mono text-xs font-semibold text-ink">{t.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-surface border-t border-border flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs text-muted">
                GPS: <span className="text-ink font-semibold">{gpsText}</span>
              </div>
              <a
                href={school.coordinates.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline"
              >
                <span>Launch Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Interactive Map / Street Guide / Coordinate Switcher */}
          <div className="lg:col-span-7 bg-card border border-ink frame-offset-gold flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-deep text-paper border-b border-ink">
              <div className="flex items-center gap-2 font-mono text-xs">
                <MapIcon className="w-4 h-4 text-ochre" />
                <span>Interactive Map & Route View</span>
              </div>

              <div role="tablist" aria-label="Map view mode" className="flex border border-paper/30 font-mono text-xs">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapView === 'guide'}
                  onClick={() => setMapView('guide')}
                  className={`px-3 py-1.5 transition-colors ${
                    mapView === 'guide' ? 'bg-ochre text-ink font-semibold' : 'text-paper hover:bg-primary'
                  }`}
                >
                  Street Guide
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapView === 'embed'}
                  onClick={() => setMapView('embed')}
                  className={`px-3 py-1.5 border-l border-paper/30 transition-colors ${
                    mapView === 'embed' ? 'bg-ochre text-ink font-semibold' : 'text-paper hover:bg-primary'
                  }`}
                >
                  Live Map
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mapView === 'coords'}
                  onClick={() => setMapView('coords')}
                  className={`px-3 py-1.5 border-l border-paper/30 transition-colors ${
                    mapView === 'coords' ? 'bg-ochre text-ink font-semibold' : 'text-paper hover:bg-primary'
                  }`}
                >
                  Pin Data
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[340px] flex flex-col">
              {mapView === 'guide' && (
                <div className="flex-1 p-5 sm:p-6 bg-paper flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-xs font-mono text-muted">
                    <span>SCHEMATIC ROUTE GUIDE · NOT TO SCALE</span>
                    <span className="text-primary font-semibold">{school.coordinates.confidenceLabel}</span>
                  </div>

                  {/* Editorial Vector Route Schematic */}
                  <svg
                    viewBox="0 0 640 260"
                    className="w-full h-56 border border-border bg-card"
                    role="img"
                    aria-label="Schematic route guide from Forbesganj and Parwaha via Saifganj-Mahthawa Road to Shivaay International School near Shankarpur Petrol Pump"
                  >
                    <rect x="0" y="0" width="640" height="260" fill="#FFFDF9" />
                    {/* Subtle architectural grid */}
                    <line x1="0" y1="65" x2="640" y2="65" stroke="#EFE8DA" strokeWidth="1" />
                    <line x1="0" y1="130" x2="640" y2="130" stroke="#EFE8DA" strokeWidth="1" />
                    <line x1="0" y1="195" x2="640" y2="195" stroke="#EFE8DA" strokeWidth="1" />
                    <line x1="160" y1="0" x2="160" y2="260" stroke="#EFE8DA" strokeWidth="1" />
                    <line x1="320" y1="0" x2="320" y2="260" stroke="#EFE8DA" strokeWidth="1" />
                    <line x1="480" y1="0" x2="480" y2="260" stroke="#EFE8DA" strokeWidth="1" />

                    {/* Main Saifganj - Mahthawa Road axis */}
                    <line
                      x1="48"
                      y1="150"
                      x2="592"
                      y2="150"
                      stroke="#141414"
                      strokeWidth="8"
                      strokeLinecap="square"
                    />
                    <line
                      x1="56"
                      y1="150"
                      x2="584"
                      y2="150"
                      stroke="#FAF7F0"
                      strokeWidth="2"
                      strokeDasharray="10 8"
                    />

                    {/* Road Label */}
                    <rect x="210" y="168" width="220" height="24" fill="#F1EAE0" stroke="#DCD3C1" />
                    <text
                      x="320"
                      y="184"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                      fontWeight="600"
                      fill="#141414"
                    >
                      SAIFGANJ – MAHTHAWA RD.
                    </text>

                    {/* Node 1: Forbesganj / Parwaha Approach */}
                    <circle cx="90" cy="150" r="10" fill="#083D26" stroke="#FAF7F0" strokeWidth="2" />
                    <rect x="34" y="96" width="124" height="36" fill="#F1EAE0" stroke="#141414" />
                    <text
                      x="96"
                      y="112"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="11"
                      fontWeight="700"
                      fill="#141414"
                    >
                      Forbesganj / Parwaha
                    </text>
                    <text
                      x="96"
                      y="125"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      fill="#524E46"
                    >
                      APPROACH CORRIDOR
                    </text>

                    {/* Node 2: Shankarpur Petrol Pump */}
                    <circle cx="320" cy="150" r="10" fill="#C44906" stroke="#FAF7F0" strokeWidth="2" />
                    <rect x="234" y="94" width="172" height="36" fill="#FFFDF9" stroke="#C44906" />
                    <text
                      x="320"
                      y="110"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="11"
                      fontWeight="700"
                      fill="#C44906"
                    >
                      Shankarpur Petrol Pump
                    </text>
                    <text
                      x="320"
                      y="123"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      fill="#524E46"
                    >
                      PRIMARY LANDMARK
                    </text>

                    {/* Node 3: Shivaay International School */}
                    <line x1="505" y1="150" x2="505" y2="96" stroke="#0C5E3B" strokeWidth="3" />
                    <circle cx="505" cy="150" r="8" fill="#B48605" stroke="#141414" strokeWidth="2" />
                    <rect x="415" y="28" width="194" height="68" fill="#0C5E3B" stroke="#141414" />
                    <text
                      x="512"
                      y="50"
                      textAnchor="middle"
                      fontFamily="Fraunces, Georgia, serif"
                      fontSize="13"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      Shivaay International
                    </text>
                    <text
                      x="512"
                      y="66"
                      textAnchor="middle"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="10"
                      fill="#FAF7F0"
                    >
                      Shankarpur Campus · 854318
                    </text>
                    <text
                      x="512"
                      y="82"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="9"
                      fill="#F1EAE0"
                    >
                      {school.coordinates.lat}° N, {school.coordinates.lon}° E
                    </text>
                  </svg>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span>
                      Switch to <strong className="text-ink">Live Map</strong> to pan & zoom
                      satellite/street tiles.
                    </span>
                    <button
                      type="button"
                      onClick={() => setMapView('embed')}
                      className="font-mono font-semibold text-primary hover:underline"
                    >
                      View Live Map →
                    </button>
                  </div>
                </div>
              )}

              {mapView === 'embed' && (
                <div className="flex-1 flex flex-col">
                  <iframe
                    title="Shivaay International School Shankarpur Map"
                    src={googleEmbedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full flex-1 min-h-[300px] border-0"
                  />
                  <div className="px-4 py-2.5 bg-surface border-t border-border flex items-center justify-between text-xs font-mono">
                    <span className="text-muted">Centered on {gpsText}</span>
                    <a
                      href={school.coordinates.mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary font-semibold hover:underline"
                    >
                      Open External Directions →
                    </a>
                  </div>
                </div>
              )}

              {mapView === 'coords' && (
                <div className="flex-1 p-5 sm:p-6 bg-paper grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
                  <div className="p-4 bg-card border border-border space-y-1">
                    <div className="font-mono text-[11px] uppercase text-muted">Latitude / Longitude</div>
                    <div className="font-mono text-base font-semibold text-ink">{gpsText}</div>
                    <div className="text-xs text-primary font-mono">{school.coordinates.confidenceLabel}</div>
                  </div>
                  <div className="p-4 bg-card border border-border space-y-1">
                    <div className="font-mono text-[11px] uppercase text-muted">Administrative Area</div>
                    <div className="font-semibold text-ink">
                      PO {school.address.postOffice} · PS {school.address.policeStation}
                    </div>
                    <div className="text-xs text-muted">
                      Distt. {school.address.district}, {school.address.state} {school.address.pincode}
                    </div>
                  </div>
                  <div className="p-4 bg-card border border-border space-y-1 sm:col-span-2">
                    <div className="font-mono text-[11px] uppercase text-muted">Full Verified String</div>
                    <div className="text-sm text-ink leading-relaxed">{school.address.formatted}</div>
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
