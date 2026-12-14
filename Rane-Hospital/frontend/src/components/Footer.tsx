import { Link } from "react-router-dom";
import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { ArrowUpIcon, MailIcon, PhoneIcon } from "./Icons";
import { interruptibleScrollTo } from "../hooks/useSpring";

interface FooterProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  onOpenCraftSpecs: () => void;
}

const COMPACT_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/doctors", label: "Doctors" },
  { to: "/specialities", label: "Specialities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/videos", label: "Videos" },
  { to: "/research", label: "Research" },
  { to: "/csr-activities", label: "CSR" },
  { to: "/testimonials", label: "Reviews" },
  { to: "/blog", label: "Blog" },
  { to: "/make-appointment", label: "Book" },
  { to: "/contact-us", label: "Contact" }
];

export function Footer({ hospital, catalog, onOpenCraftSpecs }: FooterProps) {
  return (
    <footer className="bg-pine text-paper pb-20 lg:pb-0 border-t-4 border-sprout">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Compact 3-Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-botanical/60 pb-6">
          {/* Col 1: Brand & Address */}
          <div className="md:col-span-4 flex items-start gap-3">
            <div className="bg-paper p-1.5 border border-sprout shrink-0">
              <img
                src={hospital.assets.logo}
                alt="Rane Hospital crest"
                width={40}
                height={40}
                className="w-9 h-9 object-contain logo-blend block"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif text-lg font-semibold text-paper">
                {catalog.contacts.hospitalName}
              </h2>
              <p className="text-xs text-sage-mist mt-0.5 leading-relaxed">
                {catalog.contacts.address.formatted}
              </p>
            </div>
          </div>

          {/* Col 2: Compact Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout mb-2">
              Quick Links
            </p>
            <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 text-xs">
              {COMPACT_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sage-mist hover:text-paper transition-colors truncate"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 3: Direct Contacts & Social */}
          <div className="md:col-span-4 space-y-2 text-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
              Helpline &amp; Online
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
              <a
                href={catalog.contacts.phones.emergencyTel}
                className="inline-flex items-center gap-1 text-paper hover:text-sprout"
              >
                <PhoneIcon className="w-3 h-3 text-sprout" />
                <span>24×7: {catalog.contacts.phones.emergency}</span>
              </a>
              <a
                href={catalog.contacts.phones.appointmentTel}
                className="inline-flex items-center gap-1 text-sage-mist hover:text-sprout"
              >
                <span>Appt: {catalog.contacts.phones.appointment}</span>
              </a>
            </div>
            <a
              href={`mailto:${catalog.contacts.emails.primary}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sage-mist hover:text-paper"
            >
              <MailIcon className="w-3.5 h-3.5 text-sprout" />
              <span>{catalog.contacts.emails.primary}</span>
            </a>
            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[11px] text-sprout font-mono">
              <a
                href={catalog.contacts.portals.driefcaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Driefcase &nearr;
              </a>
              <a
                href={catalog.contacts.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                YouTube
              </a>
              <a
                href={catalog.contacts.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Instagram
              </a>
              <a
                href={catalog.contacts.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Facebook
              </a>
              <a
                href={catalog.contacts.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Craft Specs Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-sage-mist font-mono">
          <p>&copy; {catalog.contacts.hospitalName} &middot; Serving Since 1987 &middot; NABH Accredited</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCraftSpecs}
              className="border border-sprout/40 hover:border-sprout text-sprout px-2.5 py-1.5 squash-press"
            >
              19 UX Specs
            </button>
            <button
              type="button"
              onClick={() => interruptibleScrollTo(0)}
              className="inline-flex items-center gap-1 bg-sprout text-pine font-semibold px-3 py-1.5 hover:bg-paper transition-colors squash-press"
            >
              <ArrowUpIcon className="w-3 h-3" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
