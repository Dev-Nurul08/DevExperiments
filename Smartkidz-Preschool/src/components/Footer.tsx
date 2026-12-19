import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS } from './Navbar';
import type { SchoolProfile } from '../types/school';

interface FooterProps {
  profile: SchoolProfile;
  onNavigate: (id: string) => void;
}

export function Footer({ profile, onNavigate }: FooterProps) {
  const email = profile.emails[0] ?? 'esmartkidzpune@gmail.com';

  return (
    <footer className="bg-brand-deep text-canvas pt-12 pb-24 md:pb-12 border-t border-brand-deep">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-canvas p-1 border border-sun shrink-0">
                <img
                  src={profile.logoUrl}
                  alt={profile.emblemTitle}
                  className="w-full h-full object-contain logo-multiply"
                />
              </div>
              <div>
                <div className="font-editorial font-bold text-xl text-canvas">{profile.shortName}</div>
                <div className="font-technical text-xs text-sun uppercase tracking-wider">
                  {profile.emblemTitle}
                </div>
              </div>
            </div>
            <p className="text-sm text-canvas/85 leading-relaxed max-w-md">
              Serving early learners and families in {profile.locality}, {profile.city} ({profile.pincode}) with
              preschool education and local day-care support.
            </p>
          </div>

          {/* Quick Sections */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-technical text-xs uppercase tracking-widest text-sun font-semibold">
              Sections
            </div>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-canvas/85 hover:text-sun transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-technical text-xs uppercase tracking-widest text-sun font-semibold">
              Verified Campus Desk
            </div>
            <div className="space-y-2.5 text-sm text-canvas/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sun mt-1 shrink-0" aria-hidden="true" />
                <span>{profile.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sun shrink-0" aria-hidden="true" />
                <a href={`tel:${profile.mobileRaw}`} className="font-technical hover:text-sun">
                  {profile.mobileDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sun shrink-0" aria-hidden="true" />
                <a href={`mailto:${email}`} className="font-technical hover:text-sun break-all">
                  {email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={profile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-technical text-sun hover:underline"
                >
                  <span>Official Facebook Page</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-canvas/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-technical text-canvas/75">
          <span>
            {profile.name} · GPS {profile.lat.toFixed(6)}, {profile.lon.toFixed(6)}
          </span>
          <span>Fee schedule &amp; batch timings provided directly by campus office</span>
        </div>
      </div>
    </footer>
  );
}
