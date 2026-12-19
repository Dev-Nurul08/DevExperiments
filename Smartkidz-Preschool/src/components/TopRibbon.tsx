import { Mail, MapPin, Phone } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface TopRibbonProps {
  profile: SchoolProfile;
}

export function TopRibbon({ profile }: TopRibbonProps) {
  const email = profile.emails[0] ?? 'esmartkidzpune@gmail.com';

  return (
    <div className="bg-brand-deep text-canvas border-b border-brand-deep text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block w-2 h-2 bg-sun shrink-0" aria-hidden="true" />
          <MapPin className="w-3.5 h-3.5 text-sun shrink-0" aria-hidden="true" />
          <span className="font-technical tracking-tight truncate">
            {profile.addressLine}, {profile.locality}, {profile.city} {profile.pincode}
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          <a
            href={`tel:${profile.mobileRaw}`}
            className="inline-flex items-center gap-1.5 font-technical hover:text-sun transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sun" aria-hidden="true" />
            <span>{profile.mobileDisplay}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="hidden sm:inline-flex items-center gap-1.5 font-technical hover:text-sun transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-sun" aria-hidden="true" />
            <span>{email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
