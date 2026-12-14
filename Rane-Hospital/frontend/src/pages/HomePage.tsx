import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type {
  HospitalCatalog,
  HospitalProfile,
  InquiryPrefill
} from "../types/hospital";
import {
  ArrowRightIcon,
  AwardIcon,
  CalendarIcon,
  CloseIcon,
  ExpandIcon,
  MapPinIcon,
  PhoneIcon,
  QuoteIcon
} from "../components/Icons";
import {
  OriginButton,
  RollingNumber,
  SpringGliderTabs
} from "../components/MotionPrimitives";
import { SpecialitySnapRail } from "../components/SpecialitySnapRail";
import { useInView } from "../hooks/useInView";

interface HomePageProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  onPrefillBooking: (prefill: InquiryPrefill) => void;
}

type ShowcaseTab = "campus" | "cardiac" | "crest";

export function HomePage({ hospital, catalog, onPrefillBooking }: HomePageProps) {
  const navigate = useNavigate();
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>("campus");
  const [flipOpen, setFlipOpen] = useState(false);
  const [flipAnimating, setFlipAnimating] = useState(false);
  const [flipTransform, setFlipTransform] = useState("translate3d(0,0,0) scale(1)");
  const [originStyle, setOriginStyle] = useState<CSSProperties>({});

  const showcaseCardRef = useRef<HTMLDivElement | null>(null);
  const flipPanelRef = useRef<HTMLDivElement | null>(null);
  const { ref: heroRef, inView: heroInView } = useInView(0.1);

  const showcaseMap: Record<
    ShowcaseTab,
    { label: string; src: string; caption: string }
  > = {
    campus: {
      label: "Hospital Campus",
      src: catalog.assets.building,
      caption: "37, Pestom Sagar Rd No. 2, Chembur West, Mumbai 400089"
    },
    cardiac: {
      label: "Heart Center",
      src: catalog.assets.heartHero,
      caption: "Dedicated Mumbai Heart Clinic & Cathlab Unit since 1987"
    },
    crest: {
      label: "NABH Accredited",
      src: hospital.assets.logo,
      caption: "NABH Entry-Level & Kayakalp certified hospital care"
    }
  };

  const activeShowcase = showcaseMap[showcaseTab];

  useEffect(() => {
    if (!flipOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFlipLightbox();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [flipOpen]);

  function openFlipLightbox(triggerEl?: HTMLElement | null) {
    const sourceRect = showcaseCardRef.current?.getBoundingClientRect();
    const btnRect = triggerEl?.getBoundingClientRect();
    if (btnRect) {
      setOriginStyle({
        transformOrigin: `${btnRect.left + btnRect.width / 2}px ${
          btnRect.top + btnRect.height / 2
        }px`
      });
    }
    setFlipOpen(true);

    if (
      sourceRect &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      requestAnimationFrame(() => {
        const targetRect = flipPanelRef.current?.getBoundingClientRect();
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

  function closeFlipLightbox() {
    const sourceRect = showcaseCardRef.current?.getBoundingClientRect();
    const targetRect = flipPanelRef.current?.getBoundingClientRect();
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
      window.setTimeout(() => setFlipOpen(false), 240);
    } else {
      setFlipOpen(false);
    }
  }

  const coreDoctors = catalog.doctors.filter((d) => d.isCoreTeam).slice(0, 4);

  return (
    <>
      {/* 1. COMPACT EDITORIAL HERO */}
      <section className="bg-paper border-b border-sage-border">
        <div
          ref={heroRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5">
              <div
                className={`stagger-item inline-flex items-center gap-2.5 ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 0 } as CSSProperties}
              >
                <span className="h-[2px] w-7 bg-botanical shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-botanical font-semibold">
                  Working Since 1987 &middot; Chembur West, Mumbai
                </span>
              </div>

              <h1
                className={`stagger-item font-serif text-[2rem] sm:text-5xl lg:text-[3.2rem] leading-[1.08] font-semibold text-ink tracking-tight ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 1 } as CSSProperties}
              >
                Compassionate{" "}
                <span className="italic font-medium text-botanical">Cardiac &amp; Multispeciality</span>{" "}
                Care.
              </h1>

              <p
                className={`stagger-item text-sm sm:text-base text-slateink leading-relaxed max-w-xl ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 2 } as CSSProperties}
              >
                Serving Mumbai for over 40 years with NABH-accredited standards, 24×7 emergency
                care, and 19 specialized clinical departments in Pestom Sagar.
              </p>

              {/* Mobile-First 2-Button Thumb Action Row + Emergency Link */}
              <div
                className={`stagger-item grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1 ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 3 } as CSSProperties}
              >
                <Link
                  to="/make-appointment"
                  onClick={() =>
                    onPrefillBooking({
                      subject: "OPD Consultation Appointment Request",
                      visitType: "OPD Consultation"
                    })
                  }
                  className="anticipate-arrow inline-flex items-center justify-center gap-1.5 bg-botanical hover:bg-pine text-paper font-semibold text-xs sm:text-sm px-4 sm:px-6 py-3.5 min-h-[46px] transition-colors squash-press"
                >
                  <CalendarIcon className="w-4 h-4 shrink-0" />
                  <span>Book Slot</span>
                </Link>

                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-1.5 bg-sage-wash hover:bg-sage-mist border border-botanical text-botanical font-semibold text-xs sm:text-sm px-4 sm:px-6 py-3.5 min-h-[46px] transition-colors squash-press"
                >
                  <span>35 Doctors</span>
                </Link>

                <a
                  href={catalog.contacts.phones.emergencyTel}
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 bg-paper hover:bg-sage-wash border border-crimson text-crimson font-semibold text-xs sm:text-sm px-5 py-3 min-h-[44px] transition-colors squash-press"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0" />
                  <span>24×7 Emergency: {catalog.contacts.phones.emergency}</span>
                </a>
              </div>

              {/* Single-Row Compact Metrics Bar (Fits cleanly on 390px Mobile too) */}
              <dl
                className={`stagger-item grid grid-cols-3 gap-2.5 sm:gap-4 pt-4 border-t border-sage-border ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 4 } as CSSProperties}
              >
                <div className="bg-sage-wash border border-sage-border p-2.5 sm:p-3.5">
                  <dt className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slateink">
                    Since
                  </dt>
                  <dd className="font-mono text-base sm:text-xl font-semibold text-ink mt-0.5">
                    <RollingNumber value={1987} triggerOnView={false} />
                  </dd>
                </div>
                <div className="bg-sage-wash border border-sage-border p-2.5 sm:p-3.5">
                  <dt className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slateink">
                    Specialities
                  </dt>
                  <dd className="font-mono text-base sm:text-xl font-semibold text-botanical mt-0.5">
                    <RollingNumber value={catalog.specialities.length} triggerOnView={false} /> Depts
                  </dd>
                </div>
                <div className="bg-sage-wash border border-sage-border p-2.5 sm:p-3.5">
                  <dt className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slateink">
                    Panel
                  </dt>
                  <dd className="font-mono text-base sm:text-xl font-semibold text-cobalt mt-0.5">
                    <RollingNumber value={catalog.doctors.length} triggerOnView={false} /> MDs
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right FLIP-Enabled Campus / Heart / Crest Card */}
            <div
              className={`lg:col-span-5 min-w-0 stagger-item ${heroInView ? "is-visible" : ""}`}
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              <div
                ref={showcaseCardRef}
                className="bg-sage-wash border border-sage-border p-3 sm:p-4 editorial-frame"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-sage-border">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {activeShowcase.label}
                  </span>
                  <SpringGliderTabs<ShowcaseTab>
                    options={[
                      { id: "campus", label: "Building" },
                      { id: "cardiac", label: "Heart" },
                      { id: "crest", label: "Crest" }
                    ]}
                    value={showcaseTab}
                    onChange={setShowcaseTab}
                    ariaLabel="Hospital view switcher"
                    size="sm"
                  />
                </div>

                <div className="mt-3 bg-paper border border-sage-border relative aspect-[16/10] sm:aspect-[4/3] flex items-center justify-center overflow-hidden p-2">
                  <img
                    src={activeShowcase.src}
                    alt={activeShowcase.label}
                    className={`w-full h-full ${
                      showcaseTab === "crest" ? "object-contain logo-blend p-3" : "object-contain"
                    }`}
                  />
                  <OriginButton
                    type="button"
                    rippleColor="rgba(45, 102, 44, 0.25)"
                    onClick={(e) => openFlipLightbox(e.currentTarget)}
                    aria-label="Expand image view"
                    className="!w-auto absolute bottom-2 right-2 bg-pine/95 hover:bg-botanical text-paper font-mono text-[10px] uppercase px-2.5 py-1.5 border border-botanical"
                  >
                    <ExpandIcon className="w-3 h-3" />
                    <span>Zoom</span>
                  </OriginButton>
                </div>

                <p className="mt-2.5 text-[11px] sm:text-xs text-slateink truncate">
                  {activeShowcase.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL 19 SPECIALITIES HORIZONTAL FLING RAIL */}
      <SpecialitySnapRail specialities={catalog.specialities} />

      {/* 3. CORE LEADERSHIP TEAM & CREDENTIALS */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-sage-border pb-4">
            <div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Medical Leadership
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                Core Team &amp; Specialists
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-4 py-2.5 min-h-[40px] transition-colors"
            >
              <span>All {catalog.doctors.length} Doctors</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 2x2 Grid on Mobile -> 4-col on Desktop keeps height tight & readable */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {coreDoctors.map((doc) => (
              <article
                key={doc.id}
                className="bg-sage-wash border border-sage-border flex flex-col justify-between editorial-frame overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] bg-paper border-b border-sage-border overflow-hidden">
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-3 sm:p-4 space-y-1">
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-botanical font-semibold block truncate">
                      {doc.department}
                    </span>
                    <h3 className="font-serif text-sm sm:text-lg font-semibold text-ink leading-tight">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slateink line-clamp-2">
                      {doc.qualification}
                    </p>
                  </div>
                </div>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onPrefillBooking({
                        subject: `Consultation with ${doc.name}`,
                        visitType: "OPD Consultation",
                        department: doc.department,
                        doctorName: doc.name
                      });
                      navigate("/make-appointment");
                    }}
                    className="w-full bg-paper hover:bg-botanical hover:text-paper border border-botanical text-botanical text-[11px] sm:text-xs font-semibold py-2 min-h-[38px] transition-colors squash-press"
                  >
                    Book OPD
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Compact Legacy, Research, CSR & Accreditations Strip */}
          <div className="bg-sage-wash border border-sage-border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <AwardIcon className="w-5 h-5 text-botanical shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-xs sm:text-sm text-ink">
                <strong>NABH Accredited (PEH-2019-0962) &amp; Kayakalp Honored</strong> &middot;
                Licensed Rane Ethics Committee, Guru Vidya &amp; Mid-Day Featured Institution.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0 text-xs font-semibold">
              <Link
                to="/about-us"
                className="px-3 py-2 bg-paper border border-sage-border hover:border-botanical text-ink"
              >
                About Us
              </Link>
              <Link
                to="/research"
                className="px-3 py-2 bg-paper border border-sage-border hover:border-botanical text-ink"
              >
                Research
              </Link>
              <Link
                to="/csr-activities"
                className="px-3 py-2 bg-paper border border-sage-border hover:border-botanical text-ink"
              >
                CSR
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PATIENT VOICES + FINAL ACTION STRIP */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Patient Experiences
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                What Our Patients Say
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-mono font-semibold text-cobalt">
              <Link to="/videos" className="hover:underline">
                {catalog.videos.length} Videos &rarr;
              </Link>
              <Link to="/testimonials" className="hover:underline">
                Reviews &rarr;
              </Link>
              <Link to="/blog" className="hover:underline">
                Health Blog &rarr;
              </Link>
            </div>
          </div>

          {/* Horizontal swipe on mobile (keeps vertical height short!), 3-col grid on tablet/desktop */}
          <div className="flex overflow-x-auto snap-x gap-3 pb-2 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0">
            {catalog.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="snap-start shrink-0 w-[280px] sm:w-auto bg-paper border border-sage-border p-4 sm:p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <QuoteIcon className="w-4 h-4 text-botanical/40" />
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>
                <footer className="pt-2.5 border-t border-sage-border">
                  <cite className="not-italic font-serif text-sm sm:text-base font-semibold text-ink block">
                    {item.name}
                  </cite>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical">
                    {item.location} &middot; {item.department}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Compact Location & Appointment Strip */}
          <div className="bg-pine text-paper border border-botanical p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold">
                Visit Rane Hospital, Chembur West
              </h2>
              <p className="text-xs text-sage-mist">
                {catalog.contacts.address.formatted} &middot; Open 24 Hours
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/make-appointment"
                className="inline-flex items-center gap-1.5 bg-sprout text-pine hover:bg-paper font-semibold text-xs px-5 py-3 min-h-[42px] transition-colors"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 border border-sprout text-paper hover:bg-botanical font-semibold text-xs px-5 py-3 min-h-[42px] transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                <span>Map &amp; Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shared FLIP Lightbox */}
      {flipOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeShowcase.label}
          onClick={closeFlipLightbox}
        >
          <div
            ref={flipPanelRef}
            onClick={(e) => e.stopPropagation()}
            style={{
              transform: flipTransform,
              transition: flipAnimating
                ? "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
              ...originStyle
            }}
            className="bg-paper border-2 border-pine max-w-3xl w-full p-4 sm:p-6 space-y-4 will-change-transform editorial-frame"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sage-border pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                  {activeShowcase.label}
                </p>
                <h2 className="font-serif text-lg sm:text-xl font-semibold text-ink">
                  {catalog.contacts.hospitalName}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeFlipLightbox}
                aria-label="Close expanded view"
                className="w-11 h-11 inline-flex items-center justify-center border border-sage-border bg-sage-wash text-ink squash-press shrink-0"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-sage-wash border border-sage-border p-3 flex items-center justify-center max-h-[60vh]">
              <img
                src={activeShowcase.src}
                alt={activeShowcase.label}
                className={`max-h-[55vh] w-full object-contain ${
                  showcaseTab === "crest" ? "logo-blend max-w-xs" : ""
                }`}
              />
            </div>

            <p className="text-xs sm:text-sm text-slateink">{activeShowcase.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
