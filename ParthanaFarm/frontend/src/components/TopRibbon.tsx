import type { FarmProfile } from "../types/farm";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

interface TopRibbonProps {
  farm: FarmProfile;
}

export function TopRibbon({ farm }: TopRibbonProps) {
  return (
    <div className="bg-midnight text-paper border-b border-ochre-soft/30 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono tracking-[0.12em] uppercase text-[11px] text-ochre-soft">
          <MapPinIcon className="w-3.5 h-3.5 text-ochre shrink-0" />
          <span>{farm.regionLabel}</span>
          <span className="hidden sm:inline text-hairline/40">·</span>
          <span className="hidden sm:inline text-paper/80">{farm.subtitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
          <a
            href={farm.contact.mobilePrimaryHref}
            className="inline-flex items-center gap-1.5 text-paper hover:text-ochre-soft transition-colors"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-ochre" />
            <span>{farm.contact.mobilePrimary}</span>
          </a>
          <a
            href={farm.contact.bookingDeskHref}
            className="hidden md:inline-flex items-center gap-1.5 text-paper/85 hover:text-ochre-soft transition-colors"
          >
            <span>Desk: {farm.contact.bookingDesk}</span>
          </a>
          <a
            href={farm.contact.emailHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-paper/85 hover:text-ochre-soft transition-colors"
          >
            <MailIcon className="w-3.5 h-3.5 text-ochre" />
            <span>{farm.contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
