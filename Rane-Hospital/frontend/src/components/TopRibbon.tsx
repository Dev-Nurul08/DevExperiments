import type { HospitalCatalog } from "../types/hospital";
import { MapPinIcon, PhoneIcon } from "./Icons";

interface TopRibbonProps {
  catalog: HospitalCatalog;
  apiLatencyMs?: number | null;
}

export function TopRibbon({ catalog }: TopRibbonProps) {
  return (
    <div className="bg-pine text-paper border-b border-botanical/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3 text-[11px] font-mono">
        <div className="flex items-center gap-1.5 text-sprout min-w-0 truncate">
          <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Chembur West, Mumbai 400089</span>
        </div>

        <a
          href={catalog.contacts.phones.emergencyTel}
          className="inline-flex items-center gap-1.5 text-paper hover:text-sprout transition-colors shrink-0"
          title="24×7 Emergency & Ambulance Desk"
        >
          <span className="w-1.5 h-1.5 bg-crimson inline-block shrink-0" aria-hidden="true" />
          <span className="hidden xs:inline text-sage-mist">24×7:</span>
          <PhoneIcon className="w-3 h-3 text-sprout shrink-0" />
          <span className="font-semibold">{catalog.contacts.phones.emergency}</span>
        </a>
      </div>
    </div>
  );
}
