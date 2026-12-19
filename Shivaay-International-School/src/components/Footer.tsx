import { Mail, MapPin, Phone } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

interface FooterProps {
  school: SchoolProfile;
}

export function Footer({ school }: FooterProps) {
  return (
    <footer className="bg-deep text-paper border-t border-ink pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-seal border border-ochre p-0.5 shrink-0 overflow-hidden">
                <img
                  src="/assets/school-crest.png"
                  alt="Shivaay International School Crest"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <div className="font-display text-xl font-semibold text-white">{school.name}</div>
                <div className="font-mono text-xs text-ochre uppercase">
                  Shankarpur · Forbesganj · Araria
                </div>
              </div>
            </div>

            <p className="text-sm text-paper/80 leading-relaxed max-w-md">{school.mission}</p>

            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              <a
                href={school.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 border border-paper/30 hover:border-ochre text-paper"
              >
                Facebook
              </a>
              <a
                href={school.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 border border-paper/30 hover:border-ochre text-paper"
              >
                Instagram
              </a>
              <a
                href={school.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 border border-paper/30 hover:border-ochre text-paper"
              >
                Twitter / X
              </a>
              <a
                href={school.socials.facebookVideo}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 border border-ochre text-ochre hover:bg-ochre hover:text-ink font-semibold"
              >
                Campus Video
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ochre font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-paper/85">
              <li>
                <a href="#overview" className="hover:text-white hover:underline">
                  Campus Overview
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white hover:underline">
                  Leadership & Faculty
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white hover:underline">
                  Academic Programs
                </a>
              </li>
              <li>
                <a href="#campus" className="hover:text-white hover:underline">
                  Campus Life & Voices
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white hover:underline">
                  Location & Arrival
                </a>
              </li>
              <li>
                <a href="#enquire" className="hover:text-white hover:underline">
                  Admissions Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ochre font-semibold">
              Campus Hours
            </h3>
            <ul className="space-y-2 text-xs font-mono text-paper/85">
              {school.timings.map((t) => (
                <li key={t.days} className="pb-2 border-b border-paper/15">
                  <div className="text-white font-semibold">{t.days}</div>
                  <div className="text-paper/80 mt-0.5">{t.hours}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ochre font-semibold">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-paper/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ochre shrink-0 mt-0.5" />
                <span className="leading-snug">{school.address.formatted}</span>
              </li>
              <li className="flex items-center gap-2.5 font-mono">
                <Phone className="w-4 h-4 text-ochre shrink-0" />
                <a href={school.contact.phoneHref} className="hover:text-white hover:underline">
                  {school.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs">
                <Mail className="w-4 h-4 text-ochre shrink-0" />
                <a
                  href={`mailto:${school.contact.email}`}
                  className="hover:text-white hover:underline break-all"
                >
                  {school.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-paper/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-paper/70">
          <span>
            © {new Date().getFullYear()} {school.name}, Shankarpur · Forbesganj, Araria (Bihar).
          </span>
          <span>
            GPS {school.coordinates.lat}° N, {school.coordinates.lon}° E
          </span>
        </div>
      </div>
    </footer>
  );
}
