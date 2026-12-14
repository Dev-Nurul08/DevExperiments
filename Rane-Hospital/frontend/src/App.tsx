import { useCallback, useEffect, useState } from "react";
import { fetchHospitalProfile } from "./api/hospitalApi";
import { CareHighlightStrip } from "./components/CareHighlightStrip";
import { CarePathwaysSection } from "./components/CarePathwaysSection";
import { ContactSection } from "./components/ContactSection";
import { CraftInspectorModal } from "./components/CraftInspectorModal";
import { FacilitiesSection } from "./components/FacilitiesSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { Navbar } from "./components/Navbar";
import { QuickActionDock } from "./components/QuickActionDock";
import { TopRibbon } from "./components/TopRibbon";
import { FALLBACK_HOSPITAL_PROFILE } from "./data/fallbackHospital";
import { useClipboard } from "./hooks/useClipboard";
import { useScrollSpy } from "./hooks/useScrollSpy";
import type { HospitalProfile } from "./types/hospital";

const SECTION_IDS = [
  "overview",
  "standards",
  "care-pathways",
  "highlights",
  "location",
  "faq",
  "contact"
];

const SECTION_INDEX_MAP: Record<string, string> = {
  overview: "01",
  standards: "01",
  "care-pathways": "02",
  highlights: "03",
  location: "04",
  faq: "05",
  contact: "06"
};

export default function App() {
  const [hospital, setHospital] = useState<HospitalProfile>(FALLBACK_HOSPITAL_PROFILE);
  const [apiLatencyMs, setApiLatencyMs] = useState<number | null>(null);
  const [selectedPathwayId, setSelectedPathwayId] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedVisitType, setSelectedVisitType] = useState<string>("OPD Consultation");
  const [selectedMessageNote, setSelectedMessageNote] = useState<string>("");
  const [selectionCounter, setSelectionCounter] = useState<number>(0);
  const [craftOpen, setCraftOpen] = useState(false);

  const activeSection = useScrollSpy(SECTION_IDS, "overview");
  const { copiedKey, announcement, copy } = useClipboard();

  useEffect(() => {
    const controller = new AbortController();
    fetchHospitalProfile(controller.signal)
      .then(({ profile, latencyMs }) => {
        setHospital(profile);
        setApiLatencyMs(latencyMs);
      })
      .catch(() => {
        // Keep verified fallback profile seamlessly if static preview runs without API
      });
    return () => controller.abort();
  }, []);

  const handleSelectPathway = useCallback(
    (pathwayId: string, subject: string, visitType: string, prefillNote = "") => {
      setSelectedPathwayId(pathwayId);
      setSelectedSubject(subject);
      setSelectedVisitType(visitType);
      setSelectedMessageNote(prefillNote);
      setSelectionCounter((c) => c + 1);
    },
    []
  );

  const handleSelectSubject = useCallback((subject: string, visitType = "OPD Consultation") => {
    setSelectedSubject(subject);
    setSelectedVisitType(visitType);
    setSelectedMessageNote("");
    setSelectionCounter((c) => c + 1);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <TopRibbon hospital={hospital} apiLatencyMs={apiLatencyMs} />
      <Navbar
        hospital={hospital}
        activeSection={activeSection}
        sectionIndexMap={SECTION_INDEX_MAP}
      />

      <main id="main-content">
        <HeroSection hospital={hospital} onSelectSubject={handleSelectSubject} />
        <CareHighlightStrip hospital={hospital} onSelectSubject={handleSelectSubject} />
        <CarePathwaysSection
          hospital={hospital}
          selectedPathwayId={selectedPathwayId}
          onSelectPathway={handleSelectPathway}
        />
        <FacilitiesSection highlights={hospital.highlights} />
        <LocationSection hospital={hospital} copiedKey={copiedKey} onCopy={copy} />
        <FaqSection faqs={hospital.faqs} />
        <ContactSection
          hospital={hospital}
          selectedSubject={selectedSubject}
          selectedVisitType={selectedVisitType}
          selectedMessageNote={selectedMessageNote}
          selectionCounter={selectionCounter}
          copiedKey={copiedKey}
          onCopy={copy}
          onApiLatency={setApiLatencyMs}
        />
      </main>

      <Footer hospital={hospital} onOpenCraftSpecs={() => setCraftOpen(true)} />
      <QuickActionDock hospital={hospital} />
      <CraftInspectorModal open={craftOpen} onClose={() => setCraftOpen(false)} />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </>
  );
}
