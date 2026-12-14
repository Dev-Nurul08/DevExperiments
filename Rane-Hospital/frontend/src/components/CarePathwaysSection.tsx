import { type CSSProperties, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowRightIcon } from "./Icons";
import { OriginButton, SpringGliderTabs } from "./MotionPrimitives";
import { useInView } from "../hooks/useInView";

interface CarePathwaysSectionProps {
  hospital: HospitalProfile;
  selectedPathwayId: string | null;
  onSelectPathway: (pathwayId: string, subject: string, visitType: string, prefillNote: string) => void;
}

const VISIT_WINDOWS = [
  { id: "Morning OPD", label: "Morning OPD" },
  { id: "Evening Review", label: "Evening Review" },
  { id: "Priority Call", label: "Priority Call" },
  { id: "Flexible", label: "Flexible" }
] as const;

type VisitWindow = (typeof VISIT_WINDOWS)[number]["id"];

export function CarePathwaysSection({
  hospital,
  selectedPathwayId,
  onSelectPathway
}: CarePathwaysSectionProps) {
  const [visitWindow, setVisitWindow] = useState<VisitWindow>("Morning OPD");
  const { ref: sectionRef, inView } = useInView(0.12);

  return (
    <section id="care-pathways" ref={sectionRef} className="bg-paper border-b border-sage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
              02 / Care Pathways &amp; Appointment Desk
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Choose Your Consultation Pathway
            </h2>
            <p className="text-sm sm:text-base text-slateink">
              Select a hospital coordination pathway below to prefill your visit summary and receive
              a trackable RH reference ID from our Chembur desk.
            </p>
          </div>

          {/* Interactive Visit Window Builder (Interruptible SpringGliderTabs) */}
          <div className="bg-sage-wash border border-sage-border px-4 py-3.5 space-y-2 shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slateink block">
              Preferred Visit Window
            </span>
            <SpringGliderTabs<VisitWindow>
              options={VISIT_WINDOWS}
              value={visitWindow}
              onChange={setVisitWindow}
              ariaLabel="Preferred visit window"
              size="sm"
            />
          </div>
        </div>

        {/* 3 Care Pathway Cards — Pathway 02 uses Von Restorff Isolation Effect */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {hospital.carePathways.map((pathway, idx) => {
            const isSelected = selectedPathwayId === pathway.id;
            const isFeatured = pathway.featured;
            const note = `Selected Pathway: ${pathway.title} (${visitWindow} window).`;

            return (
              <article
                key={pathway.id}
                style={{ "--stagger-idx": idx } as CSSProperties}
                className={`stagger-item border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  inView ? "is-visible" : ""
                } ${
                  isFeatured
                    ? "bg-pine text-paper border-botanical von-restorff-frame relative"
                    : isSelected
                    ? "bg-sage-wash border-cobalt border-2"
                    : "bg-sage-wash border-sage-border hover:border-botanical"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`flex items-center justify-between gap-2 border-b pb-3 ${
                      isFeatured ? "border-botanical/60" : "border-sage-border"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs uppercase tracking-widest font-semibold ${
                        isFeatured ? "text-sprout" : "text-botanical"
                      }`}
                    >
                      {pathway.code}
                    </span>

                    {/* Von Restorff Effect high-contrast focal badge */}
                    {isFeatured ? (
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-sprout text-pine font-bold px-2.5 py-1">
                        Primary Care Desk
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-paper border border-sage-border text-slateink px-2 py-0.5">
                        Direct Desk
                      </span>
                    )}
                  </div>

                  <p
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isFeatured ? "text-sprout/90" : "text-slateink"
                    }`}
                  >
                    {pathway.audience}
                  </p>

                  <h3
                    className={`font-serif text-2xl sm:text-[1.65rem] font-semibold leading-snug ${
                      isFeatured ? "text-paper" : "text-ink"
                    }`}
                  >
                    {pathway.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isFeatured ? "text-sage-mist" : "text-slateink"
                    }`}
                  >
                    {pathway.description}
                  </p>
                </div>

                <div
                  className={`mt-7 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isFeatured ? "border-botanical/60" : "border-sage-border"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] whitespace-nowrap ${
                      isFeatured ? "text-sprout" : "text-slateink"
                    }`}
                  >
                    Window: {visitWindow}
                  </span>

                  <OriginButton
                    type="button"
                    rippleColor={
                      isFeatured ? "rgba(27, 59, 30, 0.25)" : "rgba(249, 250, 245, 0.38)"
                    }
                    onClick={() => {
                      onSelectPathway(pathway.id, pathway.presetSubject, pathway.visitType, note);
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`!w-full sm:!w-auto group font-semibold text-xs uppercase tracking-wider px-4 py-3 min-h-[44px] whitespace-nowrap shrink-0 ${
                      isFeatured
                        ? "bg-sprout hover:bg-paper text-pine border border-sprout"
                        : isSelected
                        ? "bg-cobalt text-paper border border-cobalt"
                        : "bg-botanical hover:bg-pine text-paper border border-botanical"
                    }`}
                  >
                    <span>{isSelected ? "Selected" : pathway.ctaLabel}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 anticipate-arrow shrink-0" />
                  </OriginButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
