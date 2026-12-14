import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { ChevronDownIcon } from "./Icons";
import { MorphMenuIcon, useDirectionalOrigin } from "./MotionPrimitives";

interface NavbarProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
}

const EXPLORE_LINKS = [
  { to: "/about-us", label: "About Us (Since 1987)" },
  { to: "/core-team", label: "Core Leadership Team" },
  { to: "/research", label: "Research & Ethics" },
  { to: "/csr-activities", label: "CSR Initiatives" },
  { to: "/gallery", label: "Photo Gallery & Awards" },
  { to: "/videos", label: "Videos & Shorts" },
  { to: "/testimonials", label: "Patient Testimonials" },
  { to: "/blog", label: "Health Blog" }
];

type DropdownKey = "about" | "specialities" | null;

export function Navbar({ hospital, catalog }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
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

  const exploreActive = EXPLORE_LINKS.some((item) => location.pathname.startsWith(item.to));
  const specActive = location.pathname.startsWith("/specialities");

  return (
    <header ref={navRef} className="sticky top-0 z-40 bg-paper border-b border-sage-border">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3"
      >
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <img
            src={hospital.assets.logo}
            alt="Rane Hospital crest"
            width={40}
            height={40}
            className="h-9 sm:h-11 w-9 sm:w-11 object-contain logo-blend shrink-0"
          />
          <div className="min-w-0">
            <span className="font-serif text-base sm:text-xl font-semibold tracking-tight text-ink block truncate">
              {hospital.shortName}
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-botanical block truncate">
              Est. 1987 &middot; Multispeciality
            </span>
          </div>
        </Link>

        {/* Focused 5-Link Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slateink">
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

          <NavLink
            to="/specialities"
            onMouseEnter={originProps.onMouseEnter}
            className={`nav-link py-2 hover:text-botanical transition-colors whitespace-nowrap ${
              specActive ? "is-active" : ""
            }`}
          >
            Specialities
          </NavLink>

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

          {/* Single Clean "Hospital & Media" Dropdown holding About/Research/CSR/Gallery/Videos/Blog */}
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
                exploreActive ? "is-active" : ""
              }`}
            >
              <span>About &amp; Media</span>
              <ChevronDownIcon
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-2 w-60 z-50">
                <div className="bg-paper border-2 border-pine p-1.5 editorial-frame space-y-0.5">
                  {EXPLORE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`block px-3.5 py-2 text-xs font-medium transition-colors ${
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
            Contact
          </NavLink>
        </div>

        {/* Single Clear CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/make-appointment"
            className="hidden sm:inline-flex items-center justify-center bg-botanical hover:bg-pine text-paper text-xs font-semibold px-4 sm:px-5 py-2.5 border border-botanical min-h-[42px] transition-colors squash-press"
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

      {/* Clean Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden border-t border-sage-border bg-paper overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? "max-h-[75vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="px-4 py-3 space-y-1">
          {[
            { to: "/", label: "Home" },
            { to: "/specialities", label: `Specialities (${catalog.specialities.length})` },
            { to: "/doctors", label: `Our Doctors (${catalog.doctors.length})` },
            { to: "/contact-us", label: "Contact & Directions" }
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 min-h-[46px] ${
                location.pathname === item.to ? "text-botanical font-semibold bg-sage-wash" : "text-ink"
              }`}
            >
              <span>{item.label}</span>
            </Link>
          ))}

          <div className="border-b border-sage-border/60">
            <button
              type="button"
              onClick={() => setMobileMoreOpen((p) => !p)}
              className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-ink min-h-[46px]"
            >
              <span>About, Research, CSR &amp; Media</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${mobileMoreOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileMoreOpen && (
              <div className="pl-3 pb-2 grid grid-cols-2 gap-1 bg-sage-wash/40 p-2">
                {EXPLORE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="px-2.5 py-2 text-xs text-slateink hover:text-botanical bg-paper border border-sage-border/60"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 pb-1">
            <Link
              to="/make-appointment"
              className="w-full text-center bg-botanical text-paper font-semibold text-sm py-3.5 min-h-[46px] flex items-center justify-center"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
