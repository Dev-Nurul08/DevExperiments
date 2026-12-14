import { type FormEvent, useEffect, useRef, useState } from "react";
import { lookupInquiryStatus, submitInquiry } from "../api/hospitalApi";
import type {
  HospitalCatalog,
  HospitalProfile,
  InquiryFormValues,
  InquiryLookupResult,
  InquiryReceipt
} from "../types/hospital";
import { ArrowUpRightIcon } from "./Icons";
import {
  MorphCopyIcon,
  OriginAnchor,
  OriginButton,
  RollingNumber,
  SkeletonBlock,
  SpringGliderTabs
} from "./MotionPrimitives";

interface ContactSectionProps {
  hospital: HospitalProfile;
  catalog: HospitalCatalog;
  selectedSubject: string;
  selectedVisitType: string;
  selectedDepartment?: string;
  selectedDoctorName?: string;
  selectedMessageNote: string;
  selectionCounter: number;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onApiLatency?: (ms: number) => void;
}

const EMPTY_FORM: InquiryFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  visitType: "OPD Consultation",
  department: "",
  doctorName: "",
  preferredDate: "",
  message: ""
};

const LABOR_STEPS = [
  "Validating patient contact details",
  "Reserving RH Desk Reference ID",
  "Logging Chembur reception callback"
];

export function ContactSection({
  hospital,
  catalog,
  selectedSubject,
  selectedVisitType,
  selectedDepartment = "",
  selectedDoctorName = "",
  selectedMessageNote,
  selectionCounter,
  copiedKey,
  onCopy,
  onApiLatency
}: ContactSectionProps) {
  const [studioTab, setStudioTab] = useState<"compose" | "lookup">("compose");
  const [form, setForm] = useState<InquiryFormValues>(EMPTY_FORM);
  const [formError, setFormError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [laborStepIndex, setLaborStepIndex] = useState<number>(-1);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const [highlighted, setHighlighted] = useState(false);
  const [syncPulseKey, setSyncPulseKey] = useState(0);

  const [lookupInput, setLookupInput] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState<InquiryLookupResult | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const todayIso = new Date().toISOString().split("T")[0];

  // Prevent Change Blindness when user clicks a Doctor Card, Speciality, or Care Pathway
  useEffect(() => {
    if (selectionCounter === 0 && !selectedSubject && !selectedDepartment && !selectedDoctorName) return;
    setStudioTab("compose");
    setReceipt(null);
    setFormError("");
    setForm((prev) => ({
      ...prev,
      subject: selectedSubject || prev.subject,
      visitType: selectedVisitType || prev.visitType,
      department: selectedDepartment ?? prev.department,
      doctorName: selectedDoctorName ?? prev.doctorName,
      message: selectedMessageNote || prev.message
    }));
    setHighlighted(true);
    setSyncPulseKey((k) => k + 1);

    const highlightTimer = window.setTimeout(() => setHighlighted(false), 1800);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 360);

    return () => {
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);
    };
  }, [
    selectedSubject,
    selectedVisitType,
    selectedDepartment,
    selectedDoctorName,
    selectedMessageNote,
    selectionCounter
  ]);

  function updateField<K extends keyof InquiryFormValues>(field: K, value: InquiryFormValues[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleFormSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError("");

    const trimmed: InquiryFormValues = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: form.subject.trim(),
      visitType: form.visitType.trim() || "OPD Consultation",
      department: (form.department || "").trim(),
      doctorName: (form.doctorName || "").trim(),
      preferredDate: form.preferredDate.trim(),
      message: form.message.trim()
    };

    if (!trimmed.name) {
      setFormError("Please enter the patient or visitor full name before submitting.");
      nameInputRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      setFormError("Please provide a valid email address so our reception desk can respond.");
      return;
    }
    if (!trimmed.phone || trimmed.phone.replace(/\D/g, "").length < 7) {
      setFormError("Please provide a valid contact phone number.");
      return;
    }
    if (!trimmed.subject) {
      setFormError("Please specify a consultation subject or query.");
      return;
    }
    if (!trimmed.message || trimmed.message.length < 3) {
      setFormError("Please include your visit details or question.");
      return;
    }

    setIsSubmitting(true);
    setLaborStepIndex(0);

    try {
      // Transparent Labor Illusion steps run alongside real Express persistence
      const apiPromise = submitInquiry(trimmed);

      await new Promise((r) => window.setTimeout(r, 220));
      setLaborStepIndex(1);
      await new Promise((r) => window.setTimeout(r, 220));
      setLaborStepIndex(2);

      const savedReceipt = await apiPromise;
      await new Promise((r) => window.setTimeout(r, 200));

      if (savedReceipt.latencyMs) {
        onApiLatency?.(savedReceipt.latencyMs);
      }
      setReceipt(savedReceipt);
      setLookupInput(savedReceipt.reference);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to submit your inquiry right now.");
    } finally {
      setIsSubmitting(false);
      setLaborStepIndex(-1);
    }
  }

  async function handleLookupSubmit(event: FormEvent) {
    event.preventDefault();
    setLookupError("");
    setLookupResult(null);

    if (!lookupInput.trim()) {
      setLookupError("Please enter an inquiry reference code (e.g., RH-20261213-1234).");
      return;
    }

    setIsLookingUp(true);
    try {
      const [result] = await Promise.all([
        lookupInquiryStatus(lookupInput),
        new Promise((r) => window.setTimeout(r, 260))
      ]);
      if (result.latencyMs) onApiLatency?.(result.latencyMs);
      setLookupResult(result);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : "Reference not found.");
    } finally {
      setIsLookingUp(false);
    }
  }

  const channels = [
    {
      key: "emergency",
      label: "24×7 Emergency & Ambulance Desk",
      display: catalog.contacts.phones.emergency,
      href: catalog.contacts.phones.emergencyTel,
      copyValue: "+919324730004"
    },
    {
      key: "appointment",
      label: "Appointments Helpline",
      display: catalog.contacts.phones.appointment,
      href: catalog.contacts.phones.appointmentTel,
      copyValue: "+918591995446"
    },
    {
      key: "landline",
      label: "Hospital Reception Landlines",
      display: catalog.contacts.phones.landline,
      href: catalog.contacts.phones.landlineTel,
      copyValue: "02235130080"
    },
    {
      key: "info-email",
      label: "Primary Hospital Desk Email",
      display: catalog.contacts.emails.primary,
      href: `mailto:${catalog.contacts.emails.primary}`,
      copyValue: catalog.contacts.emails.primary
    },
    {
      key: "sec-email",
      label: "Direct Clinical Correspondence",
      display: catalog.contacts.emails.secondary,
      href: `mailto:${catalog.contacts.emails.secondary}`,
      copyValue: catalog.contacts.emails.secondary
    },
    {
      key: "address-short",
      label: "Chembur West Campus",
      display: catalog.contacts.address.formatted,
      href: catalog.contacts.maps.directionsUrl,
      copyValue: catalog.contacts.address.formatted
    }
  ];

  const selectedSpec = form.department
    ? catalog.specialities.find((s) => s.name === form.department)
    : undefined;
  const matchingDoctors = selectedSpec
    ? catalog.doctors.filter((d) => selectedSpec.doctorIds.includes(d.id))
    : catalog.doctors;

  return (
    <section id="contact" className="bg-paper border-b border-sage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Direct Hospital Directory */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                06 / Direct Patient Desk
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                Contact {hospital.shortName}
              </h2>
              <p className="text-sm sm:text-base text-slateink leading-relaxed">
                Send your consultation preference or patient query using the desk form to generate an
                instant trackable Reference ID, or call reception directly.
              </p>
            </div>

            <div className="bg-sage-wash border border-sage-border divide-y divide-sage-border">
              {channels.map((ch) => (
                <div key={ch.key} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slateink">
                      {ch.label}
                    </p>
                    <a
                      href={ch.href}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-1 block text-sm sm:text-base font-semibold text-ink hover:text-botanical break-words"
                    >
                      {ch.display}
                    </a>
                  </div>
                  <OriginButton
                    type="button"
                    rippleColor="rgba(45, 102, 44, 0.2)"
                    onClick={() => onCopy(ch.key, ch.copyValue)}
                    className="!w-auto shrink-0 text-xs font-medium text-botanical border border-sage-border bg-paper hover:border-botanical px-3 py-2 min-h-[40px]"
                  >
                    <MorphCopyIcon copied={copiedKey === ch.key} className="w-3.5 h-3.5 shrink-0" />
                    <span>{copiedKey === ch.key ? "Copied" : "Copy"}</span>
                  </OriginButton>
                </div>
              ))}
            </div>

            <div className="bg-pine text-paper border border-pine p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
                Online Appointment Portal
              </p>
              <p className="text-xs text-sage-mist leading-relaxed">
                Prefer instant digital registration? Connect via Driefcase Appointment Portal or
                message reception on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={catalog.contacts.portals.driefcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-sprout text-pine font-semibold text-xs px-4 py-2.5 min-h-[40px] hover:bg-paper transition-colors"
                >
                  <span>Driefcase Portal</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={catalog.contacts.phones.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-sprout/60 text-paper font-semibold text-xs px-4 py-2.5 min-h-[40px] hover:border-sprout transition-colors"
                >
                  <span>WhatsApp Desk</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry & Reference Studio */}
          <div className="lg:col-span-7 min-w-0">
            <div
              className={`inquiry-card relative bg-sage-wash border border-sage-border p-5 sm:p-8 lg:p-10 overflow-hidden ${
                highlighted ? "is-highlighted" : ""
              }`}
            >
              {/* Anti-Change-Blindness Sweep Banner */}
              {syncPulseKey > 0 && highlighted && (
                <span
                  key={`sync-${syncPulseKey}`}
                  aria-hidden="true"
                  className="change-sweep-bar absolute top-0 left-0 right-0 h-[4px] bg-cobalt"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-sage-border">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      {studioTab === "compose"
                        ? "Consultation & Patient Query"
                        : "Track Inquiry Reference"}
                    </h3>
                    {highlighted && studioTab === "compose" && (
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-cobalt text-paper px-2 py-0.5">
                        Pathway Synced
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slateink mt-1">
                    {studioTab === "compose"
                      ? "Logs your request with an instant RH Reference Code for reception."
                      : "Check status using the RH Reference ID issued after submission."}
                  </p>
                </div>

                <SpringGliderTabs<"compose" | "lookup">
                  options={[
                    { id: "compose", label: "New Inquiry" },
                    { id: "lookup", label: "Track Reference" }
                  ]}
                  value={studioTab}
                  onChange={setStudioTab}
                  ariaLabel="Patient Desk Mode"
                  size="sm"
                />
              </div>

              {studioTab === "lookup" ? (
                <div className="space-y-5">
                  <form onSubmit={handleLookupSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={lookupInput}
                      onChange={(e) => setLookupInput(e.target.value)}
                      placeholder="Enter Reference ID (e.g. RH-20261213-1234)"
                      aria-label="Inquiry Reference ID"
                      className="form-input flex-1 bg-paper border border-sage-border px-4 py-3 text-sm font-mono text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt min-h-[48px]"
                    />
                    <OriginButton
                      type="submit"
                      disabled={isLookingUp}
                      className="!w-full sm:!w-auto bg-botanical hover:bg-pine disabled:opacity-60 text-paper text-sm font-semibold px-6 py-3 min-h-[48px] shrink-0"
                    >
                      <span>{isLookingUp ? "Checking..." : "Check Status"}</span>
                    </OriginButton>
                  </form>

                  {/* Skeleton Screen while looking up reference */}
                  {isLookingUp && (
                    <div className="bg-paper border border-sage-border p-5 space-y-3" aria-label="Loading reference status">
                      <div className="flex items-center justify-between border-b border-sage-border pb-3">
                        <SkeletonBlock className="h-5 w-44" />
                        <SkeletonBlock className="h-6 w-28" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <SkeletonBlock className="h-16 w-full" />
                        <SkeletonBlock className="h-16 w-full" />
                      </div>
                    </div>
                  )}

                  {lookupError && !isLookingUp && (
                    <div
                      role="alert"
                      className="bg-paper border-l-4 border-crimson px-4 py-3 text-sm text-crimson font-medium"
                    >
                      {lookupError}
                    </div>
                  )}

                  {lookupResult && !isLookingUp && (
                    <div
                      className="bg-paper border border-botanical p-5 space-y-3"
                      aria-live="polite"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage-border pb-2.5">
                        <span className="font-mono text-sm font-semibold text-ink">
                          {lookupResult.reference}
                        </span>
                        <span className="font-mono text-xs uppercase bg-sage-wash border border-botanical px-2.5 py-1 text-botanical font-semibold">
                          Status: {lookupResult.status}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="bg-sage-wash border border-sage-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-slateink">Subject</dt>
                          <dd className="mt-1 font-medium text-ink">{lookupResult.subject}</dd>
                        </div>
                        <div className="bg-sage-wash border border-sage-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-slateink">
                            Preferred Date
                          </dt>
                          <dd className="mt-1 font-medium text-ink">{lookupResult.preferredDate}</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              ) : receipt ? (
                /* PEAK-END RULE + EXAGGERATION STAMP + ROLLING REFERENCE ID RECEIPT */
                <div className="space-y-6" aria-live="polite">
                  <div className="bg-paper border-2 border-botanical p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-border pb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="stamp-exaggerate inline-block font-mono text-[11px] uppercase tracking-widest bg-pine text-sprout font-bold px-2.5 py-1 border border-botanical"
                        >
                          Recorded
                        </span>
                        <span className="font-serif text-xl font-semibold text-ink">
                          Patient Desk Confirmation
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs bg-sage-wash border border-botanical px-2.5 py-1 text-botanical font-semibold">
                          REF: <RollingNumber value={receipt.reference} triggerOnView={false} />
                        </span>
                        {receipt.latencyMs !== undefined && (
                          <span className="font-mono text-[10px] bg-sage-wash border border-sage-border px-2 py-1 text-cobalt">
                            {receipt.latencyMs}ms
                          </span>
                        )}
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="bg-sage-wash border border-sage-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slateink">
                          Patient / Visitor
                        </dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          {receipt.inquiry.name}
                        </dd>
                      </div>
                      <div className="bg-sage-wash border border-sage-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slateink">
                          Phone
                        </dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          {receipt.inquiry.phone}
                        </dd>
                      </div>
                      <div className="bg-sage-wash border border-sage-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slateink">
                          Care Pathway
                        </dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          {receipt.inquiry.visitType}
                        </dd>
                      </div>
                      <div className="bg-sage-wash border border-sage-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slateink">
                          Preferred Date
                        </dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          {receipt.inquiry.preferredDate}
                        </dd>
                      </div>
                      <div className="bg-sage-wash border border-sage-border p-3 min-w-0 sm:col-span-2">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slateink">
                          Subject &amp; Notes
                        </dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          {receipt.inquiry.department ? `[${receipt.inquiry.department}] ` : ""}
                          {receipt.inquiry.doctorName ? `${receipt.inquiry.doctorName} · ` : ""}
                          {receipt.inquiry.subject} &mdash; {receipt.inquiry.message}
                        </dd>
                      </div>
                    </dl>

                    <p className="text-xs text-slateink pt-2 border-t border-sage-border">
                      Reference <span className="font-mono text-ink font-semibold">{receipt.reference}</span>{" "}
                      saved. For urgent coordination, call{" "}
                      <a
                        href={hospital.contact.mobileHref}
                        className="text-botanical font-semibold hover:underline"
                      >
                        {hospital.contact.mobile}
                      </a>{" "}
                      directly.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <OriginAnchor
                      href={receipt.mailtoHref}
                      className="bg-botanical hover:bg-pine text-paper text-sm font-semibold px-6 py-3.5 min-h-[48px]"
                    >
                      <span>Send via Email App</span>
                    </OriginAnchor>
                    <OriginButton
                      type="button"
                      rippleColor="rgba(45, 102, 44, 0.22)"
                      onClick={() => onCopy("summary", receipt.summaryText)}
                      className="!w-auto bg-paper hover:bg-sage-mist text-ink border border-botanical text-sm font-semibold px-5 py-3.5 min-h-[48px]"
                    >
                      <MorphCopyIcon copied={copiedKey === "summary"} className="w-4 h-4 text-botanical" />
                      <span>{copiedKey === "summary" ? "Summary Copied" : "Copy Summary"}</span>
                    </OriginButton>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setForm(EMPTY_FORM);
                      }}
                      className="bg-paper hover:bg-sage-mist text-slateink border border-sage-border text-sm font-medium px-5 py-3.5 min-h-[48px] squash-press"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Patient / Visitor Name <span className="text-crimson">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="patient-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Enter full name"
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt min-h-[46px]"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Email Address <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="patient-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="name@example.com"
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt min-h-[46px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Phone Number <span className="text-crimson">*</span>
                      </label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt min-h-[46px]"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="visit-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-slateink mb-2"
                      >
                        Preferred Date (Optional)
                      </label>
                      <input
                        id="visit-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => updateField("preferredDate", e.target.value)}
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[46px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="patient-department"
                        className="block text-xs font-semibold uppercase tracking-wider text-slateink mb-2"
                      >
                        Clinical Department
                      </label>
                      <select
                        id="patient-department"
                        name="department"
                        value={form.department || ""}
                        onChange={(e) => {
                          updateField("department", e.target.value);
                          if (form.doctorName) updateField("doctorName", "");
                        }}
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[46px]"
                      >
                        <option value="">Any Speciality / General Desk</option>
                        {catalog.specialities.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="patient-doctor"
                        className="block text-xs font-semibold uppercase tracking-wider text-slateink mb-2"
                      >
                        Preferred Specialist Doctor
                      </label>
                      <select
                        id="patient-doctor"
                        name="doctorName"
                        value={form.doctorName || ""}
                        onChange={(e) => updateField("doctorName", e.target.value)}
                        className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[46px]"
                      >
                        <option value="">First Available Specialist</option>
                        {(matchingDoctors.length > 0 ? matchingDoctors : catalog.doctors).map(
                          (doc) => (
                            <option key={doc.id} value={doc.name}>
                              {doc.name} ({doc.department})
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="patient-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                    >
                      Subject / Care Pathway <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="patient-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                      placeholder="e.g., OPD Consultation / Follow-Up Desk"
                      className={`form-input w-full bg-paper border px-4 py-3 text-sm text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt min-h-[46px] transition-colors ${
                        highlighted ? "border-cobalt bg-sage-mist/40" : "border-sage-border"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                    >
                      Consultation Details <span className="text-crimson">*</span>
                    </label>
                    <textarea
                      id="patient-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Share preferred timing, symptoms or department query, or callback preference..."
                      className="form-input w-full bg-paper border border-sage-border px-4 py-3 text-sm text-ink placeholder:text-slateink/60 focus:outline-none focus:border-cobalt resize-y"
                    />
                  </div>

                  {/* Transparent 3-Step Labor Illusion Progress Indicator during Submission */}
                  {isSubmitting && laborStepIndex >= 0 && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="bg-paper border border-cobalt p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-cobalt font-semibold">
                        <span>PROCESSING PATIENT INQUIRY</span>
                        <span>STEP 0{laborStepIndex + 1} / 03</span>
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {LABOR_STEPS.map((label, idx) => (
                          <li
                            key={label}
                            className={`flex items-center gap-2 font-mono ${
                              idx < laborStepIndex
                                ? "text-botanical font-semibold"
                                : idx === laborStepIndex
                                ? "text-cobalt font-semibold"
                                : "text-slateink/60"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 inline-block ${
                                idx < laborStepIndex
                                  ? "bg-botanical"
                                  : idx === laborStepIndex
                                  ? "bg-cobalt"
                                  : "bg-sage-border"
                              }`}
                            />
                            <span>{label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="bg-paper border-l-4 border-crimson px-4 py-3 text-sm text-crimson font-medium"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slateink">
                      Generates Reference ID &amp; routes for{" "}
                      <span className="font-mono text-ink">{hospital.contact.email}</span>.
                    </p>
                    <OriginButton
                      type="submit"
                      disabled={isSubmitting}
                      className="!w-full sm:!w-auto bg-botanical hover:bg-pine disabled:opacity-60 text-paper font-semibold text-sm px-8 py-4 min-h-[50px] shrink-0"
                    >
                      <span>{isSubmitting ? "Recording..." : "Submit Patient Inquiry"}</span>
                    </OriginButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
