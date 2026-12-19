import { useEffect, useState } from "react";
import { getLastApiLatencyMs, subscribeLatency } from "../api/hospitalApi";
import type { HospitalProfile } from "../types/hospital";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { RainbowHairline } from "./MotionPrimitives";

interface TopRibbonProps {
  hospital: HospitalProfile;
}

export function TopRibbon({ hospital }: TopRibbonProps) {
  const [latencyMs, setLatencyMs] = useState<number>(() => getLastApiLatencyMs());

  useEffect(() => {
    return subscribeLatency(setLatencyMs);
  }, []);

  return (
    <div className="bg-indigo-ink text-paper border-b border-amber-crest/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <MapPinIcon className="w-3.5 h-3.5 text-amber-crest shrink-0" />
          <span className="truncate font-mono text-[11px] tracking-wide text-paper/95">
            {hospital.address.short}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <a
            href={hospital.contact.mobileHref}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-crest hover:text-paper transition-colors"
          >
            <PhoneIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{hospital.contact.mobile}</span>
          </a>

          <a
            href={hospital.contact.emailHref}
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-paper/90 hover:text-amber-crest transition-colors"
          >
            <MailIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{hospital.contact.email}</span>
          </a>

          <span
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-paper/10 border border-amber-crest/35 text-amber-crest"
            title="Live API desk response latency"
          >
            <span className="w-1.5 h-1.5 bg-teal-care inline-block" aria-hidden="true" />
            DESK {latencyMs}ms
          </span>
        </div>
      </div>
      <RainbowHairline heightClass="h-[3px]" />
    </div>
  );
}
