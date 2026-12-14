import type { HospitalProfile } from "../types/hospital";
import { ArrowUpIcon } from "./Icons";
import { OriginButton } from "./MotionPrimitives";
import { interruptibleScrollTo } from "../hooks/useSpring";

interface FooterProps {
  hospital: HospitalProfile;
  onOpenCraftSpecs: () => void;
}

export function Footer({ hospital, onOpenCraftSpecs }: FooterProps) {
  return (
    <footer className="bg-pine text-paper pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-botanical/60 pb-10">
          <div className="flex items-center gap-4">
            <div className="bg-paper p-2 border border-sprout shrink-0">
              <img
                src={hospital.assets.logo}
                alt="Rane Hospital Multispeciality crest"
                width={52}
                height={52}
                className="w-12 h-12 object-contain logo-blend block"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-paper">{hospital.name}</h2>
              <p className="text-xs text-sage-mist mt-1">{hospital.address.full}</p>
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

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sage-mist font-mono">
          <p>
            Tel: {hospital.contact.mobile} &middot; Email: {hospital.contact.email}
          </p>
          <p>
            Chembur West, Mumbai {hospital.address.pincode} &middot; GPS{" "}
            {hospital.coordinates.lat.toFixed(4)}&deg; N, {hospital.coordinates.lon.toFixed(4)}&deg; E
          </p>
        </div>
      </div>
    </footer>
  );
}
