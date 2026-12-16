import { useCallback, useEffect, useState } from "react";
import { fetchFarmProfile } from "./api/farmApi";
import { AboutAndFacilitiesSection } from "./components/AboutAndFacilitiesSection";
import { ContactSection } from "./components/ContactSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { GalleryShowcaseSection } from "./components/GalleryShowcaseSection";
import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { Navbar } from "./components/Navbar";
import { PackagesConfiguratorSection } from "./components/PackagesConfiguratorSection";
import { QuickActionDock } from "./components/QuickActionDock";
import { SharedLightbox } from "./components/SharedLightbox";
import { TopRibbon } from "./components/TopRibbon";
import { FALLBACK_FARM_PROFILE } from "./data/fallbackFarm";
import { useClipboard } from "./hooks/useClipboard";
import { useScrollSpy } from "./hooks/useScrollSpy";
import type { FarmProfile } from "./types/farm";

const SECTION_IDS = [
  "overview",
  "gallery",
  "amenities",
  "packages",
  "location",
  "faq",
  "contact"
];

export default function App() {
  const [farm, setFarm] = useState<FarmProfile>(FALLBACK_FARM_PROFILE);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(
    "full-estate-celebration"
  );
  const [selectedSubject, setSelectedSubject] = useState<string>(
    "Signature Full Estate Buyout — Event & 7 Rooms Inquiry"
  );
  const [selectedEventType, setSelectedEventType] = useState<string>("Birthday Party");
  const [selectedGuests, setSelectedGuests] = useState<number>(80);
  const [selectedRooms, setSelectedRooms] = useState<number>(7);
  const [selectedMessageNote, setSelectedMessageNote] = useState<string>("");
  const [selectionCounter, setSelectionCounter] = useState<number>(0);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxRect, setLightboxRect] = useState<DOMRect | null>(null);

  const activeSection = useScrollSpy(SECTION_IDS, "overview");
  const { copiedKey, announcement, copy } = useClipboard();

  useEffect(() => {
    const controller = new AbortController();
    fetchFarmProfile(controller.signal)
      .then((profile) => setFarm(profile))
      .catch(() => {
        // Fallback ground-truth data remains active seamlessly in offline/static mode
      });
    return () => controller.abort();
  }, []);

  const handleOpenLightbox = useCallback((index: number, sourceEl: HTMLElement | null) => {
    setLightboxRect(sourceEl ? sourceEl.getBoundingClientRect() : null);
    setLightboxIndex(index);
  }, []);

  const handleSelectSubject = useCallback((subject: string) => {
    setSelectedSubject(subject);
    setSelectionCounter((c) => c + 1);
  }, []);

  const handleApplyConfiguration = useCallback(
    (config: {
      packageId: string | null;
      eventType: string;
      guests: number;
      rooms: number;
      days: number;
      subject: string;
      note: string;
    }) => {
      setSelectedPackageId(config.packageId);
      setSelectedEventType(config.eventType);
      setSelectedGuests(config.guests);
      setSelectedRooms(config.rooms);
      setSelectedSubject(config.subject);
      setSelectedMessageNote(config.note);
      setSelectionCounter((c) => c + 1);

      const contactEl = document.getElementById("contact");
      contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <TopRibbon farm={farm} />
      <Navbar farm={farm} activeSection={activeSection} />

      <main id="main-content">
        <HeroSection
          farm={farm}
          onOpenLightbox={handleOpenLightbox}
          onSelectSubject={handleSelectSubject}
        />
        <GalleryShowcaseSection farm={farm} onOpenLightbox={handleOpenLightbox} />
        <AboutAndFacilitiesSection farm={farm} />
        <PackagesConfiguratorSection
          farm={farm}
          selectedPackageId={selectedPackageId}
          onApplyConfiguration={handleApplyConfiguration}
        />
        <LocationSection farm={farm} copiedKey={copiedKey} onCopy={copy} />
        <FaqSection faqs={farm.faqs} />
        <ContactSection
          farm={farm}
          selectedSubject={selectedSubject}
          selectedEventType={selectedEventType}
          selectedGuests={selectedGuests}
          selectedRooms={selectedRooms}
          selectedMessageNote={selectedMessageNote}
          selectionCounter={selectionCounter}
          copiedKey={copiedKey}
          onCopy={copy}
        />
      </main>

      <Footer farm={farm} />
      <QuickActionDock farm={farm} />

      <SharedLightbox
        slides={farm.gallerySlides}
        activeIndex={lightboxIndex}
        sourceRect={lightboxRect}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </>
  );
}
