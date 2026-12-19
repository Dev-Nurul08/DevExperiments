import { useEffect, useState } from 'react';
import { FALLBACK_SCHOOL_PROFILE } from './data/fallbackSchool';
import { useClipboard } from './hooks/useClipboard';
import { useScrollSpy } from './hooks/useScrollSpy';
import { TopContactRibbon } from './components/TopContactRibbon';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { LightboxModal } from './components/LightboxModal';
import { AboutLeadership } from './components/AboutLeadership';
import {
  ProgramConfigurator,
  type ConfiguratorSelection,
} from './components/ProgramConfigurator';
import { FacilitiesAndVoices } from './components/FacilitiesAndVoices';
import { LocationArrival } from './components/LocationArrival';
import { DirectionModal } from './components/DirectionModal';
import { FaqAndInquiry } from './components/FaqAndInquiry';
import { Footer } from './components/Footer';
import { MobileStickyDock } from './components/MobileStickyDock';
import type { SchoolProfile } from './types/school';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const [school, setSchool] = useState<SchoolProfile>(FALLBACK_SCHOOL_PROFILE);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [directionModalOpen, setDirectionModalOpen] = useState(false);
  const [configSelection, setConfigSelection] = useState<ConfiguratorSelection | null>(null);

  const activeSection = useScrollSpy(SECTION_IDS);
  const { copiedKey, copyText } = useClipboard();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/school')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SchoolProfile | null) => {
        if (!cancelled && data && data.name) {
          setSchool(data);
        }
      })
      .catch(() => {
        // Fallback profile already active.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white"
      >
        Skip to main content
      </a>

      <TopContactRibbon school={school} />
      <Navbar school={school} activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <HeroShowcase school={school} onOpenLightbox={() => setLightboxOpen(true)} />
        <AboutLeadership school={school} />
        <ProgramConfigurator school={school} onApplySelection={setConfigSelection} />
        <FacilitiesAndVoices school={school} />
        <LocationArrival
          school={school}
          copiedKey={copiedKey}
          onCopy={copyText}
          onOpenDirectionModal={() => setDirectionModalOpen(true)}
        />
        <FaqAndInquiry
          school={school}
          preselected={configSelection}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
      </main>

      <Footer school={school} />
      <MobileStickyDock school={school} />

      <LightboxModal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        schoolName={school.name}
      />

      <DirectionModal
        open={directionModalOpen}
        onClose={() => setDirectionModalOpen(false)}
        school={school}
        copiedKey={copiedKey}
        onCopy={copyText}
      />
    </div>
  );
}

export default App;
