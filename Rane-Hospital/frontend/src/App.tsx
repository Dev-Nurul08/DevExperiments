import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import {
  STATIC_HOSPITAL_CATALOG,
  fetchHospitalCatalog,
  fetchHospitalProfile
} from "./api/hospitalApi";
import { CraftInspectorModal } from "./components/CraftInspectorModal";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { QuickActionDock } from "./components/QuickActionDock";
import { TopRibbon } from "./components/TopRibbon";
import { FALLBACK_HOSPITAL_PROFILE } from "./data/fallbackHospital";
import { useClipboard } from "./hooks/useClipboard";
import { AboutPage } from "./pages/AboutPage";
import { AppointmentPage } from "./pages/AppointmentPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { ContactPage } from "./pages/ContactPage";
import { CsrPage } from "./pages/CsrPage";
import { DoctorsPage } from "./pages/DoctorsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { ResearchPage } from "./pages/ResearchPage";
import { SpecialitiesPage } from "./pages/SpecialitiesPage";
import { SpecialityDetailPage } from "./pages/SpecialityDetailPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { VideosPage } from "./pages/VideosPage";
import type {
  HospitalCatalog,
  HospitalProfile,
  InquiryPrefill
} from "./types/hospital";

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [hospital, setHospital] = useState<HospitalProfile>(FALLBACK_HOSPITAL_PROFILE);
  const [catalog, setCatalog] = useState<HospitalCatalog>(STATIC_HOSPITAL_CATALOG);
  const [apiLatencyMs, setApiLatencyMs] = useState<number | null>(null);
  const [prefill, setPrefill] = useState<InquiryPrefill>({
    subject: "",
    visitType: "OPD Consultation",
    department: "",
    doctorName: ""
  });
  const [selectionCounter, setSelectionCounter] = useState(0);
  const [craftOpen, setCraftOpen] = useState(false);

  const { copiedKey, announcement, copy } = useClipboard();

  useEffect(() => {
    const controller = new AbortController();
    fetchHospitalProfile(controller.signal)
      .then(({ profile, latencyMs }) => {
        setHospital(profile);
        setApiLatencyMs(latencyMs);
      })
      .catch(() => {});

    fetchHospitalCatalog(controller.signal)
      .then((cat) => setCatalog(cat))
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const handlePrefillBooking = useCallback((nextPrefill: InquiryPrefill) => {
    setPrefill(nextPrefill);
    setSelectionCounter((c) => c + 1);
  }, []);

  const handleSelectPathway = useCallback(
    (_id: string, subject: string, visitType: string, prefillNote: string) => {
      setPrefill((prev) => ({
        ...prev,
        subject,
        visitType: visitType || prev.visitType,
        message: prefillNote || prev.message
      }));
      setSelectionCounter((c) => c + 1);
    },
    []
  );

  return (
    <>
      <ScrollToTopOnRoute />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <TopRibbon hospital={hospital} catalog={catalog} apiLatencyMs={apiLatencyMs} />
      <Navbar hospital={hospital} catalog={catalog} />

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                hospital={hospital}
                catalog={catalog}
                onPrefillBooking={handlePrefillBooking}
              />
            }
          />
          <Route path="/about-us" element={<AboutPage catalog={catalog} />} />
          <Route
            path="/doctors"
            element={
              <DoctorsPage catalog={catalog} onPrefillBooking={handlePrefillBooking} />
            }
          />
          <Route
            path="/our-doctors"
            element={
              <DoctorsPage catalog={catalog} onPrefillBooking={handlePrefillBooking} />
            }
          />
          <Route
            path="/core-team"
            element={
              <DoctorsPage
                catalog={catalog}
                coreTeamOnly
                onPrefillBooking={handlePrefillBooking}
              />
            }
          />
          <Route path="/specialities" element={<SpecialitiesPage catalog={catalog} />} />
          <Route
            path="/specialities/:slug"
            element={
              <SpecialityDetailPage
                catalog={catalog}
                onPrefillBooking={handlePrefillBooking}
              />
            }
          />
          <Route path="/gallery" element={<GalleryPage catalog={catalog} />} />
          <Route path="/videos" element={<VideosPage catalog={catalog} />} />
          <Route path="/research" element={<ResearchPage catalog={catalog} />} />
          <Route path="/csr-activities" element={<CsrPage catalog={catalog} />} />
          <Route path="/testimonials" element={<TestimonialsPage catalog={catalog} />} />
          <Route path="/testimonial" element={<TestimonialsPage catalog={catalog} />} />
          <Route path="/blog" element={<BlogPage catalog={catalog} />} />
          <Route path="/blog/:slug" element={<BlogPostPage catalog={catalog} />} />
          <Route
            path="/make-appointment"
            element={
              <AppointmentPage
                hospital={hospital}
                catalog={catalog}
                prefill={prefill}
                selectionCounter={selectionCounter}
                copiedKey={copiedKey}
                onCopy={copy}
                onApiLatency={setApiLatencyMs}
                onSelectPathway={handleSelectPathway}
              />
            }
          />
          <Route
            path="/contact-us"
            element={
              <ContactPage
                hospital={hospital}
                catalog={catalog}
                copiedKey={copiedKey}
                onCopy={copy}
              />
            }
          />
          <Route
            path="*"
            element={
              <HomePage
                hospital={hospital}
                catalog={catalog}
                onPrefillBooking={handlePrefillBooking}
              />
            }
          />
        </Routes>
      </main>

      <Footer
        hospital={hospital}
        catalog={catalog}
        onOpenCraftSpecs={() => setCraftOpen(true)}
      />
      <QuickActionDock catalog={catalog} />
      <CraftInspectorModal open={craftOpen} onClose={() => setCraftOpen(false)} />

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
