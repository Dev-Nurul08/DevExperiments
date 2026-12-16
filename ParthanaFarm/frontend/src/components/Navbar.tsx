import { useEffect, useState } from "react";
import { useReducedMotion } from "../motion/physics";
import type { FarmProfile } from "../types/farm";
import { MorphMenuIcon, PhoneIcon } from "./Icons";
import { TactileLink } from "./TactileButton";

interface NavbarProps {
  farm: FarmProfile;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "gallery", label: "Gallery" },
  { id: "amenities", label: "Amenities" },
  { id: "packages", label: "Configurator" },
  { id: "location", label: "Location" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" }
];

/**
 * Principles #2 (Staggering), #5 (Origin Awareness), #6 (Morph), #14 (Fitts's Law), #17 (Interruptible Motion):
 * Sticky editorial navbar featuring a morphing Hamburger↔Close icon and an origin-aware
 * mobile menu drawer that expands cleanly from top-right with staggered item entrance.
 */
export function Navbar({ farm, activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-3 shrink-0 group">
          <img
            src={farm.assets.logo}
            alt={`${farm.name} logo`}
            className="h-11 sm:h-12 w-auto object-contain logo-blend"
          />
          <div className="hidden xl:block border-l border-hairline pl-3">
            <span className="block font-serif text-lg font-bold tracking-tight text-midnight leading-none">
              {farm.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-1">
              Weekend Home · Vadodara
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link py-2 text-sm text-ink-muted hover:text-ink transition-colors ${
                  isActive ? "is-active" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <TactileLink
            href={farm.contact.mobilePrimaryHref}
            rippleColorClass="bg-canopy"
            className="px-4 py-2 border border-hairline bg-card-ivory text-ink text-xs font-mono uppercase tracking-[0.1em] hover:border-canopy"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-canopy" />
            <span>Call Desk</span>
          </TactileLink>

          <TactileLink
            href="#contact"
            rippleColorClass="bg-white"
            className="px-5 py-2.5 bg-crimson text-white text-sm font-semibold hover:bg-crimson-deep"
          >
            <span>Plan Event</span>
          </TactileLink>
        </div>

        {/* Morphing Hamburger ↔ Close toggle button (Fitts-friendly 48x48 target) */}
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden min-w-[48px] min-h-[48px] inline-flex items-center justify-center border border-hairline bg-card-ivory text-midnight hover:border-canopy transition-colors"
        >
          <MorphMenuIcon open={drawerOpen} className="w-6 h-6" />
        </button>
      </div>

      {/* Origin-aware mobile drawer unfolding from top-right with staggered menu links */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!drawerOpen}
        className={`lg:hidden overflow-hidden border-t border-hairline bg-paper ${
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          transformOrigin: "top right",
          maxHeight: drawerOpen ? "520px" : "0px",
          opacity: drawerOpen ? 1 : 0,
          transform: drawerOpen ? "scale(1)" : "scale(0.96)",
          transition: reduced
            ? "none"
            : "max-height 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)"
        }}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between min-h-[48px] px-4 py-2.5 border text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-parchment border-canopy text-canopy font-semibold"
                    : "bg-card-ivory border-hairline text-ink hover:border-canopy"
                }`}
                style={{
                  opacity: drawerOpen ? 1 : 0,
                  transform: drawerOpen ? "translate3d(0, 0, 0)" : "translate3d(12px, 0, 0)",
                  transition: reduced
                    ? "none"
                    : `opacity 220ms ease ${idx * 35}ms, transform 240ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 35}ms`
                }}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-ink-muted">0{idx}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
