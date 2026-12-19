import { useCallback, useEffect, useState } from 'react';
import { TopRibbon } from './components/TopRibbon';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { ProgramConfiguratorSection } from './components/ProgramConfiguratorSection';
import { HighlightsSection } from './components/HighlightsSection';
import { LocationSection } from './components/LocationSection';
import { FaqEnquirySection } from './components/FaqEnquirySection';
import { Footer } from './components/Footer';
import { MobileBottomDock } from './components/MobileBottomDock';
import { FALLBACK_SCHOOL_PROFILE } from './data/fallbackSchoolData';
import { useScrollSpy } from './hooks/useScrollSpy';
import type {
  AgeGroup,
  CarePreference,
  ContactMode,
  InquiryDraft,
  ProgramTrack,
  SchoolProfile,
} from './types/school';

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);

export default function App() {
  const [profile, setProfile] = useState<SchoolProfile>(FALLBACK_SCHOOL_PROFILE);
  const [selectedTrack, setSelectedTrack] = useState<ProgramTrack>('Nursery');
  const [carePreference, setCarePreference] = useState<CarePreference>('Morning Preschool');
  const [contactMode, setContactMode] = useState<ContactMode>('In-Person Campus Tour');
  const [enquiryDraft, setEnquiryDraft] = useState<InquiryDraft>({
    programTrack: 'Nursery',
    carePreference: 'Morning Preschool',
    contactMode: 'In-Person Campus Tour',
    childAgeGroup: '2.5 - 3.5 yrs',
  });
  const [highlightToken, setHighlightToken] = useState(0);

  const activeSection = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; profile?: SchoolProfile } | null) => {
        if (!cancelled && data?.ok && data.profile) {
          setProfile(data.profile);
        }
      })
      .catch(() => {
        // Fallback profile keeps full verified accuracy offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTrack = useCallback((track: ProgramTrack, suggestedAge: AgeGroup) => {
    setSelectedTrack(track);
    setEnquiryDraft((prev) => ({
      ...prev,
      programTrack: track,
      childAgeGroup: suggestedAge,
    }));
  }, []);

  const handleApplyToEnquiry = useCallback(
    (draft: InquiryDraft) => {
      setEnquiryDraft(draft);
      setHighlightToken((n) => n + 1);
      scrollToSection('enquiry');
    },
    [scrollToSection]
  );

  const handleDirectEnquire = useCallback(() => {
    setHighlightToken((n) => n + 1);
    scrollToSection('enquiry');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-deep focus:text-canvas focus:font-technical focus:text-xs"
      >
        Skip to main content
      </a>

      <TopRibbon profile={profile} />
      <Navbar profile={profile} activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main-content" className="flex-1">
        <HeroSection profile={profile} onEnquireClick={handleDirectEnquire} />
        <BrandStorySection profile={profile} />
        <ProgramConfiguratorSection
          selectedTrack={selectedTrack}
          carePreference={carePreference}
          contactMode={contactMode}
          onSelectTrack={handleSelectTrack}
          onSelectCare={setCarePreference}
          onSelectContactMode={setContactMode}
          onApplyToEnquiry={handleApplyToEnquiry}
        />
        <HighlightsSection />
        <LocationSection profile={profile} />
        <FaqEnquirySection
          profile={profile}
          draft={enquiryDraft}
          highlightToken={highlightToken}
        />
      </main>

      <Footer profile={profile} onNavigate={scrollToSection} />
      <MobileBottomDock profile={profile} onEnquireClick={handleDirectEnquire} />
    </div>
  );
}
