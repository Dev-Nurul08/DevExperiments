import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { ChevronDownIcon, PhoneIcon } from "./Icons";
import { MorphMenuIcon, RollingNumber, useDirectionalOrigin } from "./MotionPrimitives";

interface NavbarProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
}

const ABOUT_LINKS = [
  { to: "/about-us", label: "About Rane Hospital" },
  { to: "/doctors", label: "Our Doctors (35 Specialists)" },
  { to: "/core-team", label: "Core Leadership Team" },
  { to: "/research", label: "Clinical Research & Ethics" },
  { to: "/csr-activities", label: "CSR Initiatives" }
];

const MEDIA_LINKS = [
  { to: "/gallery", label: "Photo Gallery & Recognition" },
  { to: "/videos", label: "Videos & Patient Shorts (30)" },
  { to: "/testimonials", label: "Patient Testimonials" },
  { to: "/blog", label: "Health Blog (5 Articles)" }
];

const FEATURED_SPECIALITIES = [
  { slug: "cardiology", label: "Cardiology & Cardiac Surgery" },
  { slug: "cardiac-rehab", label: "Cardiac Rehab" },
  { slug: "nephrology", label: "Nephrology" },
  { slug: "gastroenterology-digestive-care", label: "Gastroenterology (Digestive)" },
  { slug: "neurology-brain-nervous-system-care", label: "Neurology & Brain Care" },
  { slug: "endocrinology", label: "Endocrinology" },
  { slug: "pulmonology", label: "Pulmonology" },
  { slug: "general-medicine", label: "General Medicine" },
  { slug: "diabetology", label: "Diabetology" },
  { slug: "dermatology", label: "Dermatology" },
  { slug: "orthopedic", label: "Orthopedic" },
  { slug: "general-surgery", label: "General Surgery" },
  { slug: "urology", label: "Urology" },
  { slug: "ophthalmology", label: "Ophthalmology" },
  { slug: "ent-ear-nose-throat-care", label: "ENT (Ear, Nose & Throat)" },
  { slug: "plastic-surgery-reconstructive-cosmetic-care", label: "Plastic & Cosmetic Surgery" },
  { slug: "hematology", label: "Hematology" },
  { slug: "radiology", label: "Radiology" },
  { slug: "psychology", label: "Psychology" }
];

type DropdownKey = "about" | "specialities" | "media" | null;

export function Navbar({ hospital, catalog }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const originProps = useDirectionalOrigin();
  const location = useLocation();
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const aboutActive = ["/about-us", "/doctors", "/core-team", "/research", "/csr-activities"].some(
    (p) => location.pathname.startsWith(p)
  );
  const specActive = location.pathname.startsWith("/specialities");
  const mediaActive = ["/gallery", "/videos", "/testimonials", "/blog"].some((p) =>
    location.pathname.startsWith(p)
  );

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-paper border-b border-sage-border">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-4"
      >
        <Link to="/" className="flex items-center gap-3 min-w-0 group">
          <img
            src={hospital.assets.logo}
            alt="Rane Hospital Pvt. Ltd. crest logo"
            width={48}
            height={48}
            className="h-11 sm:h-12 w-11 sm:w-12 object-contain logo-blend shrink-0"
          />
          <div className="min-w-0">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-ink block truncate">
              {catalog.contacts.hospitalName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-botanical block truncate">
              Est. <RollingNumber value={catalog.contacts.established} triggerOnView={false} /> &middot;
              Chembur, Mumbai
            </span>
          </div>
        </Link>

        {/* Desktop Multi-Page Navigation with Origin-Aware Links & Accessible Dropdown Menus */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slateink">
          <NavLink
            to="/"
            end
            onMouseEnter={originProps.onMouseEnter}
            className={({ isActive }) =>
              `nav-link py-2 hover:text-botanical transition-colors whitespace-nowrap ${
                isActive ? "is-active" : ""
              }`
            }
          >
            Home
          </NavLink>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onMouseEnter={originProps.onMouseEnter}
              onClick={() => setOpenDropdown((prev) => (prev === "about" ? null : "about"))}
              aria-expanded={openDropdown === "about"}
              className={`nav-link py-2 inline-flex items-center gap-1 hover:text-botanical transition-colors whitespace-nowrap ${
                aboutActive ? "is-active" : ""
              }`}
            >
              <span>About</span>
              <ChevronDownIcon
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-paper border-2 border-pine p-2 editorial-frame space-y-0.5">
                  {ABOUT_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`block px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        location.pathname === item.to
                          ? "bg-sage-wash text-botanical font-semibold border-l-2 border-botanical"
                          : "text-ink hover:bg-sage-wash"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Specialities Mega Dropdown (All 19 Departments) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("specialities")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onMouseEnter={originProps.onMouseEnter}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "specialities" ? null : "specialities"))
              }
              aria-expanded={openDropdown === "specialities"}
              className={`nav-link py-2 inline-flex items-center gap-1 hover:text-botanical transition-colors whitespace-nowrap ${
                specActive ? "is-active" : ""
              }`}
            >
              <span>Specialities</span>
              <ChevronDownIcon
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "specialities" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "specialities" && (
              <div className="absolute -left-24 top-full pt-2 w-[560px] z-50">
                <div className="bg-paper border-2 border-pine p-4 editorial-frame">
                  <div className="flex items-center justify-between border-b border-sage-border pb-2.5 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                      19 Clinical Departments
                    </span>
                    <Link
                      to="/specialities"
                      className="font-mono text-[11px] font-semibold text-cobalt hover:underline"
                    >
                      View All Specialities &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {FEATURED_SPECIALITIES.map((spec) => (
                      <Link
                        key={spec.slug}
                        to={`/specialities/${spec.slug}`}
                        className={`px-2.5 py-2 text-xs transition-colors truncate ${
                          location.pathname === `/specialities/${spec.slug}`
                            ? "bg-sage-wash text-botanical font-semibold"
                            : "text-ink hover:bg-sage-wash"
                        }`}
                      >
                        {spec.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Doctors direct link */}
          <NavLink
            to="/doctors"
            onMouseEnter={originProps.onMouseEnter}
            className={({ isActive }) =>
              `nav-link py-2 hover:text-botanical transition-colors whitespace-nowrap ${
                isActive ? "is-active" : ""
              }`
            }
          >
            Doctors
          </NavLink>

          {/* Media & Community Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("media")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onMouseEnter={originProps.onMouseEnter}
              onClick={() => setOpenDropdown((prev) => (prev === "media" ? null : "media"))}
              aria-expanded={openDropdown === "media"}
              className={`nav-link py-2 inline-flex items-center gap-1 hover:text-botanical transition-colors whitespace-nowrap ${
                mediaActive ? "is-active" : ""
              }`}
            >
              <span>Media</span>
              <ChevronDownIcon
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "media" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "media" && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="bg-paper border-2 border-pine p-2 editorial-frame space-y-0.5">
                  {MEDIA_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`block px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        location.pathname === item.to
                          ? "bg-sage-wash text-botanical font-semibold border-l-2 border-botanical"
                          : "text-ink hover:bg-sage-wash"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/contact-us"
            onMouseEnter={originProps.onMouseEnter}
            className={({ isActive }) =>
              `nav-link py-2 hover:text-botanical transition-colors whitespace-nowrap ${
                isActive ? "is-active" : ""
              }`
            }
          >
            Contact Us
          </NavLink>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={catalog.contacts.phones.emergencyTel}
            className="hidden xl:inline-flex items-center gap-1.5 border border-crimson text-crimson hover:bg-crimson hover:text-paper text-xs font-semibold px-3.5 py-2.5 min-h-[44px] transition-colors squash-press"
          >
            <PhoneIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Emergency</span>
          </a>

          <Link
            to="/make-appointment"
            className="hidden sm:inline-flex items-center justify-center bg-botanical hover:bg-pine text-paper text-xs sm:text-sm font-semibold px-5 py-3 border border-botanical hover:border-pine min-h-[44px] transition-colors squash-press"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-sage-border bg-sage-wash text-ink hover:border-botanical squash-press"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <MorphMenuIcon open={mobileMenuOpen} className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden border-t border-sage-border bg-paper overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? "max-h-[75vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="px-4 py-3 space-y-1">
          <Link
            to="/"
            className="flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 text-ink hover:bg-sage-wash min-h-[44px]"
          >
            <span>Home</span>
            <span className="font-mono text-[11px] text-slateink">01</span>
          </Link>

          {/* Mobile About Accordion */}
          <div className="border-b border-sage-border/60">
            <button
              type="button"
              onClick={() => setMobileAccordion((p) => (p === "about" ? null : "about"))}
              className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-ink min-h-[44px]"
            >
              <span>About, Doctors &amp; Research</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === "about" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileAccordion === "about" && (
              <div className="pl-4 pb-2 space-y-1 bg-sage-wash/40">
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3 py-2 text-xs text-slateink hover:text-botanical"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/specialities"
            className="flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 text-ink hover:bg-sage-wash min-h-[44px]"
          >
            <span>All 19 Specialities</span>
            <span className="font-mono text-[11px] text-botanical">19 Depts</span>
          </Link>

          <Link
            to="/doctors"
            className="flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 text-ink hover:bg-sage-wash min-h-[44px]"
          >
            <span>Our Doctors</span>
            <span className="font-mono text-[11px] text-botanical">35 Specialists</span>
          </Link>

          {/* Mobile Media Accordion */}
          <div className="border-b border-sage-border/60">
            <button
              type="button"
              onClick={() => setMobileAccordion((p) => (p === "media" ? null : "media"))}
              className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-ink min-h-[44px]"
            >
              <span>Media, Videos &amp; Blog</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === "media" ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileAccordion === "media" && (
              <div className="pl-4 pb-2 space-y-1 bg-sage-wash/40">
                {MEDIA_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3 py-2 text-xs text-slateink hover:text-botanical"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/contact-us"
            className="flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 text-ink hover:bg-sage-wash min-h-[44px]"
          >
            <span>Contact &amp; Directions</span>
            <span className="font-mono text-[11px] text-slateink">Chembur</span>
          </Link>

          <div className="pt-2 pb-1 grid grid-cols-2 gap-2">
            <a
              href={catalog.contacts.phones.emergencyTel}
              className="text-center border border-crimson text-crimson font-semibold text-xs py-3.5 min-h-[44px] flex items-center justify-center"
            >
              24×7 Emergency
            </a>
            <Link
              to="/make-appointment"
              className="text-center bg-botanical text-paper font-semibold text-xs py-3.5 min-h-[44px] flex items-center justify-center"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
