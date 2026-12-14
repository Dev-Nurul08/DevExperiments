import { useEffect, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { MorphMenuIcon, OriginAnchor, RollingNumber, useDirectionalOrigin } from "./MotionPrimitives";

interface NavbarProps {
  hospital: HospitalProfile;
  activeSection: string;
  sectionIndexMap: Record<string, string>;
}

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "standards", label: "Experience" },
  { id: "care-pathways", label: "Care Desk" },
  { id: "highlights", label: "Highlights" },
  { id: "location", label: "Location" },
  { id: "faq", label: "FAQ" }
];

export function Navbar({ hospital, activeSection, sectionIndexMap }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const originProps = useDirectionalOrigin();
  const activeIdx = sectionIndexMap[activeSection] || "01";

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-sage-border">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-4"
      >
        <a href="#overview" className="flex items-center gap-3 min-w-0 group">
          <img
            src={hospital.assets.logo}
            alt="Rane Hospital Multispeciality crest logo"
            width={48}
            height={48}
            className="h-11 sm:h-12 w-11 sm:w-12 object-contain logo-blend shrink-0"
          />
          <div className="min-w-0">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-ink block truncate">
              {hospital.shortName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical block truncate">
              Multispeciality &middot; Sec <RollingNumber value={activeIdx} triggerOnView={false} />
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slateink">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onMouseEnter={originProps.onMouseEnter}
                className={`nav-link py-2 hover:text-botanical transition-colors whitespace-nowrap ${
                  isActive ? "is-active" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <OriginAnchor
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-botanical hover:bg-pine text-paper text-xs sm:text-sm font-semibold px-5 py-3 border border-botanical hover:border-pine min-h-[44px]"
          >
            Book Appointment
          </OriginAnchor>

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

      {/* Mobile Navigation Drawer with Staggered Links & Fitts's Law Touch Targets */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden border-t border-sage-border bg-paper overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        }`}
      >
        <div className="px-4 py-3 space-y-1">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                transitionDelay: mobileMenuOpen ? `${idx * 38}ms` : "0ms"
              }}
              className={`flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-sage-border/60 transition-all duration-300 min-h-[44px] ${
                mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
              } ${
                activeSection === item.id
                  ? "bg-sage-wash text-botanical font-semibold"
                  : "text-ink hover:bg-sage-wash"
              }`}
            >
              <span>{item.label}</span>
              <span className="font-mono text-[11px] text-slateink">0{idx + 1}</span>
            </a>
          ))}
          <div className="pt-2 pb-1">
            <OriginAnchor
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-botanical text-paper font-semibold text-sm py-3.5 min-h-[48px]"
            >
              Request Consultation
            </OriginAnchor>
          </div>
        </div>
      </div>
    </header>
  );
}
