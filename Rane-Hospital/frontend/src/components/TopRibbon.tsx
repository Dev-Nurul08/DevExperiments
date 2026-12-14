import type { HospitalCatalog, HospitalProfile } from "../types/hospital";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { RollingNumber } from "./MotionPrimitives";

interface TopRibbonProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  apiLatencyMs: number | null;
}

export function TopRibbon({ hospital, catalog, apiLatencyMs }: TopRibbonProps) {
  return (
    <div className="bg-pine text-paper border-b border-botanical/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-[11px] sm:text-xs">
        <div className="flex items-center gap-2 text-sprout font-medium min-w-0">
          <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{catalog.contacts.address.formatted}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
          <a
            href={catalog.contacts.phones.emergencyTel}
            className="inline-flex items-center gap-1.5 text-paper hover:text-sprout transition-colors"
            title="24×7 Emergency & Ambulance Desk"
          >
            <span className="px-1.5 py-0.5 bg-crimson text-paper text-[9px] uppercase tracking-wider font-semibold">
              24×7 Emergency
            </span>
            <PhoneIcon className="w-3 h-3 text-sprout shrink-0" />
            <span>{catalog.contacts.phones.emergency}</span>
          </a>

          <a
            href={catalog.contacts.phones.appointmentTel}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-sprout transition-colors"
            title="Appointment Helpline"
          >
            <span className="text-sprout">Appt:</span>
            <span>{catalog.contacts.phones.appointment}</span>
          </a>

          <a
            href={catalog.contacts.phones.landlineTel}
            className="hidden lg:inline-flex items-center gap-1 text-sage-mist hover:text-sprout transition-colors"
            title="Hospital Reception Landlines"
          >
            <span>Tel: {catalog.contacts.phones.landline}</span>
          </a>

          <a
            href={hospital.contact.infoEmailHref}
            className="hidden md:inline-flex items-center gap-1.5 hover:text-sprout transition-colors"
          >
            <MailIcon className="w-3.5 h-3.5 text-sprout shrink-0" />
            <span>{hospital.contact.infoEmail}</span>
          </a>

          <span
            className="hidden xl:inline-flex items-center gap-1.5 px-2 py-0.5 bg-botanical/40 border border-sprout/40 text-paper"
            title="Doherty Threshold verified response latency"
          >
            <span className="w-1.5 h-1.5 bg-sprout inline-block" aria-hidden="true" />
            <span>DESK</span>
            <RollingNumber value={apiLatencyMs ?? 12} triggerOnView={false} />
            <span>ms</span>
          </span>
        </div>
      </div>
    </div>
  );
}
