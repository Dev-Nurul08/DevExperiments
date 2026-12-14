import { useState } from "react";
import type {
  HospitalCatalog,
  HospitalProfile,
  InquiryPrefill
} from "../types/hospital";
import { CarePathwaysSection } from "../components/CarePathwaysSection";
import { ContactSection } from "../components/ContactSection";
import { ArrowUpRightIcon, PhoneIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";

interface AppointmentPageProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  prefill: InquiryPrefill;
  selectionCounter: number;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onApiLatency: (ms: number) => void;
  onSelectPathway: (
    pathwayId: string,
    subject: string,
    visitType: string,
    prefillNote: string
  ) => void;
}

export function AppointmentPage({
  hospital,
  catalog,
  prefill,
  selectionCounter,
  copiedKey,
  onCopy,
  onApiLatency,
  onSelectPathway
}: AppointmentPageProps) {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Appointments & Direct Reception"
        title="Request Consultation or Book an Appointment"
        subtitle="Select a specialist department or preferred doctor below to reserve a tracked consultation request with Rane Hospital reception, or use our Driefcase portal."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Make Appointment" }]}
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <a
              href={catalog.contacts.phones.appointmentTel}
              className="inline-flex items-center gap-2 border border-botanical text-botanical hover:bg-botanical hover:text-paper text-xs font-semibold px-4 py-3 min-h-[44px] transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>Call {catalog.contacts.phones.appointment}</span>
            </a>
            <a
              href={catalog.contacts.portals.driefcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-4 py-3 min-h-[44px] transition-colors"
            >
              <span>Driefcase Portal</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>
        }
      />

      {/* Von Restorff Pathway Priority Strip */}
      <CarePathwaysSection
        hospital={hospital}
        selectedPathwayId={selectedPathwayId}
        onSelectPathway={(id, subject, visitType, prefillNote) => {
          setSelectedPathwayId(id);
          onSelectPathway(id, subject, visitType, prefillNote);
        }}
      />

      {/* Full Consultation & Reference Studio */}
      <ContactSection
        hospital={hospital}
        catalog={catalog}
        selectedSubject={prefill.subject}
        selectedVisitType={prefill.visitType}
        selectedDepartment={prefill.department}
        selectedDoctorName={prefill.doctorName}
        selectedMessageNote={prefill.message || ""}
        selectionCounter={selectionCounter}
        copiedKey={copiedKey}
        onCopy={onCopy}
        onApiLatency={onApiLatency}
      />
    </>
  );
}
