import { useEffect, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowUpRightIcon, CloseIcon, MapPinIcon, MorphCopyIcon } from "./Icons";
import { OriginButton, SkeletonBlock, SpringGliderTabs } from "./MotionPrimitives";

type MapMode = "osm" | "schematic" | "google";

interface LocationSectionProps {
  hospital: HospitalProfile;
  copiedKey: string | null;
  onCopy: (key: string, value: string, label?: string) => void;
}

export function LocationSection({ hospital, copiedKey, onCopy }: LocationSectionProps) {
  const [mapMode, setMapMode] = useState<MapMode>("osm");
  const [activeArrivalId, setActiveArrivalId] = useState<string>(
    hospital.arrivalGuides[0]?.id || "auto-cab"
  );
  const [driverCardOpen, setDriverCardOpen] = useState(false);
  const [mapLoading, setMapLoading] = useState(true);

  const gpsText = `${hospital.coordinates.lat}, ${hospital.coordinates.lon}`;
  const activeGuide =
    hospital.arrivalGuides.find((g) => g.id === activeArrivalId) || hospital.arrivalGuides[0];

  useEffect(() => {
    if (mapMode === "schematic") {
      setMapLoading(false);
      return undefined;
    }
    setMapLoading(true);
    const fallback = window.setTimeout(() => setMapLoading(false), 1600);
    return () => window.clearTimeout(fallback);
  }, [mapMode]);

  useEffect(() => {
    if (!driverCardOpen) return undefined;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDriverCardOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [driverCardOpen]);

  return (
    <section id="location" className="bg-paper border-b border-crest-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Address, Copy Chips, Arrival Corridor Tabs & Driver Direction Card */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between bg-blush border border-crest-border p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
                04 / Location &amp; Arrival
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                Samratnagar, Nanded
              </h2>

              <address className="not-italic text-sm sm:text-base text-ink leading-relaxed border-l-2 border-plum pl-4 py-1">
                <strong>{hospital.name}</strong>
                <br />
                Anna Bhau Sathe Chowk, Samratnagar,
                <br />
                {hospital.address.city}, {hospital.address.state} &ndash; {hospital.address.pincode}, India
              </address>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onCopy("address", `${hospital.name}, ${hospital.address.full}`, "Address")}
                  className="inline-flex items-center gap-2 bg-white hover:bg-paper border border-crest-border hover:border-plum text-ink text-xs font-semibold px-3.5 py-2.5 transition-colors min-h-[40px]"
                >
                  <MorphCopyIcon copied={copiedKey === "address"} className="w-3.5 h-3.5 text-plum shrink-0" />
                  <span>{copiedKey === "address" ? "Address Copied" : "Copy Address"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onCopy("gps", gpsText, "GPS Coordinates")}
                  className="inline-flex items-center gap-2 bg-white hover:bg-paper border border-crest-border hover:border-plum text-ink text-xs font-mono font-medium px-3.5 py-2.5 transition-colors min-h-[40px]"
                >
                  <span>{gpsText}</span>
                  <span className="text-plum font-semibold">
                    {copiedKey === "gps" ? "Copied" : "Copy GPS"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setDriverCardOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-paper border border-plum text-plum text-xs font-semibold px-3.5 py-2.5 transition-colors min-h-[40px]"
                >
                  <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Driver Direction Card</span>
                </button>
              </div>
            </div>

            {activeGuide && (
              <div className="pt-5 border-t border-crest-border space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                    Arrival Mode
                  </p>
                  <SpringGliderTabs
                    items={hospital.arrivalGuides.map((g) => ({ id: g.id, label: g.label }))}
                    activeId={activeGuide.id}
                    onChange={setActiveArrivalId}
                    ariaLabel="Arrival Mode"
                  />
                </div>

                <div className="bg-white border border-crest-border p-4 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-plum font-semibold">
                    {activeGuide.corridor}
                  </p>
                  <p className="text-sm text-ink leading-relaxed">{activeGuide.summary}</p>
                  <p className="text-xs text-muted pt-1.5 border-t border-crest-border/70">
                    <strong className="text-ink">Landmark:</strong> {activeGuide.landmarkTip}
                  </p>
                </div>

                <div className="pt-1">
                  <a
                    href={hospital.mapLinks.googleSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-plum hover:bg-plum-dark text-paper text-sm font-semibold py-3.5 px-5 min-h-[48px] transition-colors"
                  >
                    <span>Open Directions in Google Maps</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Map View Switcher */}
          <div className="lg:col-span-7 min-w-0 flex flex-col bg-white border border-crest-border p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
              <div className="text-xs font-mono text-muted">
                MAP VIEW &middot; {hospital.name.toUpperCase()} ({hospital.address.pincode})
              </div>
              <SpringGliderTabs
                items={[
                  { id: "osm", label: "Street Map" },
                  { id: "schematic", label: "Local Guide" },
                  { id: "google", label: "Google Embed" }
                ]}
                activeId={mapMode}
                onChange={(id) => setMapMode(id as MapMode)}
                ariaLabel="Map Source Switcher"
              />
            </div>

            <div className="relative flex-1 min-h-[340px] sm:min-h-[430px] bg-blush border border-crest-border overflow-hidden">
              {mapMode === "schematic" ? (
                <div className="w-full h-full min-h-[340px] sm:min-h-[430px] bg-paper p-5 sm:p-8 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-crest-border pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-plum font-semibold">
                      Samratnagar Architectural Guide
                    </span>
                    <span className="font-mono text-xs text-teal-care font-semibold">
                      {hospital.coordinates.lat}&deg; N &middot; {hospital.coordinates.lon}&deg; E ({hospital.mapConfidencePct}%)
                    </span>
                  </div>

                  <div className="my-4 flex-1 flex items-center justify-center">
                    <svg
                      viewBox="0 0 560 250"
                      className="w-full max-w-lg h-auto border border-crest-border bg-blush"
                      role="img"
                      aria-label="Schematic of Anna Bhau Sathe Chowk and Samratnagar in Nanded"
                    >
                      <line x1="0" y1="60" x2="560" y2="60" stroke="#DCD0DC" strokeWidth="1" />
                      <line x1="0" y1="190" x2="560" y2="190" stroke="#DCD0DC" strokeWidth="1" />
                      <line x1="140" y1="0" x2="140" y2="250" stroke="#DCD0DC" strokeWidth="1" />
                      <line x1="420" y1="0" x2="420" y2="250" stroke="#DCD0DC" strokeWidth="1" />
                      <rect x="0" y="114" width="560" height="24" fill="#FCF9F5" stroke="#DCD0DC" strokeWidth="1.5" />
                      <rect x="242" y="0" width="24" height="250" fill="#FCF9F5" stroke="#DCD0DC" strokeWidth="1.5" />
                      <circle cx="254" cy="126" r="20" fill="#F4EEF4" stroke="#6D286B" strokeWidth="2.5" />
                      <text x="254" y="168" textAnchor="middle" fill="#221F4B" fontSize="11" fontFamily="monospace" fontWeight="700">
                        ANNA BHAU SATHE CHOWK
                      </text>
                      <text x="20" y="130" fill="#584E65" fontSize="10" fontFamily="sans-serif" fontWeight="600">
                        SAMRATNAGAR APPROACH
                      </text>
                      <text x="410" y="130" fill="#584E65" fontSize="10" fontFamily="sans-serif" fontWeight="600">
                        NANDED 431602
                      </text>
                      <rect x="292" y="54" width="194" height="46" fill="#221F4B" stroke="#E5A94C" strokeWidth="2" />
                      <text x="389" y="75" textAnchor="middle" fill="#FCF9F5" fontSize="12" fontFamily="serif" fontWeight="700">
                        RAINBOW HOSPITAL
                      </text>
                      <text x="389" y="90" textAnchor="middle" fill="#E5A94C" fontSize="9.5" fontFamily="monospace">
                        Samratnagar · Nanded
                      </text>
                      <g className="pin-squash-bounce">
                        <circle cx="292" cy="100" r="7" fill="#C8434A" stroke="#FCF9F5" strokeWidth="2" />
                      </g>
                    </svg>
                  </div>

                  <p className="text-xs text-muted">
                    Ask Nanded drivers for{" "}
                    <strong className="text-ink">Rainbow Hospital, Anna Bhau Sathe Chowk, Samratnagar</strong>.
                  </p>
                </div>
              ) : (
                <>
                  {mapLoading && (
                    <div
                      className="absolute inset-0 z-10 bg-paper p-6 flex flex-col justify-between pointer-events-none"
                      aria-hidden="true"
                    >
                      <div className="flex items-center justify-between">
                        <SkeletonBlock className="h-4 w-44" />
                        <SkeletonBlock className="h-4 w-28" />
                      </div>
                      <div className="grid grid-cols-3 gap-3 my-4 flex-1">
                        <SkeletonBlock className="h-full w-full" />
                        <SkeletonBlock className="h-full w-full" />
                        <SkeletonBlock className="h-full w-full" />
                      </div>
                      <SkeletonBlock className="h-4 w-64" />
                    </div>
                  )}
                  <iframe
                    title="Map showing Rainbow Hospital at Anna Bhau Sathe Chowk, Samratnagar, Nanded"
                    src={mapMode === "osm" ? hospital.mapLinks.osmEmbed : hospital.mapLinks.googleEmbed}
                    onLoad={() => setMapLoading(false)}
                    className="w-full h-full min-h-[340px] sm:min-h-[430px] border-0 block"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </>
              )}
            </div>

            <p className="px-1 pt-3 text-xs text-muted flex flex-wrap items-center justify-between gap-2">
              <span>Centered at Anna Bhau Sathe Chowk, Samratnagar, Nanded ({gpsText}).</span>
              <a
                href={hospital.mapLinks.googleSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-plum font-semibold hover:underline"
              >
                Launch full-screen map &rarr;
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* High-Contrast Driver Direction Card Modal */}
      {driverCardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Driver Direction Card"
          className="fixed inset-0 z-50 bg-indigo-ink/85 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setDriverCardOpen(false)}
        >
          <div
            className="bg-paper border-2 border-amber-crest max-w-md w-full p-6 sm:p-7 space-y-5 stamp-exaggerate"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-crest-border pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-plum font-semibold">
                Driver Direction Card
              </span>
              <button
                type="button"
                onClick={() => setDriverCardOpen(false)}
                className="w-11 h-11 inline-flex items-center justify-center border border-crest-border bg-white text-ink hover:border-plum"
                aria-label="Close direction card"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-blush border border-plum p-5 space-y-3">
              <h3 className="font-serif text-3xl font-bold text-ink">{hospital.name}</h3>
              <p className="text-base font-semibold text-ink leading-snug">
                Anna Bhau Sathe Chowk, Samratnagar, Nanded, Maharashtra &ndash; {hospital.address.pincode}
              </p>
              <p className="font-mono text-xs text-plum font-semibold pt-2 border-t border-crest-border">
                HELPLINE: {hospital.contact.mobile} &middot; GPS: {gpsText}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <OriginButton
                type="button"
                onClick={() =>
                  onCopy("driver", `${hospital.name}, ${hospital.address.full} (${hospital.contact.mobile})`, "Driver slip")
                }
                className="flex-1 bg-plum hover:bg-plum-dark text-paper text-xs font-semibold uppercase tracking-wider py-3.5 px-4 min-h-[46px]"
              >
                {copiedKey === "driver" ? "Slip Copied" : "Copy Slip"}
              </OriginButton>
              <a
                href={hospital.mapLinks.googleSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center bg-white border border-plum text-plum text-xs font-semibold uppercase tracking-wider py-3.5 px-4 hover:bg-blush min-h-[46px] transition-colors"
              >
                Open Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
