import { useEffect, useState } from "react";
import { getViewportOriginFromElement, useReducedMotion } from "../motion/physics";
import type { FarmProfile } from "../types/farm";
import { AnimatedTabs } from "./AnimatedTabs";
import { CheckIcon, CloseIcon, CompassIcon, CopyIcon, ExternalIcon, MapPinIcon } from "./Icons";
import { SkeletonMapGrid } from "./SkeletonBlock";
import { TactileButton, TactileLink } from "./TactileButton";

interface LocationSectionProps {
  farm: FarmProfile;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label?: string) => Promise<boolean>;
}

type MapMode = "guide" | "osm" | "google";

const MAP_TABS: { id: MapMode; label: string }[] = [
  { id: "guide", label: "Pin Overview" },
  { id: "osm", label: "Street Map" },
  { id: "google", label: "Google Map" }
];

/**
 * Principles #5 (Origin Awareness), #6 (Morph), #13 (Skeleton Screens),
 * #14 (Fitts's Law), #16 (Change Blindness):
 * Verified GPS access with one-tap copy confirmation, skeleton loading states for
 * live map embeds, arrival tabs, and an origin-aware Driver Direction Card modal.
 */
export function LocationSection({ farm, copiedKey, onCopy }: LocationSectionProps) {
  const reduced = useReducedMotion();
  const [mapMode, setMapMode] = useState<MapMode>("guide");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [activeGuideId, setActiveGuideId] = useState<string>(farm.arrivalGuides[0].id);

  const [directionOpen, setDirectionOpen] = useState(false);
  const [directionEntered, setDirectionEntered] = useState(false);
  const [modalOrigin, setModalOrigin] = useState("50% 50%");

  const gpsString = `${farm.coordinates.lat}, ${farm.coordinates.lon}`;
  const currentGuide =
    farm.arrivalGuides.find((g) => g.id === activeGuideId) || farm.arrivalGuides[0];

  const handleMapChange = (next: MapMode) => {
    setMapMode(next);
    if (next !== "guide") {
      setIframeLoaded(false);
    }
  };

  const openDirectionCard = (triggerEl: HTMLElement) => {
    setModalOrigin(getViewportOriginFromElement(triggerEl));
    setDirectionOpen(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setDirectionEntered(true));
    });
  };

  const closeDirectionCard = () => {
    setDirectionEntered(false);
    window.setTimeout(() => setDirectionOpen(false), reduced ? 0 : 200);
  };

  useEffect(() => {
    if (!directionOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDirectionCard();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [directionOpen]);

  return (
    <section id="location" className="bg-paper border-b border-hairline py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
              04 · Location &amp; Arrival Guide
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mt-1">
              Verified Vadodara GPS &amp; Directions
            </h2>
          </div>

          <AnimatedTabs
            tabs={MAP_TABS}
            activeId={mapMode}
            onChange={handleMapChange}
            ariaLabel="Switch location map view"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Arrival Details & One-Tap Actions */}
          <div className="lg:col-span-5 bg-card-ivory border border-hairline p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-crimson shrink-0 mt-1" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-canopy font-semibold">
                    Verified Property Pin · {farm.coordinates.confidencePercent}% Confidence
                  </p>
                  <p className="font-serif text-2xl font-semibold text-midnight mt-0.5">
                    {farm.address.full}
                  </p>
                  <p className="font-mono text-xs text-ink-muted mt-1">GPS: {gpsString}</p>
                </div>
              </div>

              {/* Tightly grouped Fitts-friendly action controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <TactileButton
                  type="button"
                  onClick={() => onCopy(farm.address.full, "address", "Property address")}
                  rippleColorClass="bg-canopy"
                  className={`px-4 py-2.5 border text-xs font-mono uppercase tracking-[0.1em] justify-center ${
                    copiedKey === "address"
                      ? "bg-canopy text-white border-canopy animate-stamp-exaggerate"
                      : "bg-paper text-ink border-hairline hover:border-canopy"
                  }`}
                >
                  {copiedKey === "address" ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </TactileButton>

                <TactileButton
                  type="button"
                  onClick={() => onCopy(gpsString, "gps", "GPS coordinates")}
                  rippleColorClass="bg-canopy"
                  className={`px-4 py-2.5 border text-xs font-mono uppercase tracking-[0.1em] justify-center ${
                    copiedKey === "gps"
                      ? "bg-canopy text-white border-canopy animate-stamp-exaggerate"
                      : "bg-paper text-ink border-hairline hover:border-canopy"
                  }`}
                >
                  {copiedKey === "gps" ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5" />
                      <span>GPS Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy GPS Pin</span>
                    </>
                  )}
                </TactileButton>
              </div>

              {/* Arrival Mode Tabs */}
              <div className="pt-3 border-t border-hairline space-y-3">
                <AnimatedTabs
                  tabs={farm.arrivalGuides.map((g) => ({ id: g.id, label: g.label }))}
                  activeId={currentGuide.id}
                  onChange={setActiveGuideId}
                  variant="underline"
                  ariaLabel="Arrival guide mode"
                />

                <div className="bg-parchment border border-hairline p-4 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-canopy font-semibold">
                    {currentGuide.corridor}
                  </p>
                  <p className="text-sm text-ink leading-relaxed">{currentGuide.summary}</p>
                  <p className="text-xs text-ink-muted pt-1">{currentGuide.landmarkTip}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <TactileButton
                type="button"
                onClick={(e) => openDirectionCard(e.currentTarget)}
                rippleColorClass="bg-white"
                className="flex-1 px-4 py-3 bg-midnight text-paper text-xs sm:text-sm font-semibold justify-center hover:bg-canopy"
              >
                <CompassIcon className="w-4 h-4" />
                <span>Driver Direction Card</span>
              </TactileButton>

              <TactileLink
                href={farm.mapLinks.googleSearch}
                target="_blank"
                rel="noreferrer"
                rippleColorClass="bg-canopy"
                className="flex-1 px-4 py-3 border border-canopy bg-card-ivory text-canopy text-xs sm:text-sm font-semibold justify-center hover:bg-parchment"
              >
                <span>Open Maps</span>
                <ExternalIcon className="w-3.5 h-3.5" />
              </TactileLink>
            </div>
          </div>

          {/* Right Map Stage with Architectural Skeleton Loader */}
          <div className="lg:col-span-7 bg-card-ivory border border-hairline editorial-frame min-h-[340px] sm:min-h-[390px] relative overflow-hidden">
            {mapMode === "guide" ? (
              <div className="h-full p-6 sm:p-8 bg-parchment flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
                      Estate Arrival Telemetry
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-midnight mt-0.5">
                      Prathana Farm · Vadodara, Gujarat
                    </h3>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 bg-midnight text-paper">
                    {gpsString}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-card-ivory border border-hairline p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Latitude / Longitude
                    </p>
                    <p className="font-mono text-sm font-semibold text-midnight mt-1">
                      22.461037° N
                    </p>
                    <p className="font-mono text-sm font-semibold text-midnight">73.189190° E</p>
                  </div>
                  <div className="bg-card-ivory border border-hairline p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      On-Site Parking
                    </p>
                    <p className="font-serif text-lg font-semibold text-midnight mt-1">
                      Dedicated Area
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">Hassle-free event arrival</p>
                  </div>
                  <div className="bg-card-ivory border border-hairline p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Gate Support
                    </p>
                    <p className="font-mono text-sm font-semibold text-canopy mt-1">
                      {farm.contact.mobilePrimary}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">Direct guidance</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hairline">
                  <p className="text-xs sm:text-sm text-ink-muted">
                    Switch to <strong>Street Map</strong> or <strong>Google Map</strong> tabs above
                    for interactive pan and zoom.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleMapChange("osm")}
                    className="font-mono text-xs uppercase tracking-[0.12em] text-canopy font-semibold underline underline-offset-4 hover:text-crimson"
                  >
                    Load Interactive Street Map →
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full min-h-[360px]">
                {!iframeLoaded ? (
                  <div className="absolute inset-0 z-10">
                    <SkeletonMapGrid
                      label={
                        mapMode === "osm"
                          ? "Loading OpenStreetMap Vadodara..."
                          : "Loading Google Maps pin..."
                      }
                    />
                  </div>
                ) : null}
                <iframe
                  title={
                    mapMode === "osm"
                      ? "Prathana Farm OpenStreetMap location"
                      : "Prathana Farm Google Maps location"
                  }
                  src={mapMode === "osm" ? farm.mapLinks.osmEmbed : farm.mapLinks.googleEmbed}
                  onLoad={() => setIframeLoaded(true)}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Principle #5 (Origin Awareness): Driver Direction Card zooms from trigger origin */}
      {directionOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Prathana Farm driver direction card"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: directionEntered ? "rgba(16, 35, 46, 0.86)" : "rgba(16, 35, 46, 0)",
            transition: reduced ? "none" : "background-color 200ms ease"
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDirectionCard();
          }}
        >
          <div
            className="w-full max-w-lg bg-card-ivory border border-hairline editorial-frame p-6 sm:p-7 space-y-5"
            style={{
              transformOrigin: modalOrigin,
              transform: directionEntered ? "scale(1)" : "scale(0.76)",
              opacity: directionEntered ? 1 : 0,
              transition: reduced
                ? "none"
                : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease"
            }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
                  Shareable Driver Direction Card
                </p>
                <h3 className="font-serif text-2xl font-semibold text-midnight mt-0.5">
                  {farm.name} · Vadodara
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDirectionCard}
                aria-label="Close direction card"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-hairline hover:border-crimson"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-parchment border border-hairline p-4 space-y-2 font-mono text-xs text-ink">
              <p>
                <strong>Destination:</strong> {farm.address.full}
              </p>
              <p>
                <strong>GPS Pin:</strong> {gpsString}
              </p>
              <p>
                <strong>Parking:</strong> Huge dedicated guest parking inside property
              </p>
              <p>
                <strong>Gate / Desk Call:</strong> {farm.contact.mobilePrimary} /{" "}
                {farm.contact.bookingDesk}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <TactileButton
                type="button"
                onClick={() =>
                  onCopy(
                    `Prathana Farm, Vadodara, Gujarat — GPS: ${gpsString} — Map: ${farm.mapLinks.googleSearch} — Desk: ${farm.contact.mobilePrimary}`,
                    "driver-card",
                    "Driver directions"
                  )
                }
                rippleColorClass="bg-white"
                className="flex-1 px-4 py-3 bg-canopy text-white text-sm font-semibold justify-center"
              >
                {copiedKey === "driver-card" ? (
                  <>
                    <CheckIcon className="w-4 h-4" />
                    <span>Card Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="w-4 h-4" />
                    <span>Copy Full Directions</span>
                  </>
                )}
              </TactileButton>

              <TactileLink
                href={farm.mapLinks.googleSearch}
                target="_blank"
                rel="noreferrer"
                rippleColorClass="bg-canopy"
                className="px-5 py-3 border border-hairline bg-paper text-ink text-sm font-semibold justify-center hover:border-canopy"
              >
                <span>Open Map</span>
                <ExternalIcon className="w-4 h-4" />
              </TactileLink>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
