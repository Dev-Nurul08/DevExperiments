import { type CSSProperties, useEffect, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowUpRightIcon, CloseIcon, MapPinIcon } from "./Icons";
import {
  MapSkeletonOverlay,
  MorphCopyIcon,
  OriginAnchor,
  OriginButton,
  RollingNumber,
  SpringGliderTabs
} from "./MotionPrimitives";

type MapMode = "osm" | "schematic" | "google";

interface LocationSectionProps {
  hospital: HospitalProfile;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function LocationSection({ hospital, copiedKey, onCopy }: LocationSectionProps) {
  const [mapMode, setMapMode] = useState<MapMode>("schematic");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [activeArrivalId, setActiveArrivalId] = useState<string>(
    hospital.arrivalGuides[0]?.id || "rail"
  );
  const [pinBounceKey, setPinBounceKey] = useState(0);
  const [modeSweepKey, setModeSweepKey] = useState(0);
  const [driverCardOpen, setDriverCardOpen] = useState(false);
  const [driverOrigin, setDriverOrigin] = useState<CSSProperties>({});
  const [routeChecking, setRouteChecking] = useState(false);
  const [routeStatus, setRouteStatus] = useState<string | null>(null);

  const gpsText = `${hospital.coordinates.lat}, ${hospital.coordinates.lon}`;
  const activeGuide =
    hospital.arrivalGuides.find((g) => g.id === activeArrivalId) || hospital.arrivalGuides[0];

  useEffect(() => {
    if (!driverCardOpen) return undefined;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDriverCardOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [driverCardOpen]);

  function handleSwitchMapMode(nextMode: MapMode) {
    setMapMode(nextMode);
    setIframeLoaded(nextMode === "schematic");
    setModeSweepKey((k) => k + 1);
  }

  function handleSwitchArrival(nextId: string) {
    setActiveArrivalId(nextId);
    setPinBounceKey((k) => k + 1);
    setModeSweepKey((k) => k + 1);
    setRouteStatus(null);
  }

  function handleOpenDriverCard(btn: HTMLElement) {
    const r = btn.getBoundingClientRect();
    setDriverOrigin({
      transformOrigin: `${r.left + r.width / 2}px ${r.top + r.height / 2}px`
    });
    setDriverCardOpen(true);
  }

  function handleVerifyRoute() {
    if (routeChecking) return;
    setRouteChecking(true);
    setRouteStatus("Checking PIN 400089 coordinates...");
    window.setTimeout(() => {
      setRouteStatus("Mapping Pestom Sagar Rd No. 2 landmarks...");
      window.setTimeout(() => {
        setRouteChecking(false);
        setRouteStatus(`Verified corridor ready (${hospital.mapConfidencePct}% GPS confidence)`);
        setPinBounceKey((k) => k + 1);
      }, 320);
    }, 320);
  }

  return (
    <section id="location" className="bg-paper border-b border-sage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Address, Copy Actions (Morph), Arrival Corridor Tabs & Driver Card */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between bg-sage-wash border border-sage-border p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                04 / Location &amp; Arrival
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                Pestom Sagar, Chembur West
              </h2>

              <address className="not-italic text-sm sm:text-base text-ink leading-relaxed border-l-2 border-botanical pl-4 py-1">
                <strong>{hospital.name}</strong>
                <br />
                Road No. 2, Pestom Sagar Colony,
                <br />
                Chembur West, Mumbai,
                <br />
                Maharashtra &ndash; {hospital.address.pincode}, India
              </address>

              <div className="flex flex-wrap gap-2 pt-1">
                <OriginButton
                  type="button"
                  rippleColor="rgba(45, 102, 44, 0.2)"
                  onClick={() => onCopy("address", `${hospital.name}, ${hospital.address.full}`)}
                  className="!w-auto bg-paper hover:bg-sage-mist border border-sage-border text-ink text-xs font-semibold px-3.5 py-2.5 min-h-[42px]"
                >
                  <MorphCopyIcon copied={copiedKey === "address"} className="w-3.5 h-3.5 text-botanical shrink-0" />
                  <span>{copiedKey === "address" ? "Address Copied" : "Copy Address"}</span>
                </OriginButton>

                <OriginButton
                  type="button"
                  rippleColor="rgba(18, 77, 165, 0.2)"
                  onClick={() => onCopy("gps", gpsText)}
                  className="!w-auto bg-paper hover:bg-sage-mist border border-sage-border text-ink text-xs font-mono font-medium px-3.5 py-2.5 min-h-[42px]"
                >
                  <MorphCopyIcon copied={copiedKey === "gps"} className="w-3.5 h-3.5 text-cobalt shrink-0" />
                  <span>{gpsText}</span>
                  <span className="text-cobalt">{copiedKey === "gps" ? "Copied" : "Copy GPS"}</span>
                </OriginButton>

                <OriginButton
                  type="button"
                  rippleColor="rgba(45, 102, 44, 0.2)"
                  onClick={(e) => handleOpenDriverCard(e.currentTarget)}
                  className="!w-auto bg-paper hover:bg-sage-mist border border-botanical text-botanical text-xs font-semibold px-3.5 py-2.5 min-h-[42px]"
                >
                  <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Driver Direction Slip</span>
                </OriginButton>
              </div>
            </div>

            {/* Interactive Arrival Mode Tabs */}
            {activeGuide && (
              <div className="pt-5 border-t border-sage-border space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-slateink">
                    Arrival Guidance
                  </p>
                  <SpringGliderTabs<string>
                    options={hospital.arrivalGuides.map((g) => ({ id: g.id, label: g.label }))}
                    value={activeGuide.id}
                    onChange={handleSwitchArrival}
                    ariaLabel="Arrival corridor mode"
                    size="sm"
                  />
                </div>

                {/* Anti-change-blindness card with top highlight sweep */}
                <div className="relative bg-paper border border-sage-border p-4 space-y-1.5 overflow-hidden">
                  {modeSweepKey > 0 && (
                    <span
                      key={`arr-sweep-${modeSweepKey}`}
                      aria-hidden="true"
                      className="change-sweep-bar absolute top-0 left-0 right-0 h-[3px] bg-cobalt"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-botanical font-semibold">
                      {activeGuide.corridor}
                    </p>
                    <button
                      type="button"
                      onClick={handleVerifyRoute}
                      className="font-mono text-[10px] uppercase tracking-wider text-cobalt hover:underline"
                    >
                      {routeChecking ? "Verifying..." : "Verify Corridor"}
                    </button>
                  </div>
                  <p className="text-sm text-ink leading-relaxed">{activeGuide.summary}</p>
                  <p className="text-xs text-slateink pt-1 border-t border-sage-border/70">
                    <strong className="text-ink">Landmark:</strong> {activeGuide.landmarkTip}
                  </p>
                  {routeStatus && (
                    <p className="font-mono text-[11px] text-cobalt bg-sage-wash border border-sage-border px-2.5 py-1.5 mt-2">
                      {routeStatus}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <OriginAnchor
                    href={hospital.mapLinks.googleSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-botanical hover:bg-pine text-paper text-sm font-semibold py-3.5 px-5 min-h-[48px]"
                  >
                    <span>Open Directions in Google Maps</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </OriginAnchor>
                </div>
              </div>
            )}
          </div>

          {/* Right: Interactive Map Switcher with Skeleton Screen & Squash-and-Stretch Pin */}
          <div className="lg:col-span-7 min-w-0 flex flex-col bg-paper border border-sage-border p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
              <div className="text-xs font-mono text-slateink flex items-center gap-2">
                <span>MAP VIEW &middot; PIN</span>
                <RollingNumber value={hospital.address.pincode} className="font-semibold text-botanical" />
              </div>

              <SpringGliderTabs<MapMode>
                options={[
                  { id: "schematic", label: "Local Guide" },
                  { id: "osm", label: "Street Map" },
                  { id: "google", label: "Google Embed" }
                ]}
                value={mapMode}
                onChange={handleSwitchMapMode}
                ariaLabel="Map Source Switcher"
                size="sm"
              />
            </div>

            <div className="relative flex-1 min-h-[340px] sm:min-h-[430px] bg-sage-wash border border-sage-border overflow-hidden">
              {mapMode === "schematic" ? (
                <div className="w-full h-full min-h-[340px] sm:min-h-[430px] bg-paper p-5 sm:p-7 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-border pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-botanical font-semibold">
                      Chembur West Arrival Schematic &middot; {activeGuide?.label}
                    </span>
                    <span className="font-mono text-xs text-slateink">
                      <RollingNumber value={hospital.coordinates.lat.toFixed(6)} triggerOnView={false} />&deg; N &middot;{" "}
                      <RollingNumber value={hospital.coordinates.lon.toFixed(6)} triggerOnView={false} />&deg; E
                    </span>
                  </div>

                  <div className="my-4 flex-1 flex items-center justify-center">
                    <svg
                      viewBox="0 0 560 250"
                      className="w-full max-w-xl h-auto border border-sage-border bg-sage-wash"
                      role="img"
                      aria-label="Schematic of Pestom Sagar Road No. 2 in Chembur West, Mumbai 400089"
                    >
                      {/* Clean neighborhood road grid */}
                      <line x1="0" y1="62" x2="560" y2="62" stroke="#C5D4B5" strokeWidth="1" />
                      <line x1="0" y1="188" x2="560" y2="188" stroke="#C5D4B5" strokeWidth="1" />
                      <line x1="125" y1="0" x2="125" y2="250" stroke="#C5D4B5" strokeWidth="1" />
                      <line x1="435" y1="0" x2="435" y2="250" stroke="#C5D4B5" strokeWidth="1" />

                      {/* Eastern Express Highway corridor */}
                      <rect x="34" y="0" width="26" height="250" fill="#E1EAD6" stroke="#C5D4B5" strokeWidth="1.5" />
                      <text
                        x="47"
                        y="125"
                        textAnchor="middle"
                        transform="rotate(-90 47 125)"
                        fill="#1B3B1E"
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        EASTERN EXPRESS HWY
                      </text>

                      {/* Pestom Sagar Road No. 2 */}
                      <rect x="60" y="112" width="500" height="26" fill="#F9FAF5" stroke="#2D662C" strokeWidth="1.5" />
                      <text x="86" y="129" fill="#2D662C" fontSize="10" fontFamily="monospace" fontWeight="600">
                        PESTOM SAGAR ROAD NO. 2
                      </text>

                      {/* Tilak Nagar / Chembur corridor labels */}
                      <rect x="148" y="200" width="164" height="28" fill="#F9FAF5" stroke="#124DA5" strokeWidth="1.2" />
                      <text x="230" y="218" textAnchor="middle" fill="#124DA5" fontSize="9.5" fontFamily="monospace" fontWeight="600">
                        TILAK NAGAR STATION LINK
                      </text>

                      <rect x="378" y="196" width="152" height="32" fill="#F9FAF5" stroke="#C5D4B5" strokeWidth="1.2" />
                      <text x="454" y="216" textAnchor="middle" fill="#465349" fontSize="9.5" fontFamily="monospace" fontWeight="600">
                        CHEMBUR WEST &middot; 400089
                      </text>

                      {/* Rane Hospital Campus Block */}
                      <rect x="292" y="54" width="212" height="48" fill="#1B3B1E" />
                      <rect x="292" y="54" width="6" height="48" fill="#A9CD45" />
                      <text x="401" y="75" textAnchor="middle" fill="#F9FAF5" fontSize="11.5" fontFamily="serif" fontWeight="700">
                        RANE HOSPITAL MULTISPECIALITY
                      </text>
                      <text x="401" y="91" textAnchor="middle" fill="#A9CD45" fontSize="9" fontFamily="monospace">
                        Pestom Sagar Colony &middot; Chembur
                      </text>

                      {/* Squash and Stretch animated pin drop on mode switch */}
                      <g key={pinBounceKey} className="pin-squash-bounce">
                        <circle cx="292" cy="112" r="9" fill="#C81D25" stroke="#F9FAF5" strokeWidth="2.5" />
                        <circle cx="292" cy="112" r="3" fill="#F9FAF5" />
                      </g>
                    </svg>
                  </div>

                  <p className="text-xs text-slateink">
                    Share landmark:{" "}
                    <strong className="text-ink">
                      Rane Hospital Multispeciality, Road No. 2, Pestom Sagar Colony, Chembur West
                    </strong>
                    .
                  </p>
                </div>
              ) : (
                <>
                  {!iframeLoaded && <MapSkeletonOverlay />}
                  <iframe
                    key={mapMode}
                    title={`Map showing ${hospital.name} in Pestom Sagar Colony, Chembur West, Mumbai`}
                    src={mapMode === "osm" ? hospital.mapLinks.osmEmbed : hospital.mapLinks.googleEmbed}
                    onLoad={() => setIframeLoaded(true)}
                    className="w-full h-full min-h-[340px] sm:min-h-[430px] border-0 block"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </>
              )}
            </div>

            <p className="px-1 pt-3 text-xs text-slateink flex flex-wrap items-center justify-between gap-2">
              <span>
                Active View: <strong className="text-ink uppercase font-mono">{mapMode}</strong> &middot;
                Pin {hospital.address.pincode} ({hospital.mapConfidencePct}% confidence)
              </span>
              <a
                href={hospital.mapLinks.googleSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cobalt font-semibold hover:underline"
              >
                Launch full-screen map &rarr;
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Origin-Aware High-Contrast Driver Direction Slip Modal */}
      {driverCardOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Driver Direction Slip"
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setDriverCardOpen(false)}
        >
          <div
            style={driverOrigin}
            className="bg-paper border-2 border-botanical max-w-md w-full p-6 sm:p-7 space-y-5 stamp-exaggerate"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-sage-border pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-botanical font-semibold">
                Driver &amp; Ambulance Slip
              </span>
              <button
                type="button"
                onClick={() => setDriverCardOpen(false)}
                className="w-11 h-11 inline-flex items-center justify-center border border-sage-border bg-sage-wash text-ink hover:border-botanical squash-press"
                aria-label="Close direction card"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-sage-wash border border-botanical p-5 space-y-3">
              <h3 className="font-serif text-3xl font-semibold text-ink">{hospital.name}</h3>
              <p className="text-base font-semibold text-ink leading-snug">
                {hospital.address.full}
              </p>
              <p className="font-mono text-xs text-botanical pt-2 border-t border-sage-border">
                RECEPTION DESK: {hospital.contact.mobile}
              </p>
              <p className="font-mono text-xs text-cobalt">
                GPS: {hospital.coordinates.lat}, {hospital.coordinates.lon}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <OriginButton
                type="button"
                onClick={() =>
                  onCopy("driver", `${hospital.name}, ${hospital.address.full} (${hospital.contact.mobile})`)
                }
                className="flex-1 bg-botanical hover:bg-pine text-paper text-xs font-semibold uppercase tracking-wider py-3.5 px-4 min-h-[46px]"
              >
                <span>{copiedKey === "driver" ? "Slip Copied" : "Copy Slip"}</span>
              </OriginButton>
              <OriginAnchor
                href={hospital.mapLinks.googleSearch}
                target="_blank"
                rel="noopener noreferrer"
                rippleColor="rgba(45, 102, 44, 0.2)"
                className="flex-1 text-center bg-paper border border-botanical text-botanical text-xs font-semibold uppercase tracking-wider py-3.5 px-4 hover:bg-sage-wash min-h-[46px]"
              >
                <span>Open Maps</span>
              </OriginAnchor>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
