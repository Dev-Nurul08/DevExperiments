import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowRightIcon, CloseIcon, ExpandIcon, HeartCareIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { OriginAnchor, OriginButton, RollingNumber, SpringGliderTabs } from "./MotionPrimitives";
import { useInView } from "../hooks/useInView";

interface HeroSectionProps {
  hospital: HospitalProfile;
  onQuickEnquire: (subject: string, visitType: string) => void;
}

const CREST_DETAILS = [
  {
    id: "crest",
    label: "Care Crest",
    summary:
      "Mother and child cradled inside protective hands — the verified emblem of Rainbow Hospital, Nanded."
  },
  {
    id: "spectrum",
    label: "Care Spectrum",
    summary:
      "Warm coral, amber, clinical teal, cobalt, and plum tones unified into calm, family-first hospital care."
  },
  {
    id: "landmark",
    label: "Nanded 431602",
    summary:
      "Located directly at Anna Bhau Sathe Chowk, Samratnagar, Nanded with 95.4% verified GPS accuracy."
  }
] as const;

type CrestTabId = (typeof CREST_DETAILS)[number]["id"];

export function HeroSection({ hospital, onQuickEnquire }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<CrestTabId>("crest");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [flipAnimating, setFlipAnimating] = useState(false);
  const [flipTransform, setFlipTransform] = useState("translate3d(0,0,0) scale(1)");
  const [originStyle, setOriginStyle] = useState<CSSProperties>({});

  const cardRef = useRef<HTMLDivElement | null>(null);
  const modalPanelRef = useRef<HTMLDivElement | null>(null);
  const { ref: staggerRef, inView } = useInView(0.05);

  const activeDetail = CREST_DETAILS.find((d) => d.id === activeTab) || CREST_DETAILS[0];

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  function openLightbox(triggerEl?: HTMLElement | null) {
    const sourceRect = cardRef.current?.getBoundingClientRect();
    const btnRect = triggerEl?.getBoundingClientRect();
    if (btnRect) {
      setOriginStyle({
        transformOrigin: `${btnRect.left + btnRect.width / 2}px ${btnRect.top + btnRect.height / 2}px`
      });
    }

    setLightboxOpen(true);

    if (
      sourceRect &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      requestAnimationFrame(() => {
        const targetRect = modalPanelRef.current?.getBoundingClientRect();
        if (!targetRect) return;
        const dx = sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
        const dy = sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
        const sx = Math.max(0.35, sourceRect.width / targetRect.width);
        const sy = Math.max(0.35, sourceRect.height / targetRect.height);

        setFlipAnimating(false);
        setFlipTransform(
          `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
        );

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
    const sourceRect = cardRef.current?.getBoundingClientRect();
    const targetRect = modalPanelRef.current?.getBoundingClientRect();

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
      setFlipTransform(
        `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
      );
      window.setTimeout(() => setLightboxOpen(false), 240);
    } else {
      setLightboxOpen(false);
    }
  }

  return (
    <section id="overview" className="bg-paper border-b border-crest-border">
      <div
        ref={staggerRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 stagger-container ${
          inView ? "is-visible" : ""
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Identity */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div
              className="stagger-item inline-flex items-center gap-2 bg-blush border border-crest-border px-3 py-1.5"
              style={{ "--stagger-idx": 0 } as CSSProperties}
            >
              <span className="w-2 h-2 bg-teal-care inline-block shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-plum font-semibold">
                {hospital.regionLabel}
              </span>
            </div>

            <div className="stagger-item space-y-3" style={{ "--stagger-idx": 1 } as CSSProperties}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-ink leading-[1.06] tracking-tight">
                {hospital.name}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-plum font-medium italic">
                Compassionate Family &amp; Patient Care in Samratnagar, Nanded
              </p>
            </div>

            <p
              className="stagger-item text-sm sm:text-base text-muted leading-relaxed max-w-2xl"
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              Serving patients and families at{" "}
              <strong className="text-ink font-semibold">
                Anna Bhau Sathe Chowk, Samratnagar, Nanded ({hospital.address.pincode})
              </strong>
              . Reach our reception desk directly by phone, copy verified GPS directions before you
              travel, or submit a trackable visit inquiry in seconds.
            </p>

            {/* Primary Actions — Fitts's Law targets */}
            <div
              className="stagger-item flex flex-col sm:flex-row flex-wrap gap-3 pt-1"
              style={{ "--stagger-idx": 3 } as CSSProperties}
            >
              <OriginButton
                type="button"
                onClick={() => {
                  onQuickEnquire("Consultation & OPD Timings Inquiry", "Consultation & Timings");
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="anticipate-group bg-plum hover:bg-plum-dark text-paper text-sm font-semibold px-6 py-3.5 border border-plum min-h-[50px] transition-colors"
              >
                <span>Enquire / Book Visit</span>
                <ArrowRightIcon className="w-4 h-4 anticipate-arrow" />
              </OriginButton>

              <OriginAnchor
                href={hospital.contact.mobileHref}
                rippleColor="rgba(229, 169, 76, 0.35)"
                className="bg-indigo-ink hover:bg-ink text-paper text-sm font-semibold px-6 py-3.5 border border-indigo-ink min-h-[50px] transition-colors"
              >
                <PhoneIcon className="w-4 h-4 text-amber-crest" />
                <span>Call {hospital.contact.mobile}</span>
              </OriginAnchor>

              <OriginAnchor
                href="#location"
                rippleColor="rgba(109, 40, 107, 0.16)"
                className="bg-white hover:bg-blush text-ink text-sm font-semibold px-5 py-3.5 border border-crest-border hover:border-plum min-h-[50px] transition-colors"
              >
                <MapPinIcon className="w-4 h-4 text-coral" />
                <span>Directions &amp; Map</span>
              </OriginAnchor>
            </div>

            {/* Verified Metrics Grid */}
            <div
              className="stagger-item grid grid-cols-3 border border-crest-border bg-white divide-x divide-crest-border max-w-xl"
              style={{ "--stagger-idx": 4 } as CSSProperties}
            >
              <div className="p-3.5 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Nanded PIN</p>
                <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-ink">
                  <RollingNumber value={hospital.address.pincode} />
                </p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">GPS Accuracy</p>
                <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-teal-care">
                  <RollingNumber value={`${hospital.mapConfidencePct}%`} />
                </p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Desk Code</p>
                <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-plum">RBH-ID</p>
              </div>
            </div>
          </div>

          {/* Right Authentic Emblem Frame + Detail Tabs + FLIP Lightbox */}
          <div className="lg:col-span-5 min-w-0">
            <div
              ref={cardRef}
              className="stagger-item bg-blush border border-crest-border p-5 sm:p-6 editorial-frame space-y-5"
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 border-b border-crest-border pb-3">
                <div className="flex items-center gap-2">
                  <HeartCareIcon className="w-4 h-4 text-plum shrink-0" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold">
                    Verified Hospital Emblem
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => openLightbox(e.currentTarget)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-plum hover:text-plum-dark bg-white border border-crest-border hover:border-plum px-2.5 py-1.5 transition-colors"
                  aria-label="Inspect hospital emblem full screen"
                >
                  <ExpandIcon className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => openLightbox(e.currentTarget)}
                className="w-full bg-white border border-crest-border p-6 sm:p-8 flex items-center justify-center group focus-visible:outline-plum cursor-pointer hover:border-plum transition-colors"
                aria-label="Open full-screen view of Rainbow Hospital emblem"
              >
                <img
                  src={hospital.assets.logo}
                  alt="Rainbow Hospital verified mother-and-child care emblem"
                  className="w-52 h-52 sm:w-60 sm:h-60 object-contain"
                />
              </button>

              <div className="space-y-3">
                <SpringGliderTabs
                  items={CREST_DETAILS.map((d) => ({ id: d.id, label: d.label }))}
                  activeId={activeTab}
                  onChange={(id) => setActiveTab(id as CrestTabId)}
                  ariaLabel="Hospital Emblem Details"
                  className="w-full justify-between"
                />

                <div className="bg-white border border-crest-border p-3.5">
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">{activeDetail.summary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible FLIP Shared-Element Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rainbow Hospital Emblem Preview"
          className="fixed inset-0 z-50 bg-indigo-ink/85 flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            ref={modalPanelRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              ...originStyle,
              transform: flipTransform,
              transition: flipAnimating
                ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none"
            }}
            className="bg-paper border-2 border-amber-crest max-w-lg w-full p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-crest-border pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-plum font-semibold">
                  Official Brand Emblem · Nanded
                </p>
                <h2 className="font-serif text-2xl font-bold text-ink">{hospital.name}</h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="w-11 h-11 inline-flex items-center justify-center border border-crest-border bg-white text-ink hover:border-plum"
                aria-label="Close emblem preview"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white border border-crest-border p-6 flex items-center justify-center">
              <img
                src={hospital.assets.logo}
                alt="Rainbow Hospital authentic emblem full preview"
                className="w-64 h-64 sm:w-72 sm:h-72 object-contain"
              />
            </div>

            <div className="bg-blush border border-crest-border p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-muted">
                Source: Verified Facebook Page (112778814735146)
              </span>
              <span className="font-mono font-semibold text-plum">{hospital.website.domainDisplay}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
