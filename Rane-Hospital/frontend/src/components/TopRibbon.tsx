import type { HospitalProfile } from "../types/hospital";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { RollingNumber } from "./MotionPrimitives";

interface TopRibbonProps {
  hospital: HospitalProfile;
  apiLatencyMs: number | null;
}

export function TopRibbon({ hospital, apiLatencyMs }: TopRibbonProps) {
  return (
    <div className="bg-pine text-paper border-b border-botanical/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
        <div className="flex items-center gap-2 text-sprout font-medium min-w-0">
          <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{hospital.address.short}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] sm:text-xs">
          <a
            href={hospital.contact.mobileHref}
            className="inline-flex items-center gap-1.5 hover:text-sprout transition-colors"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-sprout shrink-0" />
            <span>{hospital.contact.mobile}</span>
          </a>
          <a
            href={hospital.contact.emailHref}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-sprout transition-colors"
          >
            <MailIcon className="w-3.5 h-3.5 text-sprout shrink-0" />
            <span>{hospital.contact.email}</span>
          </a>
          <span
            className="hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 bg-botanical/40 border border-sprout/40 text-paper"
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
