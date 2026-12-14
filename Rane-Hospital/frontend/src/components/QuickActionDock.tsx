import { useEffect, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { OriginAnchor } from "./MotionPrimitives";

interface QuickActionDockProps {
  hospital: HospitalProfile;
}

export function QuickActionDock({ hospital }: QuickActionDockProps) {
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
        className={`bg-paper border-t border-sage-border grid grid-cols-3 divide-x divide-sage-border transition-all duration-300 ${
          compact ? "border-2 border-botanical" : ""
        }`}
      >
        <OriginAnchor
          href={hospital.contact.mobileHref}
          rippleColor="rgba(45, 102, 44, 0.25)"
          className="py-3.5 px-2 text-xs font-semibold text-ink hover:bg-sage-wash min-h-[54px]"
        >
          <PhoneIcon className="w-4 h-4 text-botanical shrink-0" />
          <span>Call</span>
        </OriginAnchor>

        <OriginAnchor
          href="#location"
          rippleColor="rgba(18, 77, 165, 0.25)"
          className="py-3.5 px-2 text-xs font-semibold text-ink hover:bg-sage-wash min-h-[54px]"
        >
          <MapPinIcon className="w-4 h-4 text-cobalt shrink-0" />
          <span>Directions</span>
        </OriginAnchor>

        <OriginAnchor
          href="#contact"
          className="py-3.5 px-2 text-xs font-semibold bg-botanical text-paper hover:bg-pine min-h-[54px]"
        >
          <span>Enquire</span>
          <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
        </OriginAnchor>
      </div>
    </nav>
  );
}
