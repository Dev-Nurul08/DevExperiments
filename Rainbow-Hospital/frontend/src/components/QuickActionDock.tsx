import type { HospitalProfile } from "../types/hospital";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface QuickActionDockProps {
  hospital: HospitalProfile;
}

export function QuickActionDock({ hospital }: QuickActionDockProps) {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-indigo-ink border-t-2 border-amber-crest"
      role="region"
      aria-label="Quick Mobile Actions"
    >
      <div className="grid grid-cols-3 divide-x divide-amber-crest/30">
        <a
          href={hospital.contact.mobileHref}
          className="flex items-center justify-center gap-1.5 text-paper hover:bg-plum py-3.5 px-2 text-xs font-semibold min-h-[54px] transition-colors"
        >
          <PhoneIcon className="w-4 h-4 text-amber-crest shrink-0" />
          <span>Call</span>
        </a>

        <a
          href="#location"
          className="flex items-center justify-center gap-1.5 text-paper hover:bg-plum py-3.5 px-2 text-xs font-semibold min-h-[54px] transition-colors"
        >
          <MapPinIcon className="w-4 h-4 text-amber-crest shrink-0" />
          <span>Directions</span>
        </a>

        <a
          href="#contact"
          className="flex items-center justify-center gap-1.5 bg-plum text-paper hover:bg-plum-dark py-3.5 px-2 text-xs font-semibold min-h-[54px] transition-colors"
        >
          <MailIcon className="w-4 h-4 text-amber-crest shrink-0" />
          <span>Enquire</span>
        </a>
      </div>
    </div>
  );
}
