import { Compass, MessageSquareText, Phone } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface MobileBottomDockProps {
  profile: SchoolProfile;
  onEnquireClick: () => void;
}

export function MobileBottomDock({ profile, onEnquireClick }: MobileBottomDockProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-canvas border-t-2 border-brand-deep grid grid-cols-3"
      role="region"
      aria-label="Quick campus actions"
    >
      <a
        href={`tel:${profile.mobileRaw}`}
        className="py-3 px-2 flex flex-col items-center justify-center gap-1 text-ink hover:bg-surface border-r border-border text-[11px] font-technical font-semibold"
      >
        <Phone className="w-4 h-4 text-brand" aria-hidden="true" />
        <span>Call</span>
      </a>

      <a
        href={profile.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="py-3 px-2 flex flex-col items-center justify-center gap-1 text-ink hover:bg-surface border-r border-border text-[11px] font-technical font-semibold"
      >
        <Compass className="w-4 h-4 text-sun-burnt" aria-hidden="true" />
        <span>Directions</span>
      </a>

      <button
        type="button"
        onClick={onEnquireClick}
        className="py-3 px-2 flex flex-col items-center justify-center gap-1 bg-brand text-canvas text-[11px] font-technical font-semibold"
      >
        <MessageSquareText className="w-4 h-4 text-sun" aria-hidden="true" />
        <span>Enquire</span>
      </button>
    </div>
  );
}
