import { useMemo, useRef, useState } from "react";
import type { FarmProfile } from "../types/farm";
import { AnimatedTabs } from "./AnimatedTabs";
import { ArrowRightIcon, ExpandIcon, PhoneIcon } from "./Icons";
import { RollingNumber } from "./RollingNumber";
import { TactileLink } from "./TactileButton";

interface HeroSectionProps {
  farm: FarmProfile;
  onOpenLightbox: (index: number, sourceEl: HTMLElement | null) => void;
  onSelectSubject: (subject: string) => void;
}

/**
 * Principles #1 (Rolling Number), #3 (Exaggeration), #4 (Shared Element Transition),
 * #5 (Origin Awareness), #12 (Anticipation), #14 (Fitts's Law), #15 (Von Restorff Effect):
 * Editorial hero combining real verified Prathana Farm photography, live rolling property scale
 * telemetry, shared-tab showcase switching, and an isolated Brick Crimson primary CTA.
 */
export function HeroSection({ farm, onOpenLightbox, onSelectSubject }: HeroSectionProps) {
  const [activeSlideId, setActiveSlideId] = useState<string>(farm.gallerySlides[0].id);
  const frameRef = useRef<HTMLButtonElement | null>(null);

  const slideTabs = useMemo(
    () =>
      farm.gallerySlides.map((s) => ({
        id: s.id,
        label:
          s.category === "Birthday Party"
            ? "Birthday"
            : s.category === "Wedding Anniversary"
            ? "Anniversary"
            : s.category === "Corporate Events"
            ? "Corporate"
            : s.category
      })),
    [farm.gallerySlides]
  );

  const activeIndex = Math.max(
    0,
    farm.gallerySlides.findIndex((s) => s.id === activeSlideId)
  );
  const currentSlide = farm.gallerySlides[activeIndex] || farm.gallerySlides[0];

  const handlePlanClick = () => {
    onSelectSubject(`Inquiry — ${currentSlide.category} at Prathana Farm`);
  };

  return (
    <section id="overview" className="relative bg-paper border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Copy & Telemetry Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-parchment border border-canopy/30 font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
              <span>00</span>
              <span aria-hidden="true">·</span>
              <span>{farm.tagline}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-midnight leading-[1.06] tracking-tight">
                Serene Nature.
                <span className="block text-canopy italic font-medium mt-1">
                  Celebrations Without Rush.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                {farm.about.leadParagraph} Spanning{" "}
                <strong className="text-ink font-semibold">1 lakh sq. ft. of lush greenery</strong> in
                Vadodara with <strong className="text-ink font-semibold">7 opulent rooms</strong>,{" "}
                <strong className="text-ink font-semibold">2 dining outlets</strong>, outdoor pool, and
                dedicated party plot.
              </p>
            </div>

            {/* Fitts's Law Generous Hit Targets + Von Restorff Isolated Primary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <TactileLink
                href="#contact"
                onClick={handlePlanClick}
                rippleColorClass="bg-white"
                className="px-7 py-3.5 bg-crimson text-white font-semibold text-sm sm:text-base hover:bg-crimson-deep editorial-frame-crimson justify-center"
              >
                <span>Plan Your Event or Stay</span>
                <ArrowRightIcon className="w-4 h-4" />
              </TactileLink>

              <TactileLink
                href={farm.contact.mobilePrimaryHref}
                rippleColorClass="bg-canopy"
                className="px-6 py-3.5 bg-card-ivory border border-canopy text-canopy font-semibold text-sm sm:text-base hover:bg-parchment justify-center"
              >
                <PhoneIcon className="w-4 h-4" />
                <span>{farm.contact.mobilePrimary}</span>
              </TactileLink>
            </div>

            {/* Principle #1 (Rolling Number) Verified Property Scale Telemetry */}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 pt-4 border-t border-hairline">
              {farm.metrics.map((m, idx) => (
                <div
                  key={m.id}
                  className={`bg-card-ivory border border-hairline p-3.5 ${
                    idx === 0
                      ? "col-span-2 sm:col-span-4"
                      : idx === 3
                      ? "col-span-1 sm:col-span-2"
                      : "col-span-1 sm:col-span-3"
                  }`}
                >
                  <div className="font-serif text-2xl sm:text-[1.65rem] font-bold text-midnight flex items-center gap-1">
                    <RollingNumber value={m.value} suffix={m.suffix} formatIndian={m.value >= 1000} />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-canopy font-semibold mt-1">
                    {m.unit}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Real Photo Showcase Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-card-ivory border border-hairline editorial-frame p-3 sm:p-4 anticipation-card relative">
              {/* Anticipation corner markers */}
              <span
                aria-hidden="true"
                className="corner-tl pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-canopy z-20"
              />
              <span
                aria-hidden="true"
                className="corner-br pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-canopy z-20"
              />

              <button
                ref={frameRef}
                type="button"
                onClick={() => onOpenLightbox(activeIndex, frameRef.current)}
                aria-label={`Open full preview of ${currentSlide.title}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden bg-midnight text-left focus-visible:outline-2"
              >
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 bg-midnight text-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] border border-ochre-soft/50">
                  {currentSlide.code} · {currentSlide.highlight}
                </div>
                <div className="absolute bottom-3 right-3 bg-paper text-midnight px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] border border-hairline inline-flex items-center gap-1.5 group-hover:bg-canopy group-hover:text-white transition-colors">
                  <ExpandIcon className="w-3.5 h-3.5" />
                  <span>Expand Photo</span>
                </div>
              </button>

              <div className="pt-3.5 pb-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-midnight">
                    {currentSlide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 mt-0.5">
                    {currentSlide.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Principle #4 (Shared Element Tabs) Quick Occasion Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <AnimatedTabs
                tabs={slideTabs}
                activeId={currentSlide.id}
                onChange={setActiveSlideId}
                ariaLabel="Hero occasion showcase tabs"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
