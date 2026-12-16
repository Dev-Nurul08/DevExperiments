import type { FarmProfile } from "../types/farm";
import { MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { TactileLink } from "./TactileButton";

interface QuickActionDockProps {
  farm: FarmProfile;
}

/**
 * Principle #14 (Fitts's Law) & #8 (Squash & Stretch):
 * Sticky mobile thumb-arc quick action dock with generous 52px hit zones.
 */
export function QuickActionDock({ farm }: QuickActionDockProps) {
  return (
    <div
      aria-label="Quick contact actions"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-midnight border-t border-ochre-soft/40 grid grid-cols-3 divide-x divide-paper/15"
    >
      <TactileLink
        href={farm.contact.mobilePrimaryHref}
        rippleColorClass="bg-white"
        className="py-3 px-2 text-paper text-xs font-mono uppercase tracking-[0.1em] justify-center"
      >
        <PhoneIcon className="w-4 h-4 text-ochre" />
        <span>Call</span>
      </TactileLink>

      <TactileLink
        href="#location"
        rippleColorClass="bg-white"
        className="py-3 px-2 text-paper text-xs font-mono uppercase tracking-[0.1em] justify-center"
      >
        <MapPinIcon className="w-4 h-4 text-ochre" />
        <span>Directions</span>
      </TactileLink>

      <TactileLink
        href="#contact"
        rippleColorClass="bg-white"
        className="py-3 px-2 bg-crimson text-white text-xs font-mono uppercase tracking-[0.1em] font-semibold justify-center"
      >
        <MailIcon className="w-4 h-4" />
        <span>Enquire</span>
      </TactileLink>
    </div>
  );
}
