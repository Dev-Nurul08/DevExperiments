import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { HospitalCatalog } from "../types/hospital";
import { CalendarIcon, MapPinIcon, PhoneIcon, StethoscopeIcon } from "./Icons";

interface QuickActionDockProps {
  catalog: HospitalCatalog;
}

export function QuickActionDock({ catalog }: QuickActionDockProps) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      setCompact(y > 320 && y > lastY);
      lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Mobile quick actions"
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        compact ? "px-3 pb-2.5" : "px-0 pb-0"
      }`}
    >
      {/* Morphs smoothly between full-bleed bar and compact elevated pill on scroll */}
      <div
        className={`bg-paper border-t border-sage-border grid grid-cols-4 divide-x divide-sage-border transition-all duration-300 ${
          compact ? "border-2 border-botanical" : ""
        }`}
      >
        <a
          href={catalog.contacts.phones.emergencyTel}
          className="flex flex-col items-center justify-center py-2 px-1 text-[11px] font-semibold text-crimson hover:bg-sage-wash min-h-[54px]"
        >
          <PhoneIcon className="w-4 h-4 mb-0.5 shrink-0" />
          <span>Emergency</span>
        </a>

        <Link
          to="/doctors"
          className="flex flex-col items-center justify-center py-2 px-1 text-[11px] font-semibold text-ink hover:bg-sage-wash min-h-[54px]"
        >
          <StethoscopeIcon className="w-4 h-4 text-botanical mb-0.5 shrink-0" />
          <span>Doctors</span>
        </Link>

        <Link
          to="/contact-us"
          className="flex flex-col items-center justify-center py-2 px-1 text-[11px] font-semibold text-ink hover:bg-sage-wash min-h-[54px]"
        >
          <MapPinIcon className="w-4 h-4 text-cobalt mb-0.5 shrink-0" />
          <span>Map</span>
        </Link>

        <Link
          to="/make-appointment"
          className="flex flex-col items-center justify-center py-2 px-1 text-[11px] font-semibold bg-botanical text-paper hover:bg-pine min-h-[54px]"
        >
          <CalendarIcon className="w-4 h-4 mb-0.5 shrink-0" />
          <span>Book</span>
        </Link>
      </div>
    </nav>
  );
}
