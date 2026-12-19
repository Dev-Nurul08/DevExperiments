import { Compass, Phone, Send } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface MobileStickyDockProps {
  school: SchoolProfile;
}

export function MobileStickyDock({ school }: MobileStickyDockProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-paper border-t border-ink"
      role="region"
      aria-label="Quick campus actions"
    >
      <div className="grid grid-cols-3 divide-x divide-ink">
        <a
          href={school.contact.phoneHref}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-mono font-semibold text-ink hover:bg-surface"
        >
          <Phone className="w-4 h-4 text-saffron" />
          <span>Call</span>
        </a>
        <a
          href="#location"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-mono font-semibold text-ink hover:bg-surface"
        >
          <Compass className="w-4 h-4 text-primary" />
          <span>Directions</span>
        </a>
        <a
          href="#enquire"
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-mono font-semibold bg-primary text-white hover:bg-deep"
        >
          <Send className="w-4 h-4 text-ochre" />
          <span>Enquire</span>
        </a>
      </div>
    </div>
  );
}
