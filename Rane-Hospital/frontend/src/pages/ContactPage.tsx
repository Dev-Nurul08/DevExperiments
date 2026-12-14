import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { FaqSection } from "../components/FaqSection";
import { ArrowUpRightIcon, MailIcon, PhoneIcon } from "../components/Icons";
import { LocationSection } from "../components/LocationSection";
import { PageHeader } from "../components/PageHeader";

interface ContactPageProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function ContactPage({ hospital, catalog, copiedKey, onCopy }: ContactPageProps) {
  return (
    <>
      <PageHeader
        eyebrow="Chembur West · Mumbai 400089"
        title="Contact Numbers, Location & Directions"
        subtitle="Reach Rane Hospital Pvt. Ltd. 24×7 for emergencies, outpatient appointments, diagnostic coordination, and inpatient visiting guidance."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />

      {/* All Verified Phone Numbers, Emails & Social Handles */}
      <section className="bg-sage-wash border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <a
              href={catalog.contacts.phones.emergencyTel}
              className="bg-paper border-2 border-crimson p-5 space-y-2 hover:bg-sage-wash transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest bg-crimson text-paper px-2 py-0.5 inline-block">
                24×7 Emergency Line
              </span>
              <div className="flex items-center gap-2.5 text-ink font-serif text-2xl font-semibold pt-1">
                <PhoneIcon className="w-5 h-5 text-crimson shrink-0" />
                <span>{catalog.contacts.phones.emergency}</span>
              </div>
              <p className="text-xs text-slateink">
                Immediate cardiac &amp; emergency admission coordination round the clock.
              </p>
            </a>

            <a
              href={catalog.contacts.phones.appointmentTel}
              className="bg-paper border border-sage-border hover:border-botanical p-5 space-y-2 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-botanical font-semibold">
                OPD Appointments Helpline
              </span>
              <div className="flex items-center gap-2.5 text-ink font-serif text-2xl font-semibold pt-1">
                <PhoneIcon className="w-5 h-5 text-botanical shrink-0" />
                <span>{catalog.contacts.phones.appointment}</span>
              </div>
              <p className="text-xs text-slateink">
                Outpatient specialist slots, follow-up visits &amp; WhatsApp desk.
              </p>
            </a>

            <a
              href={catalog.contacts.phones.landlineTel}
              className="bg-paper border border-sage-border hover:border-botanical p-5 space-y-2 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-cobalt font-semibold">
                Hospital Reception Board
              </span>
              <div className="flex items-center gap-2 text-ink font-serif text-xl sm:text-2xl font-semibold pt-1">
                <PhoneIcon className="w-5 h-5 text-cobalt shrink-0" />
                <span>{catalog.contacts.phones.landline}</span>
              </div>
              <p className="text-xs text-slateink">
                Multi-line front-office desk at Pestom Sagar Road No. 2.
              </p>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-paper border border-sage-border p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                Email Channels
              </p>
              <div className="space-y-2 text-sm">
                <a
                  href={`mailto:${catalog.contacts.emails.primary}`}
                  className="flex items-center gap-2.5 text-ink font-semibold hover:text-botanical"
                >
                  <MailIcon className="w-4 h-4 text-botanical" />
                  <span>{catalog.contacts.emails.primary}</span>
                </a>
                <a
                  href={`mailto:${catalog.contacts.emails.secondary}`}
                  className="flex items-center gap-2.5 text-ink font-semibold hover:text-botanical"
                >
                  <MailIcon className="w-4 h-4 text-cobalt" />
                  <span>{catalog.contacts.emails.secondary}</span>
                </a>
              </div>
            </div>

            <div className="bg-paper border border-sage-border p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                Official Channels &amp; Portals
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={catalog.contacts.portals.driefcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-botanical text-paper px-3.5 py-2 text-xs font-semibold hover:bg-pine"
                >
                  <span>Driefcase Appointments</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={catalog.contacts.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-sage-wash border border-sage-border px-3.5 py-2 text-xs font-medium text-ink hover:border-botanical"
                >
                  <span>YouTube @kardiac2474</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-sage-wash border border-sage-border px-3.5 py-2 text-xs font-medium text-ink hover:border-botanical"
                >
                  <span>Instagram</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-sage-wash border border-sage-border px-3.5 py-2 text-xs font-medium text-ink hover:border-botanical"
                >
                  <span>Facebook</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
                <a
                  href={catalog.contacts.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-sage-wash border border-sage-border px-3.5 py-2 text-xs font-medium text-ink hover:border-botanical"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Arrival Schematic, Street Map, Google Embed & Driver Slip */}
      <LocationSection hospital={hospital} copiedKey={copiedKey} onCopy={onCopy} />

      {/* Frequently Asked Questions */}
      <FaqSection faqs={hospital.faqs} />
    </>
  );
}
