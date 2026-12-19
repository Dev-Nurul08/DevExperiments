import type { CSSProperties } from "react";
import type { HospitalProfile } from "../types/hospital";
import { useInView } from "../hooks/useInView";
import { HeartCareIcon, MapPinIcon, ShieldCheckIcon } from "./Icons";

interface AboutSectionProps {
  hospital: HospitalProfile;
}

const TRUTH_PILLARS = [
  {
    code: "01",
    title: "Verified Samratnagar Location",
    detail:
      "Anchored at Anna Bhau Sathe Chowk, Samratnagar, Nanded 431602 with 95.4% GPS map confidence for zero-confusion arrival.",
    icon: MapPinIcon
  },
  {
    code: "02",
    title: "Direct Hospital Helpline",
    detail:
      "Every phone button connects straight to +91 73877 89060 and written requests go directly to rainbowhospitalnanded@gmail.com.",
    icon: HeartCareIcon
  },
  {
    code: "03",
    title: "Zero Guesswork Policy",
    detail:
      "Rather than publishing unverified timings or placeholder fees, our desk confirms current consultation slots directly with every caller.",
    icon: ShieldCheckIcon
  }
];

export function AboutSection({ hospital }: AboutSectionProps) {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="about" className="bg-blush border-b border-crest-border">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 stagger-container ${
          inView ? "is-visible" : ""
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
              01 / About Rainbow Hospital
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Trusted Healthcare Presence Restored for Nanded Families
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Our emblem portrays protective hands cradling mother and child — a simple visual promise
              of warmth, attentive care, and calm clarity when families need medical guidance most.
            </p>
            <div className="bg-paper border-l-4 border-plum p-4 text-xs sm:text-sm text-ink leading-relaxed">
              Previously listed on{" "}
              <span className="font-mono text-plum font-medium">{hospital.website.domainDisplay}</span>{" "}
              without an active digital front desk, Rainbow Hospital now gives Nanded residents instant
              directions, one-tap reception calling, and trackable online inquiries.
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TRUTH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.code}
                  className="stagger-item bg-paper border border-crest-border p-5 flex flex-col justify-between space-y-4"
                  style={{ "--stagger-idx": idx } as CSSProperties}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-crest-border pb-2.5">
                      <span className="font-mono text-xs font-semibold text-plum">{pillar.code}</span>
                      <Icon className="w-4 h-4 text-teal-care" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-ink leading-snug">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">{pillar.detail}</p>
                  </div>
                  <div className="h-[2px] w-10 bg-amber-crest" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
