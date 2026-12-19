import type { HospitalProfile } from "../types/hospital";
import { interruptibleScrollTo } from "../hooks/useSpring";
import { FacebookIcon, MailIcon, PhoneIcon } from "./Icons";
import { RainbowHairline } from "./MotionPrimitives";

interface FooterProps {
  hospital: HospitalProfile;
}

export function Footer({ hospital }: FooterProps) {
  return (
    <footer className="bg-indigo-ink text-paper pb-20 lg:pb-0">
      <RainbowHairline heightClass="h-[4px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-amber-crest/25">
          {/* Crest Medallion + Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 bg-white border-2 border-amber-crest p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={hospital.assets.logo}
                  alt={`${hospital.name} emblem`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-paper leading-none">{hospital.name}</h2>
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber-crest mt-1.5">
                  Samratnagar · Nanded {hospital.address.pincode}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-paper/80 leading-relaxed max-w-md">
              Compassionate family and patient care at Anna Bhau Sathe Chowk, Samratnagar, Nanded,
              Maharashtra {hospital.address.pincode}.
            </p>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-amber-crest font-semibold">
              Verified Contact
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={hospital.contact.mobileHref}
                  className="inline-flex items-center gap-2 text-paper hover:text-amber-crest transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-amber-crest shrink-0" />
                  <span>{hospital.contact.mobile}</span>
                </a>
              </li>
              <li>
                <a
                  href={hospital.contact.emailHref}
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amber-crest transition-colors break-all"
                >
                  <MailIcon className="w-4 h-4 text-amber-crest shrink-0" />
                  <span>{hospital.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={hospital.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper/90 hover:text-amber-crest transition-colors"
                >
                  <FacebookIcon className="w-4 h-4 text-amber-crest shrink-0" />
                  <span>Official Facebook Profile</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-amber-crest font-semibold">
                Quick Links
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-paper/85">
                <a href="#overview" className="hover:text-amber-crest">
                  Overview
                </a>
                <a href="#care-desk" className="hover:text-amber-crest">
                  Care Desk
                </a>
                <a href="#location" className="hover:text-amber-crest">
                  Directions
                </a>
                <a href="#contact" className="hover:text-amber-crest">
                  Enquire
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => interruptibleScrollTo(0, 520)}
              className="self-start md:self-end inline-flex items-center gap-2 border border-amber-crest/60 hover:bg-amber-crest hover:text-indigo-ink text-amber-crest font-mono text-xs uppercase tracking-wider px-4 py-2.5 transition-colors"
            >
              <span>Back to Top &uarr;</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-paper/70">
          <span>
            &copy; {new Date().getFullYear()} {hospital.name} · {hospital.address.city}, {hospital.address.state}
          </span>
          <span>Domain Identity: {hospital.website.domainDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
