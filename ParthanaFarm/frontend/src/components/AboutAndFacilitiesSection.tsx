import { useMemo, useState } from "react";
import type { FarmProfile } from "../types/farm";
import { AnimatedTabs } from "./AnimatedTabs";
import { ExternalIcon } from "./Icons";
import { StaggerItem } from "./StaggerReveal";

interface AboutAndFacilitiesSectionProps {
  farm: FarmProfile;
}

type FacilityScope = "all" | "events" | "leisure";

const SCOPE_TABS: { id: FacilityScope; label: string }[] = [
  { id: "all", label: "All 6 Highlights" },
  { id: "events", label: "Events & Grounds" },
  { id: "leisure", label: "Rooms & Leisure" }
];

const EVENT_IDS = new Set(["garden", "dining", "parking-plot"]);
const LEISURE_IDS = new Set(["rooms", "pool-treehouse", "kids-play"]);

/**
 * Principles #2 (Staggering), #6 (Morph / Layout Transition), #12 (Anticipation):
 * Grounds the Prathana Farm narrative strictly in archived site copy and presents
 * interactive amenity filtering with staggered entrance and anticipatory brackets.
 */
export function AboutAndFacilitiesSection({ farm }: AboutAndFacilitiesSectionProps) {
  const [scope, setScope] = useState<FacilityScope>("all");

  const visibleFacilities = useMemo(() => {
    if (scope === "events") return farm.facilities.filter((f) => EVENT_IDS.has(f.id));
    if (scope === "leisure") return farm.facilities.filter((f) => LEISURE_IDS.has(f.id));
    return farm.facilities;
  }, [farm.facilities, scope]);

  return (
    <section id="amenities" className="bg-paper border-b border-hairline py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Authentic Brand Story + Official Emblem */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
              02 · {farm.about.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight">
              {farm.about.headline}
            </h2>
            <p className="text-base text-ink leading-relaxed">{farm.about.bodyParagraph}</p>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {farm.about.extendedParagraph}
            </p>
          </div>

          <div className="lg:col-span-5 bg-parchment border border-hairline editorial-frame p-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
            <img
              src={farm.assets.profileCard}
              alt="Prathana Farm Weekend Home verified profile card"
              className="w-32 h-32 object-cover border border-hairline bg-white shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
                Verified Farmhouse Identity
              </p>
              <h3 className="font-serif text-xl font-semibold text-midnight">
                Prathana Farm · Weekend Home
              </h3>
              <p className="text-xs text-ink-muted">
                Direct lines: {farm.contact.mobilePrimary} · {farm.contact.mobileSecondary}
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                <a
                  href={farm.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-hairline bg-card-ivory text-xs font-mono hover:border-canopy"
                >
                  <span>Facebook</span>
                  <ExternalIcon className="w-3 h-3" />
                </a>
                <a
                  href={farm.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-hairline bg-card-ivory text-xs font-mono hover:border-canopy"
                >
                  <span>Instagram</span>
                  <ExternalIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Facilities Grid */}
        <div className="space-y-6 pt-6 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-midnight">
                Estate Grounds &amp; Guest Facilities
              </h3>
              <p className="text-sm text-ink-muted mt-1">
                Filter across event grounds or weekend stay amenities.
              </p>
            </div>
            <AnimatedTabs
              tabs={SCOPE_TABS}
              activeId={scope}
              onChange={setScope}
              ariaLabel="Filter estate facilities"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFacilities.map((facility, idx) => (
              <StaggerItem key={`${scope}-${facility.id}`} index={idx} stepMs={55}>
                <article className="h-full bg-card-ivory border border-hairline p-6 relative anticipation-card hover:border-canopy transition-colors">
                  <span
                    aria-hidden="true"
                    className="corner-tl pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-ochre"
                  />
                  <span
                    aria-hidden="true"
                    className="corner-br pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-ochre"
                  />

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs px-2 py-0.5 bg-parchment border border-hairline text-canopy font-semibold">
                      {facility.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      On-Site
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-midnight">{facility.title}</h4>
                  <p className="text-sm text-ink-muted leading-relaxed mt-2">{facility.description}</p>
                </article>
              </StaggerItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
