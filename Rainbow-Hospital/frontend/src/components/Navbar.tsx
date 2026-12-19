import { useEffect, useState, type CSSProperties } from "react";
import type { HospitalProfile } from "../types/hospital";
import { MorphMenuIcon } from "./Icons";
import { OriginAnchor } from "./MotionPrimitives";

interface NavbarProps {
  hospital: HospitalProfile;
  activeSection: string;
}

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "care-desk", label: "Care Desk" },
  { id: "highlights", label: "Highlights" },
  { id: "location", label: "Location" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" }
];

export function Navbar({ hospital, activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-crest-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <a
          href="#overview"
          className="flex items-center gap-3 min-w-0 group"
          aria-label={`${hospital.name} home`}
        >
          <img
            src={hospital.assets.logo}
            alt={`${hospital.name} logo crest`}
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain logo-blend shrink-0"
          />
          <div className="min-w-0">
            <span className="block font-serif text-xl sm:text-2xl font-bold text-ink tracking-tight leading-none truncate group-hover:text-plum transition-colors">
              {hospital.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted mt-1 truncate">
              Samratnagar · Nanded {hospital.address.pincode}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link py-1.5 text-sm font-medium transition-colors ${
                  isActive ? "is-active text-plum" : "text-ink hover:text-plum"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <OriginAnchor
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-plum hover:bg-plum-dark text-paper text-xs font-semibold uppercase tracking-wider px-4 py-2.5 border border-plum transition-colors min-h-[42px]"
          >
            <span>Book / Enquire</span>
          </OriginAnchor>

          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-crest-border bg-blush text-ink hover:border-plum transition-colors"
          >
            <MorphMenuIcon open={drawerOpen} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-paper border-t border-crest-border px-4 py-4 space-y-1.5"
        >
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id;
            const style = { "--stagger-idx": idx } as CSSProperties;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setDrawerOpen(false)}
                style={style}
                className={`flex items-center justify-between px-3.5 py-3 text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-blush border-plum text-plum font-semibold"
                    : "bg-white border-crest-border text-ink hover:border-plum"
                }`}
              >
                <span>{link.label}</span>
                <span className="font-mono text-[10px] text-muted">0{idx + 1}</span>
              </a>
            );
          })}
          <div className="pt-2 grid grid-cols-2 gap-2.5">
            <a
              href={hospital.contact.mobileHref}
              onClick={() => setDrawerOpen(false)}
              className="text-center bg-indigo-ink text-paper text-xs font-semibold uppercase tracking-wider py-3 px-3 border border-indigo-ink"
            >
              Call Reception
            </a>
            <a
              href="#contact"
              onClick={() => setDrawerOpen(false)}
              className="text-center bg-plum text-paper text-xs font-semibold uppercase tracking-wider py-3 px-3 border border-plum"
            >
              Send Inquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
