import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowRightIcon, CloseIcon, ExpandIcon, MapPinIcon, PhoneIcon, PulseShieldIcon } from "./Icons";
import { OriginAnchor, OriginButton, RollingNumber, SpringGliderTabs } from "./MotionPrimitives";
import { useInView } from "../hooks/useInView";

interface HeroSectionProps {
  hospital: HospitalProfile;
  onSelectSubject: (subject: string, visitType?: string) => void;
}

const CREST_DETAILS = [
  {
    id: "vitality",
    label: "Vitality",
    summary:
      "Botanical leaf emblem symbolizing patient recovery, calm restorative care, and sustained family well-being."
  },
  {
    id: "precision",
    label: "Helix Care",
    summary:
      "Crimson and cobalt double-helix crest reflecting clinical diagnostics, multidisciplinary review, and structured follow-up."
  },
  {
    id: "campus",
    label: "Chembur 400089",
    summary:
      "Verified on Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai with direct single-tap reception reach."
  }
] as const;

type CrestTabId = (typeof CREST_DETAILS)[number]["id"];

export function HeroSection({ hospital, onSelectSubject }: HeroSectionProps) {
  const [activeDetailId, setActiveDetailId] = useState<CrestTabId>("vitality");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [flipAnimating, setFlipAnimating] = useState(false);
  const [flipTransform, setFlipTransform] = useState<string>("translate3d(0,0,0) scale(1)");
  const [originStyle, setOriginStyle] = useState<CSSProperties>({});

  const crestCardRef = useRef<HTMLDivElement | null>(null);
  const lightboxPanelRef = useRef<HTMLDivElement | null>(null);
  const { ref: staggerRef, inView } = useInView(0.1);

  const activeDetail = CREST_DETAILS.find((d) => d.id === activeDetailId) || CREST_DETAILS[0];

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  /**
   * Shared Element Transition (FLIP): captures the crest card DOMRect & button origin
   * and flies the enlarged card smoothly out from its exact home coordinates.
   */
  function openSharedLightbox(triggerEl?: HTMLElement | null) {
    const sourceRect = crestCardRef.current?.getBoundingClientRect();
    const btnRect = triggerEl?.getBoundingClientRect();

    if (btnRect) {
      setOriginStyle({
        transformOrigin: `${btnRect.left + btnRect.width / 2}px ${btnRect.top + btnRect.height / 2}px`
      });
    }

    setLightboxOpen(true);

    if (sourceRect && typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => {
        const targetRect = lightboxPanelRef.current?.getBoundingClientRect();
        if (!targetRect) return;
        const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
        const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
        const sx = Math.max(0.35, sourceRect.width / targetRect.width);
        const sy = Math.max(0.35, sourceRect.height / targetRect.height);

        setFlipAnimating(false);
        setFlipTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);

        requestAnimationFrame(() => {
          setFlipAnimating(true);
          setFlipTransform("translate3d(0, 0, 0) scale(1, 1)");
        });
      });
    } else {
      setFlipAnimating(true);
      setFlipTransform("translate3d(0, 0, 0) scale(1, 1)");
    }
  }

  function closeLightbox() {
    const sourceRect = crestCardRef.current?.getBoundingClientRect();
    const targetRect = lightboxPanelRef.current?.getBoundingClientRect();

    if (
      sourceRect &&
      targetRect &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
      const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
      const sx = Math.max(0.35, sourceRect.width / targetRect.width);
      const sy = Math.max(0.35, sourceRect.height / targetRect.height);
      setFlipAnimating(true);
      setFlipTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);
      window.setTimeout(() => {
        setLightboxOpen(false);
      }, 240);
    } else {
      setLightboxOpen(false);
    }
  }

  return (
    <section id="overview" className="bg-paper border-b border-sage-border">
      <div
        ref={staggerRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column with Staggered Reveal */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div
              className={`stagger-item inline-flex items-center gap-3 ${inView ? "is-visible" : ""}`}
              style={{ "--stagger-idx": 0 } as CSSProperties}
            >
              <span className="h-[2px] w-10 bg-botanical shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                {hospital.regionLabel}
              </span>
            </div>

            <h1
              className={`stagger-item font-serif text-4xl sm:text-5xl lg:text-[3.55rem] leading-[1.06] font-semibold text-ink tracking-tight ${
                inView ? "is-visible" : ""
              }`}
              style={{ "--stagger-idx": 1 } as CSSProperties}
            >
              Trusted Multispeciality Care in{" "}
              <span className="italic font-medium text-botanical">Pestom Sagar,</span> Chembur.
            </h1>

            <p
              className={`stagger-item text-base sm:text-lg text-slateink leading-relaxed max-w-2xl ${
                inView ? "is-visible" : ""
              }`}
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              Located on Road No. 2 in Pestom Sagar Colony, Chembur West,{" "}
              <strong className="font-semibold text-ink">{hospital.name}</strong> provides
              accessible, patient-first multispeciality medical coordination with direct phone
              access, verified directions, and trackable appointment inquiries.
            </p>

            {/* Rolling Number Verified Data Chips */}
            <div
              className={`stagger-item flex flex-wrap gap-2.5 pt-1 ${inView ? "is-visible" : ""}`}
              style={{ "--stagger-idx": 3 } as CSSProperties}
            >
              <a
                href="#location"
                className="inline-flex items-center gap-2 bg-sage-wash border border-sage-border hover:border-botanical px-3.5 py-2 text-xs font-medium text-ink transition-colors min-h-[40px]"
              >
                <MapPinIcon className="w-4 h-4 text-botanical shrink-0" />
                <span>Chembur West &middot; PIN</span>
                <RollingNumber value={hospital.address.pincode} className="font-mono font-semibold text-botanical" />
              </a>

              <a
                href="#location"
                className="inline-flex items-center gap-2 bg-paper border border-sage-border hover:border-cobalt px-3.5 py-2 text-xs font-medium text-ink transition-colors min-h-[40px]"
              >
                <PulseShieldIcon className="w-4 h-4 text-cobalt shrink-0" />
                <span>GPS Pin Confidence:</span>
                <RollingNumber value={`${hospital.mapConfidencePct}%`} className="font-mono font-semibold text-cobalt" />
              </a>
            </div>

            {/* Fitts's Law Generous Primary Actions with Origin Ripple + Anticipation */}
            <div
              className={`stagger-item flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 ${
                inView ? "is-visible" : ""
              }`}
              style={{ "--stagger-idx": 4 } as CSSProperties}
            >
              <OriginAnchor
                href="#contact"
                onClick={() =>
                  onSelectSubject("OPD Consultation Appointment Request", "OPD Consultation")
                }
                className="group bg-botanical hover:bg-pine text-paper font-semibold text-sm px-7 py-4 border border-botanical hover:border-pine min-h-[52px]"
              >
                <span>Request Consultation</span>
                <ArrowRightIcon className="w-4 h-4 anticipate-arrow" />
              </OriginAnchor>

              <OriginAnchor
                href={hospital.contact.mobileHref}
                rippleColor="rgba(45, 102, 44, 0.22)"
                className="bg-sage-wash hover:bg-sage-mist text-ink font-semibold text-sm px-6 py-4 border border-botanical min-h-[52px]"
              >
                <PhoneIcon className="w-4 h-4 text-botanical" />
                <span>Call {hospital.contact.mobile}</span>
              </OriginAnchor>
            </div>
          </div>

          {/* Right Editorial Crest Showcase with Shared Element Lightbox & Interruptible Spring Tabs */}
          <div
            className={`stagger-item lg:col-span-5 min-w-0 flex justify-center lg:justify-end ${
              inView ? "is-visible" : ""
            }`}
            style={{ "--stagger-idx": 3 } as CSSProperties}
          >
            <figure
              ref={crestCardRef}
              className="editorial-frame bg-sage-wash border border-botanical p-4 sm:p-6 max-w-[420px] w-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-botanical pb-3 mb-4 border-b border-sage-border">
                <span>Plate 01 &middot; Hospital Crest</span>
                <OriginButton
                  type="button"
                  rippleColor="rgba(18, 77, 165, 0.22)"
                  onClick={(e) => openSharedLightbox(e.currentTarget)}
                  className="!w-auto text-ink hover:text-cobalt font-medium px-2 py-1 min-h-[32px]"
                  aria-label="Expand hospital crest view"
                >
                  <ExpandIcon className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </OriginButton>
              </div>

              <div className="bg-paper border border-sage-border p-4">
                <button
                  type="button"
                  onClick={(e) => openSharedLightbox(e.currentTarget)}
                  className="w-full block text-left focus:outline-none squash-press"
                  aria-label="Open full view of Rane Hospital Multispeciality crest"
                >
                  <img
                    src={hospital.assets.logo}
                    alt="Rane Hospital Multispeciality official emblem showing green botanical sprout framed by red and blue DNA double helix"
                    width={360}
                    height={360}
                    className="w-full aspect-square object-contain logo-blend block"
                  />
                </button>
              </div>

              <figcaption className="mt-4 space-y-3">
                <p className="font-serif text-xl font-semibold text-ink">
                  Restorative Care &amp; Clinical Precision
                </p>

                <SpringGliderTabs<CrestTabId>
                  options={CREST_DETAILS.map((d) => ({ id: d.id, label: d.label }))}
                  value={activeDetailId}
                  onChange={setActiveDetailId}
                  ariaLabel="Hospital emblem highlights"
                  size="sm"
                />

                <p className="text-xs sm:text-sm text-slateink leading-relaxed min-h-[3.2rem]">
                  {activeDetail.summary}
                </p>

                <div className="pt-3 border-t border-sage-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slateink">
                  <span className="inline-flex items-center gap-1">
                    <RollingNumber value={hospital.coordinates.lat.toFixed(4)} />
                    <span>&deg; N,</span>
                    <RollingNumber value={hospital.coordinates.lon.toFixed(4)} />
                    <span>&deg; E</span>
                  </span>
                  <a
                    href="#location"
                    className="text-cobalt hover:text-cobalt-dark font-semibold underline underline-offset-4"
                  >
                    View Map &amp; Directions
                  </a>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Connected 4-Column Patient Desk Bridge Strip */}
        <div
          className={`stagger-item mt-12 sm:mt-14 bg-sage-wash border border-sage-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-sage-border ${
            inView ? "is-visible" : ""
          }`}
          style={{ "--stagger-idx": 5 } as CSSProperties}
        >
          <a href="#location" className="p-4 sm:p-5 hover:bg-paper transition-colors block min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-botanical font-medium">
              Hospital Campus
            </span>
            <p className="mt-1 text-sm font-semibold text-ink">Pestom Sagar Rd No. 2</p>
            <p className="text-xs text-slateink mt-0.5">Chembur West, Mumbai {hospital.address.pincode}</p>
          </a>
          <a href={hospital.contact.mobileHref} className="p-4 sm:p-5 hover:bg-paper transition-colors block min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-botanical font-medium">
              Direct Helpline
            </span>
            <p className="mt-1 text-sm font-semibold text-ink font-mono">{hospital.contact.mobile}</p>
            <p className="text-xs text-slateink mt-0.5">Tap to dial reception</p>
          </a>
          <a href={hospital.contact.emailHref} className="p-4 sm:p-5 hover:bg-paper transition-colors block min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-cobalt font-medium">
              Email Desk
            </span>
            <p className="mt-1 text-sm font-semibold text-ink break-all">{hospital.contact.email}</p>
            <p className="text-xs text-slateink mt-0.5">Referrals &amp; visit queries</p>
          </a>
          <a href="#contact" className="p-4 sm:p-5 hover:bg-paper transition-colors block min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-crimson font-medium">
              Reference Tracking
            </span>
            <p className="mt-1 text-sm font-semibold text-ink">Instant RH-Code</p>
            <p className="text-xs text-slateink mt-0.5">Track inquiry status anytime</p>
          </a>
        </div>
      </div>

      {/* Shared Element Transition (FLIP) + Origin-Aware Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rane Hospital Multispeciality Crest Preview"
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            ref={lightboxPanelRef}
            style={{
              ...originStyle,
              transform: flipTransform,
              transition: flipAnimating
                ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none"
            }}
            className="bg-sage-wash border-2 border-botanical max-w-lg w-full p-5 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-sage-border pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-botanical font-semibold">
                {hospital.name} &middot; Official Crest
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="w-11 h-11 inline-flex items-center justify-center border border-sage-border bg-paper text-ink hover:border-botanical squash-press"
                aria-label="Close crest preview"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-paper border border-sage-border p-4">
              <img
                src={hospital.assets.logo}
                alt="Rane Hospital Multispeciality crest enlarged view"
                className="w-full max-h-[60vh] object-contain logo-blend mx-auto block"
              />
            </div>
            <p className="text-xs sm:text-sm text-slateink leading-relaxed">
              Botanical renewal framed by the clinical red-and-cobalt double helix — official visual
              identity of <strong className="text-ink">{hospital.name}</strong> in Chembur West,
              Mumbai {hospital.address.pincode}.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
