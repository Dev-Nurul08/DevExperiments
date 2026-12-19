import { useCallback, useEffect, useState } from "react";
import { fetchHospitalProfile } from "./api/hospitalApi";
import { AboutSection } from "./components/AboutSection";
import { CarePathwaysSection } from "./components/CarePathwaysSection";
import { ContactSection } from "./components/ContactSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HighlightsSection } from "./components/HighlightsSection";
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
  "about",
  "care-desk",
  "highlights",
  "location",
  "faq",
  "contact"
];

export default function App() {
  const [hospital, setHospital] = useState<HospitalProfile>(FALLBACK_HOSPITAL_PROFILE);
  const [selectedPathwayId, setSelectedPathwayId] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedVisitType, setSelectedVisitType] = useState("General Inquiry");
  const [selectedWindow, setSelectedWindow] = useState("Confirm Available Hours");
  const [selectedCallerRole, setSelectedCallerRole] = useState("Patient");
  const [selectedMessageNote, setSelectedMessageNote] = useState("");
  const [selectionCounter, setSelectionCounter] = useState(0);

  const activeSection = useScrollSpy(SECTION_IDS, "overview");
  const { copiedKey, announcement, copy } = useClipboard();

  useEffect(() => {
    const controller = new AbortController();
    fetchHospitalProfile(controller.signal)
      .then((profile) => setHospital(profile))
      .catch(() => {
        // Fallback hospital profile preserves full functionality if static preview runs standalone
      });
    return () => controller.abort();
  }, []);

  const handleSelectPathway = useCallback(
    (params: {
      pathwayId: string;
      subject: string;
      visitType: string;
      preferredWindow: string;
      callerRole: string;
      messageNote: string;
    }) => {
      setSelectedPathwayId(params.pathwayId);
      setSelectedSubject(params.subject);
      setSelectedVisitType(params.visitType);
      setSelectedWindow(params.preferredWindow);
      setSelectedCallerRole(params.callerRole);
      setSelectedMessageNote(params.messageNote);
      setSelectionCounter((c) => c + 1);
    },
    []
  );

  const handleQuickEnquire = useCallback((subject: string, visitType: string) => {
    setSelectedSubject(subject);
    setSelectedVisitType(visitType);
    setSelectedWindow("Confirm Available Hours");
    setSelectedCallerRole("Patient");
    setSelectedMessageNote(
      "Please share today's consultation timings and visit guidance at Rainbow Hospital, Samratnagar."
    );
    setSelectionCounter((c) => c + 1);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <TopRibbon hospital={hospital} />
      <Navbar hospital={hospital} activeSection={activeSection} />

      <main id="main-content">
        <HeroSection hospital={hospital} onQuickEnquire={handleQuickEnquire} />
        <AboutSection hospital={hospital} />
        <CarePathwaysSection
          hospital={hospital}
          selectedPathwayId={selectedPathwayId}
          onSelectPathway={handleSelectPathway}
        />
        <HighlightsSection highlights={hospital.highlights} />
        <LocationSection hospital={hospital} copiedKey={copiedKey} onCopy={copy} />
        <FaqSection faqs={hospital.faqs} />
        <ContactSection
          hospital={hospital}
          selectedSubject={selectedSubject}
          selectedVisitType={selectedVisitType}
          selectedWindow={selectedWindow}
          selectedCallerRole={selectedCallerRole}
          selectedMessageNote={selectedMessageNote}
          selectionCounter={selectionCounter}
          copiedKey={copiedKey}
          onCopy={copy}
        />
      </main>

      <Footer hospital={hospital} />
      <QuickActionDock hospital={hospital} />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </>
  );
}
