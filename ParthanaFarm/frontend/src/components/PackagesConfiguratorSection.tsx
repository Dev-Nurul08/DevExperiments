import { useState } from "react";
import type { BookingPackage, FarmProfile } from "../types/farm";
import { AnimatedTabs } from "./AnimatedTabs";
import { ArrowRightIcon, CheckIcon } from "./Icons";
import { RollingNumber } from "./RollingNumber";
import { StaggerItem } from "./StaggerReveal";
import { TactileButton } from "./TactileButton";

interface PackagesConfiguratorSectionProps {
  farm: FarmProfile;
  selectedPackageId: string | null;
  onApplyConfiguration: (config: {
    packageId: string | null;
    eventType: string;
    guests: number;
    rooms: number;
    days: number;
    subject: string;
    note: string;
  }) => void;
}

const OCCASION_TABS = [
  { id: "Birthday Party", label: "Birthday Party" },
  { id: "Wedding Anniversary", label: "Anniversary" },
  { id: "Engagement Events", label: "Engagement" },
  { id: "Corporate Events", label: "Corporate Off-Site" },
  { id: "Weekend Home Stay", label: "Weekend Stay" }
];

/**
 * Principles #1 (Rolling Number), #3 (Exaggeration), #11 (Doherty Threshold),
 * #14 (Fitts's Law), #15 (Von Restorff Effect), #16 (Change Blindness):
 * Interactive offering builder pairing an isolated Signature Buyout focal card
 * with live rolling guest/room/day telemetry that syncs directly to the inquiry desk.
 */
export function PackagesConfiguratorSection({
  farm,
  selectedPackageId,
  onApplyConfiguration
}: PackagesConfiguratorSectionProps) {
  const [occasion, setOccasion] = useState<string>("Birthday Party");
  const [guests, setGuests] = useState<number>(80);
  const [rooms, setRooms] = useState<number>(4);
  const [days, setDays] = useState<number>(2);
  const [stampId, setStampId] = useState<string | null>(null);

  const handleChoosePackage = (pkg: BookingPackage) => {
    setRooms(pkg.recommendedRooms);
    setDays(pkg.recommendedDays);
    setStampId(pkg.id);
    window.setTimeout(() => setStampId(null), 460);

    onApplyConfiguration({
      packageId: pkg.id,
      eventType: occasion,
      guests,
      rooms: pkg.recommendedRooms,
      days: pkg.recommendedDays,
      subject: pkg.presetSubject,
      note: `Selected ${pkg.title} (${occasion}, ~${guests} guests, ${pkg.recommendedRooms} of 7 rooms, ${pkg.recommendedDays} day(s)).`
    });
  };

  const handleApplyCustom = () => {
    setStampId("custom-builder");
    window.setTimeout(() => setStampId(null), 460);

    onApplyConfiguration({
      packageId: selectedPackageId,
      eventType: occasion,
      guests,
      rooms,
      days,
      subject: `${occasion} Inquiry — ${guests} Guests · ${rooms} Rooms`,
      note: `Custom inquiry for ${occasion}: approximately ${guests} guests, ${rooms} opulent room(s) (of 7), and ${days} day(s) at Prathana Farm Vadodara.`
    });
  };

  return (
    <section id="packages" className="bg-parchment border-b border-hairline py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
            03 · Packages &amp; Event Configurator
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mt-1">
            Tailor Your Stay or Celebration
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-1.5">
            Select a verified property format or adjust guest count and rooms below—your choices
            pre-fill the direct desk inquiry automatically.
          </p>
        </div>

        {/* 3 Architectural Package Cards with Von Restorff Isolation on Signature Buyout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {farm.bookingPackages.map((pkg, idx) => {
            const isSelected = selectedPackageId === pkg.id;
            const isStamping = stampId === pkg.id;

            return (
              <StaggerItem key={pkg.id} index={idx} stepMs={60}>
                <article
                  className={`h-full flex flex-col justify-between p-6 border transition-colors ${
                    pkg.featured
                      ? "bg-card-ivory border-crimson editorial-frame-crimson"
                      : isSelected
                      ? "bg-card-ivory border-canopy editorial-frame"
                      : "bg-card-ivory border-hairline hover:border-canopy"
                  } ${isStamping ? "animate-stamp-exaggerate" : ""}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 font-semibold ${
                          pkg.featured
                            ? "bg-crimson text-white"
                            : "bg-parchment text-canopy border border-hairline"
                        }`}
                      >
                        {pkg.code}
                      </span>
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-canopy font-semibold">
                          <CheckIcon className="w-3.5 h-3.5" />
                          <span>Active</span>
                        </span>
                      ) : null}
                    </div>

                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                      {pkg.audience}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-midnight leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{pkg.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-hairline space-y-3">
                    <div className="flex items-center justify-between font-mono text-xs text-ink">
                      <span>Rooms included: {pkg.recommendedRooms} / 7</span>
                      <span>Duration: {pkg.recommendedDays}d</span>
                    </div>

                    <TactileButton
                      type="button"
                      onClick={() => handleChoosePackage(pkg)}
                      rippleColorClass="bg-white"
                      className={`w-full px-5 py-3 text-sm font-semibold justify-center ${
                        pkg.featured
                          ? "bg-crimson text-white hover:bg-crimson-deep"
                          : "bg-canopy text-white hover:bg-canopy-deep"
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </TactileButton>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </div>

        {/* Live Interactive Event & Room Configurator */}
        <div
          className={`bg-card-ivory border border-hairline editorial-frame p-6 sm:p-8 space-y-6 ${
            stampId === "custom-builder" ? "animate-stamp-exaggerate" : ""
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canopy font-semibold">
                Interactive Requirement Builder
              </p>
              <h3 className="font-serif text-2xl font-semibold text-midnight mt-0.5">
                Customize Occasion, Guests &amp; Rooms
              </h3>
            </div>

            <AnimatedTabs
              tabs={OCCASION_TABS}
              activeId={occasion}
              onChange={setOccasion}
              ariaLabel="Select occasion category"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Guests Rolling Counter */}
            <div className="bg-paper border border-hairline p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Estimated Guests
                </p>
                <div className="font-serif text-4xl font-bold text-midnight mt-1">
                  <RollingNumber value={guests} formatIndian={false} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TactileButton
                  type="button"
                  onClick={() => setGuests((g) => Math.max(10, g - 20))}
                  rippleColorClass="bg-canopy"
                  aria-label="Decrease guests"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  −20
                </TactileButton>
                <TactileButton
                  type="button"
                  onClick={() => setGuests((g) => Math.min(500, g + 20))}
                  rippleColorClass="bg-canopy"
                  aria-label="Increase guests"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  +20
                </TactileButton>
              </div>
            </div>

            {/* Opulent Rooms Rolling Counter (Max 7 Verified) */}
            <div className="bg-paper border border-hairline p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Opulent Rooms (Max 7)
                </p>
                <div className="font-serif text-4xl font-bold text-midnight mt-1 flex items-baseline gap-1.5">
                  <RollingNumber value={rooms} formatIndian={false} />
                  <span className="font-mono text-xs text-ink-muted font-normal">/ 7</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TactileButton
                  type="button"
                  onClick={() => setRooms((r) => Math.max(0, r - 1))}
                  rippleColorClass="bg-canopy"
                  aria-label="Decrease rooms"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  −1
                </TactileButton>
                <TactileButton
                  type="button"
                  onClick={() => setRooms((r) => Math.min(7, r + 1))}
                  rippleColorClass="bg-canopy"
                  aria-label="Increase rooms"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  +1
                </TactileButton>
              </div>
            </div>

            {/* Stay / Event Days Rolling Counter */}
            <div className="bg-paper border border-hairline p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Event / Stay Days
                </p>
                <div className="font-serif text-4xl font-bold text-midnight mt-1 flex items-baseline gap-1.5">
                  <RollingNumber value={days} formatIndian={false} />
                  <span className="font-mono text-xs text-ink-muted font-normal">
                    {days === 1 ? "Day" : "Days"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TactileButton
                  type="button"
                  onClick={() => setDays((d) => Math.max(1, d - 1))}
                  rippleColorClass="bg-canopy"
                  aria-label="Decrease days"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  −1
                </TactileButton>
                <TactileButton
                  type="button"
                  onClick={() => setDays((d) => Math.min(5, d + 1))}
                  rippleColorClass="bg-canopy"
                  aria-label="Increase days"
                  className="flex-1 py-2 border border-hairline bg-card-ivory text-ink font-mono text-sm font-semibold hover:border-canopy"
                >
                  +1
                </TactileButton>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-hairline">
            <p className="text-sm text-ink">
              Summary: <strong className="text-canopy">{occasion}</strong> · {guests} guests · {rooms}{" "}
              rooms · {days} {days === 1 ? "day" : "days"}
            </p>
            <TactileButton
              type="button"
              onClick={handleApplyCustom}
              rippleColorClass="bg-white"
              className="px-6 py-3 bg-midnight text-paper text-sm font-semibold hover:bg-canopy"
            >
              <span>Sync to Inquiry Form</span>
              <ArrowRightIcon className="w-4 h-4" />
            </TactileButton>
          </div>
        </div>
      </div>
    </section>
  );
}
