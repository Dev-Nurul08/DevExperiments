import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface TopContactRibbonProps {
  school: SchoolProfile;
}

export function TopContactRibbon({ school }: TopContactRibbonProps) {
  return (
    <div className="bg-deep text-paper border-b border-ink text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono tracking-tight text-paper/90">
            <MapPin className="w-3.5 h-3.5 text-ochre shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[260px] sm:max-w-none">
              {school.address.street}, {school.address.city} {school.address.pincode}
            </span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-paper/85">
            <Clock className="w-3.5 h-3.5 text-ochre shrink-0" aria-hidden="true" />
            Mon–Sat · 08:00 AM – 02:00 PM
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono">
          <a
            href={`mailto:${school.contact.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-paper/90 hover:text-white underline-offset-4 hover:underline"
          >
            <Mail className="w-3.5 h-3.5 text-ochre shrink-0" aria-hidden="true" />
            <span>{school.contact.email}</span>
          </a>
          <a
            href={school.contact.phoneHref}
            className="inline-flex items-center gap-1.5 text-white font-semibold hover:underline underline-offset-4"
          >
            <Phone className="w-3.5 h-3.5 text-ochre shrink-0" aria-hidden="true" />
            <span>{school.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
