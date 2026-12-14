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
  PulseShieldIcon,
  QuoteIcon
} from "../components/Icons";
import { ImageLightbox, VideoPlayerModal } from "../components/MediaModals";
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

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
  } | null>(null);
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
      caption: "Rane Hospital Pvt. Ltd., 37 Pestom Sagar Road No. 2, Chembur West, Mumbai 400089",
      badge: "Est. 1987 · Campus"
    },
    cardiac: {
      label: "Heart Center",
      src: catalog.assets.heartHero,
      caption: "Dedicated Mumbai Heart Clinic & Interventional Cardiology Unit serving since 1987",
      badge: "Cardiac Excellence"
    },
    crest: {
      label: "Hospital Crest",
      src: hospital.assets.logo,
      caption: "Official NABH Entry-Level accredited emblem of Rane Hospital Multispeciality",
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
  const featuredVideos = catalog.videos.slice(0, 4);
  const featuredBlogs = catalog.blogs.slice(0, 3);

  return (
    <>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="bg-paper border-b border-sage-border">
        <div
          ref={heroRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div
                className={`stagger-item inline-flex items-center gap-3 ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 0 } as CSSProperties}
              >
                <span className="h-[2px] w-10 bg-botanical shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                  Working Since 1987 &middot; Over 40 Years in Chembur, Mumbai
                </span>
              </div>

              <h1
                className={`stagger-item font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] font-semibold text-ink tracking-tight ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 1 } as CSSProperties}
              >
                Four Decades of{" "}
                <span className="italic font-medium text-botanical">Compassionate</span>{" "}
                Multispeciality &amp; Cardiac Care.
              </h1>

              <p
                className={`stagger-item text-base sm:text-lg text-slateink leading-relaxed max-w-2xl ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 2 } as CSSProperties}
              >
                {catalog.about.summary}
              </p>

              {/* Action Buttons */}
              <div
                className={`stagger-item flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1 ${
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
                  className="anticipate-arrow inline-flex items-center justify-center gap-2.5 bg-botanical hover:bg-pine text-paper font-semibold text-sm px-6 py-4 min-h-[50px] transition-colors squash-press"
                >
                  <CalendarIcon className="w-4 h-4 shrink-0" />
                  <span>Book Appointment</span>
                  <ArrowRightIcon className="w-4 h-4 arrow-glyph shrink-0" />
                </Link>

                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-2 bg-sage-wash hover:bg-sage-mist border border-botanical text-botanical font-semibold text-sm px-6 py-4 min-h-[50px] transition-colors squash-press"
                >
                  <span>Find a Doctor (35)</span>
                </Link>

                <a
                  href={catalog.contacts.phones.emergencyTel}
                  className="inline-flex items-center justify-center gap-2 bg-paper hover:bg-sage-wash border border-crimson text-crimson font-semibold text-sm px-5 py-4 min-h-[50px] transition-colors squash-press"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0" />
                  <span>24×7: {catalog.contacts.phones.emergency}</span>
                </a>
              </div>

              {/* Rolling Verified Key Figures */}
              <dl
                className={`stagger-item grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-sage-border ${
                  heroInView ? "is-visible" : ""
                }`}
                style={{ "--stagger-idx": 4 } as CSSProperties}
              >
                <div className="bg-sage-wash border border-sage-border p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-slateink">
                    Established
                  </dt>
                  <dd className="font-mono text-xl font-semibold text-ink mt-1">
                    <RollingNumber value={1987} triggerOnView={false} />
                  </dd>
                </div>
                <div className="bg-sage-wash border border-sage-border p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-slateink">
                    Specialities
                  </dt>
                  <dd className="font-mono text-xl font-semibold text-botanical mt-1">
                    <RollingNumber value={catalog.specialities.length} triggerOnView={false} /> Depts
                  </dd>
                </div>
                <div className="bg-sage-wash border border-sage-border p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-slateink">
                    Specialists
                  </dt>
                  <dd className="font-mono text-xl font-semibold text-cobalt mt-1">
                    <RollingNumber value={catalog.doctors.length} triggerOnView={false} /> Doctors
                  </dd>
                </div>
                <div className="bg-sage-wash border border-sage-border p-3.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-slateink">
                    Emergency
                  </dt>
                  <dd className="font-mono text-xl font-semibold text-crimson mt-1">24&times;7 Open</dd>
                </div>
              </dl>
            </div>

            {/* Right FLIP-Enabled Campus / Cardiac / Crest Showcase Card */}
            <div
              className={`lg:col-span-5 min-w-0 stagger-item ${heroInView ? "is-visible" : ""}`}
              style={{ "--stagger-idx": 2 } as CSSProperties}
            >
              <div
                ref={showcaseCardRef}
                className="bg-sage-wash border border-sage-border p-4 sm:p-5 editorial-frame"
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
                    ariaLabel="Hospital showcase selector"
                    size="sm"
                  />
                </div>

                <div className="mt-4 bg-paper border border-sage-border relative aspect-[4/3] flex items-center justify-center overflow-hidden p-3">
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
                    className="!w-auto absolute bottom-3 right-3 bg-pine/95 hover:bg-botanical text-paper font-mono text-[10px] uppercase tracking-wider px-3 py-2 border border-botanical"
                  >
                    <ExpandIcon className="w-3.5 h-3.5" />
                    <span>Expand View</span>
                  </OriginButton>
                </div>

                <p className="mt-3 text-xs text-slateink leading-relaxed">{activeShowcase.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK CONTACT & ACCESS BRIDGE STRIP (Matching ranehospital.com action boxes) */}
      <section className="bg-pine text-paper border-b border-botanical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={catalog.contacts.phones.emergencyTel}
            className="bg-botanical/30 border border-sprout/40 hover:border-sprout p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-sprout block">
                24×7 Emergency Desk
              </span>
              <span className="font-serif text-lg font-semibold">{catalog.contacts.phones.emergency}</span>
            </div>
            <PhoneIcon className="w-5 h-5 text-sprout shrink-0" />
          </a>

          <Link
            to="/doctors"
            className="bg-botanical/20 border border-botanical hover:border-sprout p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-sprout block">
                Find a Doctor
              </span>
              <span className="font-serif text-lg font-semibold">35 Specialists Directory</span>
            </div>
            <ArrowRightIcon className="w-5 h-5 text-sprout shrink-0" />
          </Link>

          <Link
            to="/make-appointment"
            className="bg-botanical/20 border border-botanical hover:border-sprout p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-sprout block">
                Book Appointment
              </span>
              <span className="font-serif text-lg font-semibold">{catalog.contacts.phones.appointment}</span>
            </div>
            <CalendarIcon className="w-5 h-5 text-sprout shrink-0" />
          </Link>

          <a
            href={catalog.contacts.portals.driefcaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sprout text-pine hover:bg-paper p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-pine/80 block">
                External Registration
              </span>
              <span className="font-serif text-lg font-semibold">Driefcase Portal</span>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-pine shrink-0" />
          </a>
        </div>
      </section>

      {/* 3. ABOUT SNAPSHOT & CHAIRMAN'S MESSAGE */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-botanical shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                About Rane Hospital
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              {catalog.about.headline}
            </h2>
            <p className="text-sm sm:text-base text-slateink leading-relaxed">
              {catalog.about.secondary}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {catalog.about.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="bg-sage-wash border border-sage-border px-3.5 py-2.5 text-xs font-medium text-ink flex items-center gap-2"
                >
                  <span className="w-2 h-2 bg-botanical shrink-0" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
              >
                <span>Read Full Hospital Story</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
              >
                <span>Ethics &amp; Research</span>
              </Link>
              <Link
                to="/csr-activities"
                className="inline-flex items-center gap-2 border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
              >
                <span>CSR Initiatives</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-sage-wash border border-sage-border border-t-4 border-t-pine p-6 sm:p-8 space-y-4">
            <QuoteIcon className="w-8 h-8 text-botanical/30" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-botanical font-semibold">
              From The Chairman&apos;s Desk
            </p>
            <blockquote className="font-serif text-xl sm:text-2xl text-ink leading-snug italic">
              &ldquo;{catalog.about.chairman.message}&rdquo;
            </blockquote>
            <div className="pt-3 border-t border-sage-border flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-serif text-lg font-semibold text-ink">
                  {catalog.about.chairman.name}
                </p>
                <p className="text-xs text-slateink">{catalog.about.chairman.credentials}</p>
              </div>
              <Link
                to="/core-team"
                className="font-mono text-xs text-cobalt font-semibold hover:underline"
              >
                Meet Core Team &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALL 19 SPECIALITIES HORIZONTAL FLING RAIL */}
      <SpecialitySnapRail specialities={catalog.specialities} />

      {/* 5. CORE MEDICAL LEADERSHIP PREVIEW */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sage-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Clinical Leadership
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
                Core Team &amp; Senior Specialists
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
            >
              <span>Browse All {catalog.doctors.length} Doctors</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                  <div className="p-4 space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold block">
                      {doc.department}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-ink">{doc.name}</h3>
                    <p className="text-xs text-slateink line-clamp-2">{doc.qualification}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2 border-t border-sage-border/70">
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
                    className="w-full bg-paper hover:bg-botanical hover:text-paper border border-botanical text-botanical text-xs font-semibold py-2.5 min-h-[40px] transition-colors squash-press"
                  >
                    Book Consultation
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CERTIFICATES & MID-DAY RECOGNITION */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sage-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Quality Accreditations &amp; Press
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
                NABH Accredited &amp; Kayakalp Honored
              </h2>
            </div>
            <Link to="/gallery" className="font-mono text-xs text-cobalt font-semibold hover:underline">
              Explore Infrastructure &amp; Awards &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalog.certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: cert.image,
                    title: cert.title,
                    subtitle: cert.subtitle
                  })
                }
                className="text-left bg-paper border border-sage-border p-4 space-y-3 editorial-frame"
              >
                <div className="aspect-[4/3] bg-sage-wash border border-sage-border flex items-center justify-center p-3 overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-botanical font-mono text-[10px] uppercase tracking-wider">
                    <AwardIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-ink mt-1">{cert.title}</h3>
                </div>
              </button>
            ))}
          </div>

          {/* Mid-Day Feature Strip */}
          <div className="bg-paper border-2 border-pine p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: catalog.about.middayArticle.image,
                    title: catalog.about.middayArticle.title,
                    subtitle: catalog.about.middayArticle.publication
                  })
                }
                className="w-full bg-sage-wash border border-sage-border p-2 block hover:border-botanical transition-colors"
              >
                <img
                  src={catalog.about.middayArticle.image}
                  alt={catalog.about.middayArticle.title}
                  loading="lazy"
                  className="w-full h-56 object-contain"
                />
              </button>
            </div>
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] bg-pine text-sprout px-2.5 py-1 inline-block">
                {catalog.about.middayArticle.publication}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-snug">
                {catalog.about.middayArticle.title}
              </h3>
              <p className="text-sm text-slateink leading-relaxed">
                {catalog.about.middayArticle.excerpt}
              </p>
              <a
                href={catalog.about.middayArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3 min-h-[44px] transition-colors"
              >
                <span>Read Original Mid-Day Article</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS, VIDEOS & QR FEEDBACK */}
      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sage-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Patient Voices &amp; Video Gallery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
                What Our Patients Say
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/testimonials"
                className="border border-sage-border hover:border-botanical text-ink text-xs font-semibold px-4 py-2.5 min-h-[40px] flex items-center"
              >
                All Testimonials
              </Link>
              <Link
                to="/videos"
                className="bg-botanical hover:bg-pine text-paper text-xs font-semibold px-4 py-2.5 min-h-[40px] flex items-center gap-1.5"
              >
                <span>All {catalog.videos.length} Videos</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Written Patient Reviews + QR Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {catalog.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-sage-wash border border-sage-border p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <QuoteIcon className="w-5 h-5 text-botanical/40" />
                  <p className="text-sm text-ink leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                </div>
                <footer className="pt-3 border-t border-sage-border">
                  <cite className="not-italic font-serif text-base font-semibold text-ink block">
                    {item.name}
                  </cite>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical">
                    {item.location} &middot; {item.department}
                  </span>
                </footer>
              </blockquote>
            ))}

            {/* QR Feedback Card */}
            <div className="bg-pine text-paper border border-pine p-5 flex flex-col items-center justify-between text-center space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
                Share Your Feedback
              </p>
              <div className="bg-paper p-2 border border-sprout">
                <img
                  src={catalog.assets.reviewQr}
                  alt="Scan QR to share your feedback for Rane Hospital"
                  className="w-28 h-28 object-contain"
                />
              </div>
              <p className="text-xs text-sage-mist">Scan QR or tap to review your visit experience</p>
            </div>
          </div>

          {/* Featured YouTube Videos Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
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
                    <span className="w-11 h-11 bg-crimson text-paper flex items-center justify-center border border-paper">
                      <PlayIcon className="w-5 h-5 ml-0.5" />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-botanical">
                    {vid.category}
                  </span>
                  <h3 className="font-serif text-sm font-semibold text-ink mt-1 line-clamp-2">
                    {vid.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HEALTH BLOG PREVIEWS + PEAK-END LOCATION / APPOINTMENT CTA */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sage-border pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                Patient Health Journal
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink mt-1">
                Recent Health Articles
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 border border-botanical text-botanical hover:bg-botanical hover:text-paper text-xs font-semibold px-4 py-2.5 min-h-[40px] transition-colors"
            >
              <span>Read All {catalog.blogs.length} Articles</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((post) => (
              <article
                key={post.slug}
                className="bg-paper border border-sage-border p-6 flex flex-col justify-between space-y-4 editorial-frame"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slateink">
                    <span>{post.date}</span>
                    <span>
                      {Math.max(2, Math.round(post.sections.join(" ").split(/\s+/).length / 180))} min read
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slateink leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="anticipate-arrow inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-botanical hover:text-pine pt-2"
                >
                  <span>Read Full Article</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 arrow-glyph" />
                </Link>
              </article>
            ))}
          </div>

          {/* Final Peak-End Location & Appointment Callout */}
          <div className="bg-pine text-paper border-2 border-botanical p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-sprout uppercase tracking-widest">
                <PulseShieldIcon className="w-4 h-4" />
                <span>Chembur West Campus · Open 24 Hours</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Need a specialist appointment or urgent cardiac guidance in Mumbai?
              </h2>
              <p className="text-xs sm:text-sm text-sage-mist">
                {catalog.contacts.address.formatted} &middot; GPS{" "}
                {catalog.contacts.coordinates.lat.toFixed(6)},{" "}
                {catalog.contacts.coordinates.lon.toFixed(6)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/make-appointment"
                className="inline-flex items-center gap-2 bg-sprout text-pine hover:bg-paper font-semibold text-sm px-6 py-4 min-h-[48px] transition-colors"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>Book Online Desk</span>
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 border border-sprout text-paper hover:bg-botanical font-semibold text-sm px-6 py-4 min-h-[48px] transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                <span>Directions &amp; Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shared FLIP Hero Lightbox */}
      {flipOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4 sm:p-6"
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
            className="bg-paper border-2 border-pine max-w-3xl w-full p-5 sm:p-8 space-y-5 will-change-transform editorial-frame"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sage-border pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                  {activeShowcase.badge}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ink mt-1">
                  {catalog.contacts.hospitalName} &mdash; {activeShowcase.label}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeFlipLightbox}
                aria-label="Close expanded view"
                className="w-11 h-11 inline-flex items-center justify-center border border-sage-border hover:border-botanical bg-sage-wash text-ink squash-press shrink-0"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-sage-wash border border-sage-border p-4 flex items-center justify-center max-h-[60vh]">
              <img
                src={activeShowcase.src}
                alt={activeShowcase.label}
                className={`max-h-[55vh] w-full object-contain ${
                  showcaseTab === "crest" ? "logo-blend max-w-xs" : ""
                }`}
              />
            </div>

            <p className="text-sm text-slateink">{activeShowcase.caption}</p>
          </div>
        </div>
      )}

      <ImageLightbox
        open={Boolean(lightboxImage)}
        src={lightboxImage?.src || ""}
        title={lightboxImage?.title || ""}
        subtitle={lightboxImage?.subtitle}
        onClose={() => setLightboxImage(null)}
      />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
