import { useState, type CSSProperties } from "react";
import type { HospitalProfile } from "../types/hospital";
import { useInView } from "../hooks/useInView";
import { ArrowRightIcon } from "./Icons";
import { OriginButton } from "./MotionPrimitives";

interface CarePathwaysSectionProps {
  hospital: HospitalProfile;
  selectedPathwayId: string | null;
  onSelectPathway: (params: {
    pathwayId: string;
    subject: string;
    visitType: string;
    preferredWindow: string;
    callerRole: string;
    messageNote: string;
  }) => void;
}

const CALLER_ROLES = ["Patient", "Parent / Guardian", "Family Attendant"] as const;
const TIME_WINDOWS = [
  "Confirm Available Hours",
  "Morning Session",
  "Afternoon Session",
  "Evening Session"
] as const;

export function CarePathwaysSection({
  hospital,
  selectedPathwayId,
  onSelectPathway
}: CarePathwaysSectionProps) {
  const [callerRole, setCallerRole] = useState<string>("Patient");
  const [preferredWindow, setPreferredWindow] = useState<string>("Confirm Available Hours");
  const { ref, inView } = useInView(0.08);

  function triggerSelection(pathway: HospitalProfile["carePathways"][number]) {
    const note = `Inquiry via ${pathway.title} (${callerRole}; Preferred timing: ${preferredWindow}). Please confirm current consultation schedule at Rainbow Hospital, Samratnagar.`;
    onSelectPathway({
      pathwayId: pathway.id,
      subject: pathway.presetSubject,
      visitType: pathway.visitType,
      preferredWindow,
      callerRole,
      messageNote: note
    });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="care-desk" className="bg-paper border-b border-crest-border">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10 stagger-container ${
          inView ? "is-visible" : ""
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
              02 / Care Desk &amp; Visit Configurator
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              Prepare Your Visit Inquiry Before Calling or Arriving
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Choose who is inquiring and your preferred timing window below, then select a desk
              pathway to pre-fill your reception request automatically.
            </p>
          </div>
          <div className="font-mono text-xs text-muted bg-blush border border-crest-border px-3.5 py-2 self-start lg:self-auto">
            LIVE PREFILL &middot; SYNCS DIRECTLY TO DESK FORM
          </div>
        </div>

        {/* Interactive Visit Configurator Controls */}
        <div className="bg-blush border border-crest-border p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted font-semibold">
                1. Who Is Inquiring?
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Caller Role">
                {CALLER_ROLES.map((role) => {
                  const active = callerRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setCallerRole(role)}
                      className={`px-3 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                        active
                          ? "bg-plum text-paper border-plum"
                          : "bg-white text-ink border-crest-border hover:border-plum"
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted font-semibold">
                2. Preferred Timing Window
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Preferred Timing Window">
                {TIME_WINDOWS.map((win) => {
                  const active = preferredWindow === win;
                  return (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setPreferredWindow(win)}
                      className={`px-3 py-2 text-xs font-semibold border transition-colors min-h-[40px] ${
                        active
                          ? "bg-indigo-ink text-paper border-indigo-ink"
                          : "bg-white text-ink border-crest-border hover:border-plum"
                      }`}
                    >
                      {win}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Care Pathway Cards — Pathway 02 isolated via Von Restorff Effect */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {hospital.carePathways.map((pathway, idx) => {
            const isSelected = selectedPathwayId === pathway.id;
            const isFeatured = pathway.featured;

            return (
              <article
                key={pathway.id}
                style={{ "--stagger-idx": idx } as CSSProperties}
                className={`stagger-item flex flex-col justify-between p-6 sm:p-7 transition-colors ${
                  isFeatured
                    ? "bg-indigo-ink text-paper border-2 border-amber-crest focal-frame"
                    : isSelected
                      ? "bg-blush text-ink border-2 border-plum"
                      : "bg-white text-ink border border-crest-border hover:border-plum"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`flex items-center justify-between gap-2 pb-3 border-b ${
                      isFeatured ? "border-amber-crest/35" : "border-crest-border"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tracking-wider ${
                        isFeatured ? "text-amber-crest" : "text-plum"
                      }`}
                    >
                      {pathway.code}
                    </span>
                    {isFeatured ? (
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 bg-amber-crest text-indigo-ink font-bold">
                        PRIORITY CARE DESK
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {isSelected ? "SELECTED" : "DIRECT DESK"}
                      </span>
                    )}
                  </div>

                  <p
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isFeatured ? "text-paper/80" : "text-muted"
                    }`}
                  >
                    {pathway.audience}
                  </p>

                  <h3
                    className={`font-serif text-2xl sm:text-[1.7rem] font-bold leading-snug ${
                      isFeatured ? "text-paper" : "text-ink"
                    }`}
                  >
                    {pathway.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isFeatured ? "text-paper/90" : "text-muted"
                    }`}
                  >
                    {pathway.description}
                  </p>
                </div>

                <div className="pt-6 space-y-3">
                  <div
                    className={`text-[11px] font-mono px-3 py-2 border ${
                      isFeatured
                        ? "bg-paper/10 border-amber-crest/30 text-amber-crest"
                        : "bg-paper border-crest-border text-muted"
                    }`}
                  >
                    Config: {callerRole} · {preferredWindow}
                  </div>

                  <OriginButton
                    type="button"
                    onClick={() => triggerSelection(pathway)}
                    rippleColor={
                      isFeatured ? "rgba(34, 31, 75, 0.25)" : "rgba(252, 249, 245, 0.35)"
                    }
                    className={`anticipate-group w-full py-3.5 px-5 text-xs font-semibold uppercase tracking-wider border min-h-[48px] transition-colors ${
                      isFeatured
                        ? "bg-amber-crest hover:bg-paper text-indigo-ink border-amber-crest"
                        : "bg-plum hover:bg-plum-dark text-paper border-plum"
                    }`}
                  >
                    <span>{pathway.ctaLabel}</span>
                    <ArrowRightIcon className="w-4 h-4 anticipate-arrow" />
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
