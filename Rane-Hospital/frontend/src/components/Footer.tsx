import { Link } from "react-router-dom";
import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { ArrowUpIcon, ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { OriginButton } from "./MotionPrimitives";
import { interruptibleScrollTo } from "../hooks/useSpring";

interface FooterProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  onOpenCraftSpecs: () => void;
}

const FOOTER_QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/doctors", label: "Our Doctors" },
  { to: "/core-team", label: "Core Team" },
  { to: "/specialities", label: "Specialities" },
  { to: "/gallery", label: "Photo Gallery" },
  { to: "/videos", label: "Videos & Shorts" },
  { to: "/research", label: "Research" },
  { to: "/csr-activities", label: "CSR Activities" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Health Blog" },
  { to: "/make-appointment", label: "Make Appointment" },
  { to: "/contact-us", label: "Contact Us" }
];

const FOOTER_TOP_SPECIALITIES = [
  { to: "/specialities/cardiology", label: "Cardiology & Cardiac Surgery" },
  { to: "/specialities/cardiac-rehab", label: "Cardiac Rehab" },
  { to: "/specialities/nephrology", label: "Nephrology" },
  { to: "/specialities/gastroenterology-digestive-care", label: "Gastroenterology (Digestive Care)" },
  { to: "/specialities/neurology-brain-nervous-system-care", label: "Neurology (Brain & Nervous System)" },
  { to: "/specialities/endocrinology", label: "Endocrinology" },
  { to: "/specialities/pulmonology", label: "Pulmonology" },
  { to: "/specialities/diabetology", label: "Diabetology" },
  { to: "/specialities/orthopedic", label: "Orthopedic" },
  { to: "/specialities/general-surgery", label: "General Surgery" },
  { to: "/specialities/urology", label: "Urology" },
  { to: "/specialities/ophthalmology", label: "Ophthalmology" }
];

export function Footer({ hospital, catalog, onOpenCraftSpecs }: FooterProps) {
  return (
    <footer className="bg-pine text-paper pb-20 lg:pb-0 border-t-4 border-sprout">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Top Row: Brand Crest + Actions */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-botanical/60 pb-10">
          <div className="flex items-center gap-4">
            <div className="bg-paper p-2 border border-sprout shrink-0">
              <img
                src={hospital.assets.logo}
                alt="Rane Hospital Pvt. Ltd. crest"
                width={52}
                height={52}
                className="w-12 h-12 object-contain logo-blend block"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-paper">
                {catalog.contacts.hospitalName}
              </h2>
              <p className="text-xs text-sage-mist mt-1">
                {catalog.contacts.tagline} &middot; Serving Since {catalog.contacts.established}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <OriginButton
              type="button"
              rippleColor="rgba(27, 59, 30, 0.2)"
              onClick={() => interruptibleScrollTo(0)}
              className="!w-auto bg-sprout hover:bg-paper text-pine font-semibold text-xs uppercase tracking-wider px-5 py-3 min-h-[44px]"
            >
              <ArrowUpIcon className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </OriginButton>

            <button
              type="button"
              onClick={onOpenCraftSpecs}
              className="border border-sprout/50 hover:border-sprout text-sprout font-mono text-xs px-4 py-3 min-h-[44px] squash-press"
            >
              19 UX &amp; Motion Specs
            </button>
          </div>
        </div>

        {/* Multi-column Sitemap Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-10 border-b border-botanical/60">
          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-sprout font-semibold">
              Hospital Navigation
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sage-mist hover:text-paper transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Specialities */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-sprout font-semibold">
              Clinical Specialities
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {FOOTER_TOP_SPECIALITIES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sage-mist hover:text-paper transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/specialities"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sprout hover:underline pt-1"
            >
              <span>Explore all 19 departments &rarr;</span>
            </Link>
          </div>

          {/* Contact Numbers & Address */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-sprout font-semibold">
              Reach Rane Hospital
            </h3>
            <div className="space-y-3 text-xs text-sage-mist">
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-sprout shrink-0 mt-0.5" />
                <span>{catalog.contacts.address.formatted}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={catalog.contacts.phones.emergencyTel}
                  className="flex items-center gap-2 border border-botanical px-3 py-2.5 text-paper hover:border-sprout transition-colors"
                >
                  <PhoneIcon className="w-3.5 h-3.5 text-sprout shrink-0" />
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-sprout block">
                      24×7 Emergency
                    </span>
                    <span className="font-mono text-xs">{catalog.contacts.phones.emergency}</span>
                  </div>
                </a>

                <a
                  href={catalog.contacts.phones.appointmentTel}
                  className="flex items-center gap-2 border border-botanical px-3 py-2.5 text-paper hover:border-sprout transition-colors"
                >
                  <PhoneIcon className="w-3.5 h-3.5 text-sprout shrink-0" />
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-sprout block">
                      Appointments
                    </span>
                    <span className="font-mono text-xs">{catalog.contacts.phones.appointment}</span>
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={catalog.contacts.phones.landlineTel}
                  className="hover:text-paper transition-colors font-mono"
                >
                  Tel: {catalog.contacts.phones.landline}
                </a>
                <a
                  href={`mailto:${catalog.contacts.emails.primary}`}
                  className="inline-flex items-center gap-1.5 hover:text-paper transition-colors font-mono"
                >
                  <MailIcon className="w-3.5 h-3.5 text-sprout" />
                  <span>{catalog.contacts.emails.primary}</span>
                </a>
                <a
                  href={`mailto:${catalog.contacts.emails.secondary}`}
                  className="inline-flex items-center gap-1.5 hover:text-paper transition-colors font-mono"
                >
                  <MailIcon className="w-3.5 h-3.5 text-sprout" />
                  <span>{catalog.contacts.emails.secondary}</span>
                </a>
              </div>

              {/* External Portal + Official Socials */}
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={catalog.contacts.portals.driefcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-sprout text-pine font-semibold px-3.5 py-2 text-[11px] hover:bg-paper transition-colors"
                >
                  <span>Driefcase Booking Portal</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-botanical hover:border-sprout px-3 py-2 text-[11px] text-paper transition-colors"
                >
                  <span>YouTube</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-botanical hover:border-sprout px-3 py-2 text-[11px] text-paper transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-botanical hover:border-sprout px-3 py-2 text-[11px] text-paper transition-colors"
                >
                  <span>Facebook</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-botanical hover:border-sprout px-3 py-2 text-[11px] text-paper transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Coordinates */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sage-mist font-mono">
          <p>&copy; Rane Hospital Pvt. Ltd., Chembur West, Mumbai {hospital.address.pincode}</p>
          <p>
            GPS {hospital.coordinates.lat.toFixed(4)}&deg; N, {hospital.coordinates.lon.toFixed(4)}
            &deg; E &middot; NABH Entry-Level Accredited
          </p>
        </div>
      </div>
    </footer>
  );
}
