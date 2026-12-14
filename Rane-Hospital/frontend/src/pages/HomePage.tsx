import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type {
  HospitalCatalog,
  HospitalProfile,
  InquiryPrefill,
  VideoItem
} from "../types/hospital";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  AwardIcon,
  CalendarIcon,
  CloseIcon,
  ExpandIcon,
  MapPinIcon,
  PhoneIcon,
  PlayIcon,
  QuoteIcon
} from "../components/Icons";
import { VideoPlayerModal } from "../components/MediaModals";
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

  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const showcaseCardRef = useRef<HTMLDivElement | null>(null);
  const flipPanelRef = useRef<HTMLDivElement | null>(null);
  const { ref: heroRef, inView: heroInView } = useInView(0.1);

  const showcaseMap: Record<
    ShowcaseTab,
    { label: string; src: string; caption: string; badge: string }
  > = {
    campus: {
      label: "Hospital Campus",
      src: catalog.assets.building,
      caption: "Rane Hospital Pvt. Ltd. · 37, Pestom Sagar Road No. 2, Chembur West, Mumbai 400089",
      badge: "Est. 1987 · Main Campus"
    },
    cardiac: {
      label: "Heart Center",
      src: catalog.assets.heartHero,
      caption: "Dedicated Mumbai Heart Clinic, Interventional Cardiology & Cathlab Unit",
      badge: "Cardiac Excellence"
    },
    crest: {
      label: "NABH Accredited",
      src: hospital.assets.logo,
      caption: "Official NABH Entry-Level & Kayakalp certified hospital identity",
      badge: "PEH-2019-0962"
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
  const featuredVideos = catalog.videos.slice(0, 2);

  return (
    <>
      {/* 1. FULL-VIEWPORT EDITORIAL LANDING HERO (Covers whole viewport cleanly right below nav) */}
      <section
        id="hero-landing"
        className="bg-paper border-b border-sage-border min-h-[calc(100svh-100px)] lg:min-h-[calc(100svh-108px)] flex flex-col justify-between"
      >
        <div
          ref={heroRef}
          className="flex-1 flex items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Editorial Hero Column */}
            <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6">
              <div
                className={`stagger-item inline-flex items-center gap-3 ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 0 } as CSSProperties}
              >
                <span className="h-[2px] w-9 bg-botanical shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                  Working Since 1987 &middot; Over 40 Years &middot; Chembur West
                </span>
              </div>

              <h1
                className={`stagger-item font-serif text-[2.3rem] sm:text-5xl lg:text-[3.65rem] xl:text-[4rem] leading-[1.05] font-semibold text-ink tracking-tight ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 1 } as CSSProperties}
              >
                Four Decades of{" "}
                <span className="italic font-medium text-botanical">Compassionate</span>{" "}
                Cardiac &amp; Multispeciality Care.
              </h1>

              <p
                className={`stagger-item text-sm sm:text-lg text-slateink leading-relaxed max-w-2xl ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 2 } as CSSProperties}
              >
                {catalog.about.summary}
              </p>

              {/* Primary Hero CTAs */}
              <div
                className={`stagger-item grid grid-cols-2 sm:flex sm:flex-wrap gap-3 pt-1 ${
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
                  className="anticipate-arrow inline-flex items-center justify-center gap-2 bg-botanical hover:bg-pine text-paper font-semibold text-xs sm:text-sm px-5 sm:px-7 py-4 min-h-[50px] transition-colors squash-press"
                >
                  <CalendarIcon className="w-4 h-4 shrink-0" />
                  <span>Book Appointment</span>
                  <ArrowRightIcon className="w-4 h-4 arrow-glyph shrink-0 hidden sm:inline" />
                </Link>

                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-2 bg-sage-wash hover:bg-sage-mist border border-botanical text-botanical font-semibold text-xs sm:text-sm px-5 sm:px-6 py-4 min-h-[50px] transition-colors squash-press"
                >
                  <span>Find a Doctor (35)</span>
                </Link>

                <a
                  href={catalog.contacts.phones.emergencyTel}
                  className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 bg-paper hover:bg-sage-wash border border-crimson text-crimson font-semibold text-xs sm:text-sm px-5 py-3.5 min-h-[48px] transition-colors squash-press"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0" />
                  <span>24×7: {catalog.contacts.phones.emergency}</span>
                </a>
              </div>

              {/* Clinical Key Indicators */}
              <ul
                className={`stagger-item grid grid-cols-2 gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-ink ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 4 } as CSSProperties}
              >
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-botanical shrink-0" aria-hidden="true" />
                  <span>NABH Accredited Care</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-botanical shrink-0" aria-hidden="true" />
                  <span>Cathlab &amp; Cardiac Surgery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-botanical shrink-0" aria-hidden="true" />
                  <span>19 Specialized Departments</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-botanical shrink-0" aria-hidden="true" />
                  <span>Rane Ethics Research Center</span>
                </li>
              </ul>
            </div>

            {/* Right Editorial Architectural Showcase Plate (FLIP Lightbox enabled) */}
            <div
              className={`lg:col-span-5 min-w-0 stagger-item ${heroInView ? "is-visible" : ""}`}
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              <div
                ref={showcaseCardRef}
                className="bg-sage-wash border border-sage-border p-3.5 sm:p-5 editorial-frame"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sage-border">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                    {activeShowcase.badge}
                  </span>
                  <SpringGliderTabs<ShowcaseTab>
                    options={[
                      { id: "campus", label: "Building" },
                      { id: "cardiac", label: "Heart Wing" },
                      { id: "crest", label: "Crest" }
                    ]}
                    value={showcaseTab}
                    onChange={setShowcaseTab}
                    ariaLabel="Hospital view switcher"
                    size="sm"
                  />
                </div>

                <div className="mt-3.5 bg-paper border border-sage-border relative aspect-[4/3] sm:min-h-[300px] lg:min-h-[340px] flex items-center justify-center overflow-hidden p-2.5">
                  <img
                    src={activeShowcase.src}
                    alt={activeShowcase.label}
                    className={`w-full h-full ${
                      showcaseTab === "crest" ? "object-contain logo-blend p-4" : "object-contain"
                    }`}
                  />
                  <OriginButton
                    type="button"
                    rippleColor="rgba(45, 102, 44, 0.25)"
                    onClick={(e) => openFlipLightbox(e.currentTarget)}
                    aria-label="Expand showcase image"
                    className="!w-auto absolute bottom-3 right-3 bg-pine/95 hover:bg-botanical text-paper font-mono text-[10px] uppercase tracking-wider px-3 py-2 border border-botanical"
                  >
                    <ExpandIcon className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </OriginButton>
                </div>

                <p className="mt-3 text-xs text-slateink leading-relaxed">
                  {activeShowcase.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fold Anchor Bar (Rests flush at bottom of viewport on desktop & mobile) */}
        <div className="bg-sage-wash border-t border-sage-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-sage-border">
            <div className="py-3.5 sm:py-4 pr-3 lg:px-4 first:lg:pl-0">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slateink block">
                Established
              </span>
              <span className="font-mono text-lg sm:text-xl font-semibold text-ink">
                <RollingNumber value={1987} triggerOnView={false} /> &middot; 40+ Yrs
              </span>
            </div>
            <div className="py-3.5 sm:py-4 pl-3 lg:px-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slateink block">
                Clinical Care
              </span>
              <span className="font-mono text-lg sm:text-xl font-semibold text-botanical">
                <RollingNumber value={catalog.specialities.length} triggerOnView={false} /> Specialities
              </span>
            </div>
            <div className="py-3.5 sm:py-4 pr-3 lg:px-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slateink block">
                Consultant Panel
              </span>
              <span className="font-mono text-lg sm:text-xl font-semibold text-cobalt">
                <RollingNumber value={catalog.doctors.length} triggerOnView={false} /> Specialists
              </span>
            </div>
            <div className="py-3.5 sm:py-4 pl-3 lg:pl-5 flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slateink block">
                  Appointments Desk
                </span>
                <a
                  href={catalog.contacts.phones.appointmentTel}
                  className="font-mono text-sm sm:text-base font-semibold text-ink hover:text-botanical"
                >
                  {catalog.contacts.phones.appointment}
                </a>
              </div>
              <Link
                to="/specialities"
                aria-label="Browse specialities"
                className="hidden sm:inline-flex w-9 h-9 items-center justify-center bg-paper border border-sage-border hover:border-botanical text-botanical shrink-0"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL 19 CLINICAL SPECIALITIES HORIZONTAL FLING RAIL */}
      <SpecialitySnapRail specialities={catalog.specialities} />

      {/* 3. ABOUT LEGACY & CHAIRMAN'S DESK + CERTIFICATES */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold block">
              About Rane Hospital Pvt. Ltd.
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              {catalog.about.headline}
            </h2>
            <p className="text-sm sm:text-base text-slateink leading-relaxed">
              {catalog.about.secondary}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[42px]"
              >
                <span>Hospital Story</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-4 py-3 min-h-[42px]"
              >
                <span>Ethics &amp; Research</span>
              </Link>
              <Link
                to="/csr-activities"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-4 py-3 min-h-[42px]"
              >
                <span>CSR Outreach</span>
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-4 py-3 min-h-[42px]"
              >
                <span>Gallery &amp; Awards</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-sage-wash border border-sage-border border-t-4 border-t-pine p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                Chairman&apos;s Desk &amp; Mid-Day Recognition
              </span>
              <QuoteIcon className="w-5 h-5 text-botanical/40" />
            </div>
            <blockquote className="font-serif text-lg sm:text-xl text-ink leading-snug italic">
              &ldquo;{catalog.about.chairman.message}&rdquo;
            </blockquote>
            <div className="pt-3 border-t border-sage-border flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-serif text-base font-semibold text-ink">
                  {catalog.about.chairman.name}
                </p>
                <p className="text-[11px] text-slateink">{catalog.about.chairman.credentials}</p>
              </div>
              <a
                href={catalog.about.middayArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cobalt hover:underline"
              >
                <AwardIcon className="w-3.5 h-3.5" />
                <span>Mid-Day Feature</span>
                <ArrowUpRightIcon className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE LEADERSHIP TEAM */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-sage-border pb-4">
            <div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Medical Panel
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                Core Team &amp; Senior Specialists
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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {coreDoctors.map((doc) => (
              <article
                key={doc.id}
                className="bg-paper border border-sage-border flex flex-col justify-between editorial-frame overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] bg-sage-wash border-b border-sage-border overflow-hidden">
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
                    className="w-full bg-sage-wash hover:bg-botanical hover:text-paper border border-botanical text-botanical text-[11px] sm:text-xs font-semibold py-2 min-h-[38px] transition-colors squash-press"
                  >
                    Book OPD
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS, VIDEO SPOTLIGHT & APPOINTMENT CTA */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-sage-border pb-4">
            <div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Patient Voices &amp; Media
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                Reviews, Stories &amp; Health Articles
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-mono font-semibold text-cobalt">
              <Link to="/videos" className="hover:underline">
                {catalog.videos.length} Videos &rarr;
              </Link>
              <Link to="/testimonials" className="hover:underline">
                Testimonials &rarr;
              </Link>
              <Link to="/blog" className="hover:underline">
                {catalog.blogs.length} Articles &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Written Reviews */}
            <div className="lg:col-span-7 flex overflow-x-auto snap-x gap-3 pb-2 lg:grid lg:grid-cols-1 lg:gap-4 lg:overflow-visible lg:pb-0">
              {catalog.testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="snap-start shrink-0 w-[285px] lg:w-auto bg-sage-wash border border-sage-border p-4 sm:p-5 flex flex-col justify-between space-y-2.5"
                >
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="flex items-center justify-between text-xs pt-1.5 border-t border-sage-border/70">
                    <cite className="not-italic font-serif text-base font-semibold text-ink">
                      {item.name}
                    </cite>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-botanical">
                      {item.location} &middot; {item.department}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>

            {/* 2 Featured Videos */}
            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              {featuredVideos.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="text-left bg-sage-wash border border-sage-border overflow-hidden group editorial-frame"
                >
                  <div className="relative aspect-video bg-ink overflow-hidden">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute inset-0 bg-ink/25 flex items-center justify-center">
                      <span className="w-10 h-10 bg-crimson text-paper flex items-center justify-center border border-paper">
                        <PlayIcon className="w-4 h-4 ml-0.5" />
                      </span>
                    </span>
                  </div>
                  <div className="p-3">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-botanical">
                      {vid.category}
                    </span>
                    <h3 className="font-serif text-xs sm:text-sm font-semibold text-ink mt-0.5 line-clamp-2">
                      {vid.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Visit & Booking CTA Band */}
          <div className="bg-pine text-paper border border-botanical p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold">
                Schedule Your Consultation or Visit Chembur West
              </h2>
              <p className="text-xs text-sage-mist">
                {catalog.contacts.address.formatted} &middot; Emergency:{" "}
                {catalog.contacts.phones.emergency} &middot; Appt:{" "}
                {catalog.contacts.phones.appointment}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to="/make-appointment"
                className="inline-flex items-center gap-1.5 bg-sprout text-pine hover:bg-paper font-semibold text-xs px-5 py-3 min-h-[44px] transition-colors"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 border border-sprout text-paper hover:bg-botanical font-semibold text-xs px-5 py-3 min-h-[44px] transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                <span>Map &amp; Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shared FLIP Hero Lightbox */}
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
                  {activeShowcase.badge}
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

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
