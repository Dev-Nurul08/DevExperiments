import type { FarmProfile } from "../types/farm";
import { ExternalIcon } from "./Icons";

interface FooterProps {
  farm: FarmProfile;
}

export function Footer({ farm }: FooterProps) {
  return (
    <footer className="bg-midnight text-paper border-t border-ochre-soft/30 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-8 border-b border-paper/15">
          <div className="space-y-2.5">
            <div className="inline-block bg-paper px-3 py-2 border border-ochre-soft/50">
              <img
                src={farm.assets.logo}
                alt={`${farm.name} logo`}
                className="h-10 w-auto object-contain logo-blend"
              />
            </div>
            <p className="text-xs text-paper/75 leading-relaxed max-w-xs pt-1">
              {farm.tagline}. 1 lakh sq. ft. of lush greenery, 7 opulent rooms, 2 dining outlets,
              swimming pool, tree house, play zone, and dedicated party plot.
            </p>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <p className="uppercase tracking-[0.16em] text-ochre-soft font-semibold">
              Verified Contact &amp; Pin
            </p>
            <p>{farm.address.full}</p>
            <p>
              GPS: {farm.coordinates.lat}, {farm.coordinates.lon}
            </p>
            <p>
              Mobile: {farm.contact.mobilePrimary} · {farm.contact.mobileSecondary}
            </p>
            <p>Desk: {farm.contact.bookingDesk}</p>
            <p>Email: {farm.contact.email}</p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <p className="uppercase tracking-[0.16em] text-ochre-soft font-semibold">
              Profiles &amp; Navigation
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={farm.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-paper/25 hover:border-ochre"
              >
                <span>Facebook</span>
                <ExternalIcon className="w-3 h-3" />
              </a>
              <a
                href={farm.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-paper/25 hover:border-ochre"
              >
                <span>Instagram</span>
                <ExternalIcon className="w-3 h-3" />
              </a>
              <a
                href="#overview"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-ochre-soft/50 text-ochre-soft hover:bg-canopy hover:text-white"
              >
                <span>Back to Top ↑</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-paper/65">
          <p>
            © {new Date().getFullYear()} {farm.name}, {farm.regionLabel} · {farm.domainDisplay}
          </p>
          <p>Luxury Nature Farmhouse &amp; Weekend Home</p>
        </div>
      </div>
    </footer>
  );
}
