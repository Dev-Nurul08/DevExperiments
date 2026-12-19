import { type FormEvent, useEffect, useRef, useState } from "react";
import { lookupInquiryStatus, submitInquiry } from "../api/hospitalApi";
import type {
  HospitalProfile,
  InquiryFormValues,
  InquiryLookupResult,
  InquiryReceipt
} from "../types/hospital";
import { MorphCopyIcon } from "./Icons";
import { OriginButton, RollingNumber, SkeletonBlock, SpringGliderTabs } from "./MotionPrimitives";

interface ContactSectionProps {
  hospital: HospitalProfile;
  selectedSubject: string;
  selectedVisitType: string;
  selectedWindow: string;
  selectedCallerRole: string;
  selectedMessageNote: string;
  selectionCounter: number;
  copiedKey: string | null;
  onCopy: (key: string, value: string, label?: string) => void;
}

const EMPTY_FORM: InquiryFormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  visitType: "General Inquiry",
  preferredWindow: "Confirm Available Hours",
  callerRole: "Patient",
  preferredDate: "",
  message: ""
};

const SUBMIT_STEPS = [
  "Validating contact details...",
  "Recording inquiry at Nanded desk...",
  "Issuing trackable RBH reference..."
];

export function ContactSection({
  hospital,
  selectedSubject,
  selectedVisitType,
  selectedWindow,
  selectedCallerRole,
  selectedMessageNote,
  selectionCounter,
  copiedKey,
  onCopy
}: ContactSectionProps) {
  const [studioTab, setStudioTab] = useState<"compose" | "lookup">("compose");
  const [form, setForm] = useState<InquiryFormValues>(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStepIdx, setSubmitStepIdx] = useState(0);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const [highlighted, setHighlighted] = useState(false);

  const [lookupInput, setLookupInput] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState<InquiryLookupResult | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const todayIso = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (selectionCounter === 0 || !selectedSubject) return;
    setStudioTab("compose");
    setReceipt(null);
    setFormError("");
    setForm((prev) => ({
      ...prev,
      subject: selectedSubject,
      visitType: selectedVisitType || prev.visitType,
      preferredWindow: selectedWindow || prev.preferredWindow,
      callerRole: selectedCallerRole || prev.callerRole,
      message: selectedMessageNote || prev.message
    }));
    setHighlighted(true);

    const highlightTimer = window.setTimeout(() => setHighlighted(false), 2200);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);

    return () => {
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);
    };
  }, [
    selectedSubject,
    selectedVisitType,
    selectedWindow,
    selectedCallerRole,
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
      visitType: form.visitType.trim() || "General Inquiry",
      preferredWindow: form.preferredWindow.trim() || "Confirm Available Hours",
      callerRole: form.callerRole.trim() || "Patient",
      preferredDate: form.preferredDate.trim(),
      message: form.message.trim()
    };

    if (!trimmed.name) {
      setFormError("Please enter the patient or caller full name.");
      nameInputRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      setFormError("Please enter a valid email address so reception can reply.");
      return;
    }
    if (!trimmed.phone || trimmed.phone.replace(/\D/g, "").length < 7) {
      setFormError("Please provide a valid contact phone number.");
      return;
    }
    if (!trimmed.subject) {
      setFormError("Please enter a subject for your inquiry.");
      return;
    }
    if (!trimmed.message || trimmed.message.length < 3) {
      setFormError("Please enter your question or visit requirement.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStepIdx(0);
    const stepTimer1 = window.setTimeout(() => setSubmitStepIdx(1), 160);
    const stepTimer2 = window.setTimeout(() => setSubmitStepIdx(2), 340);

    try {
      const savedReceipt = await submitInquiry(trimmed);
      setReceipt(savedReceipt);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to submit your inquiry right now.");
    } finally {
      window.clearTimeout(stepTimer1);
      window.clearTimeout(stepTimer2);
      setIsSubmitting(false);
    }
  }

  async function handleLookupSubmit(event: FormEvent) {
    event.preventDefault();
    setLookupError("");
    setLookupResult(null);

    if (!lookupInput.trim()) {
      setLookupError("Please enter an inquiry reference ID (e.g., RBH-20261218-1234).");
      return;
    }

    setIsLookingUp(true);
    try {
      const result = await lookupInquiryStatus(lookupInput);
      setLookupResult(result);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : "Reference not found.");
    } finally {
      setIsLookingUp(false);
    }
  }

  const channels = [
    {
      key: "mobile",
      label: "Direct Mobile Helpline",
      display: hospital.contact.mobile,
      href: hospital.contact.mobileHref,
      copyValue: hospital.contact.mobileRaw
    },
    {
      key: "email",
      label: "Official Email Desk",
      display: hospital.contact.email,
      href: hospital.contact.emailHref,
      copyValue: hospital.contact.email
    },
    {
      key: "facebook",
      label: "Verified Facebook Page",
      display: "facebook.com/112778814735146",
      href: hospital.socials.facebook,
      copyValue: hospital.socials.facebook,
      external: true
    },
    {
      key: "address-ch",
      label: "Samratnagar Address",
      display: hospital.address.short,
      href: hospital.mapLinks.googleSearch,
      copyValue: hospital.address.full,
      external: true
    }
  ];

  return (
    <section id="contact" className="bg-paper border-b border-crest-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Direct Channels Directory */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
                06 / Direct Reception Desk
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                Contact Rainbow Hospital
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Call our Samratnagar helpline directly or submit an inquiry here to receive an
                instant trackable Reference ID.
              </p>
            </div>

            <div className="bg-blush border border-crest-border divide-y divide-crest-border">
              {channels.map((ch) => (
                <div key={ch.key} className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{ch.label}</p>
                    <a
                      href={ch.href}
                      target={ch.external ? "_blank" : undefined}
                      rel={ch.external ? "noopener noreferrer" : undefined}
                      className={`mt-1 block text-sm sm:text-base font-semibold text-ink hover:text-plum ${
                        ch.key === "email" || ch.key === "facebook" ? "break-all" : "break-words"
                      }`}
                    >
                      {ch.display}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(ch.key, ch.copyValue, ch.label)}
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-plum border border-crest-border bg-white hover:border-plum px-3 py-2 transition-colors min-h-[38px]"
                  >
                    <MorphCopyIcon copied={copiedKey === ch.key} className="w-3.5 h-3.5" />
                    <span>{copiedKey === ch.key ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Patient Inquiry & Track Reference Studio */}
          <div className="lg:col-span-7 min-w-0">
            <div
              className={`inquiry-card relative bg-white border border-crest-border p-5 sm:p-8 lg:p-10 ${
                highlighted ? "is-highlighted" : ""
              }`}
            >
              {highlighted && (
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] bg-teal-care change-sweep-bar"
                  aria-hidden="true"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-crest-border">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      {studioTab === "compose" ? "Patient & Visit Inquiry" : "Check Inquiry Reference"}
                    </h3>
                    {highlighted && (
                      <span className="stamp-exaggerate font-mono text-[10px] uppercase tracking-wider bg-teal-care text-paper px-2.5 py-0.5 font-semibold">
                        Pathway Synced
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted">
                    {studioTab === "compose"
                      ? "Saved to our Nanded reception desk with an instant RBH Reference ID."
                      : "Enter the RBH reference code generated when you submitted your query."}
                  </p>
                </div>

                <SpringGliderTabs
                  items={[
                    { id: "compose", label: "New Inquiry" },
                    { id: "lookup", label: "Track Reference" }
                  ]}
                  activeId={studioTab}
                  onChange={(id) => setStudioTab(id as "compose" | "lookup")}
                  ariaLabel="Reception Desk Mode"
                />
              </div>

              {studioTab === "lookup" ? (
                <div className="space-y-5">
                  <form onSubmit={handleLookupSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={lookupInput}
                      onChange={(e) => setLookupInput(e.target.value)}
                      placeholder="Enter Reference ID (e.g. RBH-20261218-1234)"
                      aria-label="Inquiry Reference ID"
                      className="form-input flex-1 bg-paper border border-crest-border px-4 py-3 text-sm font-mono text-ink placeholder:text-muted/65 focus:border-plum min-h-[48px]"
                    />
                    <OriginButton
                      type="submit"
                      disabled={isLookingUp}
                      className="bg-plum hover:bg-plum-dark disabled:opacity-60 text-paper text-sm font-semibold px-6 py-3 min-h-[48px] shrink-0"
                    >
                      {isLookingUp ? "Checking..." : "Check Status"}
                    </OriginButton>
                  </form>

                  {isLookingUp && (
                    <div className="bg-blush border border-crest-border p-5 space-y-3" aria-hidden="true">
                      <SkeletonBlock className="h-5 w-48" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <SkeletonBlock className="h-16 w-full" />
                        <SkeletonBlock className="h-16 w-full" />
                      </div>
                    </div>
                  )}

                  {lookupError && (
                    <div
                      role="alert"
                      className="bg-blush border-l-4 border-coral px-4 py-3 text-sm text-coral font-semibold"
                    >
                      {lookupError}
                    </div>
                  )}

                  {lookupResult && (
                    <div
                      className="bg-blush border border-plum p-5 space-y-3 stamp-exaggerate"
                      aria-live="polite"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-crest-border pb-2.5">
                        <span className="font-mono text-sm font-bold text-ink">{lookupResult.reference}</span>
                        <span className="font-mono text-xs uppercase bg-white border border-teal-care px-2.5 py-1 text-teal-care font-semibold">
                          Status: {lookupResult.status}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="bg-white border border-crest-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-muted">Subject</dt>
                          <dd className="mt-1 font-semibold text-ink">{lookupResult.subject}</dd>
                        </div>
                        <div className="bg-white border border-crest-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-muted">Care Pathway</dt>
                          <dd className="mt-1 font-semibold text-ink">{lookupResult.visitType}</dd>
                        </div>
                        <div className="bg-white border border-crest-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-muted">Preferred Window</dt>
                          <dd className="mt-1 font-semibold text-ink">{lookupResult.preferredWindow}</dd>
                        </div>
                        <div className="bg-white border border-crest-border p-3">
                          <dt className="font-mono text-[11px] uppercase text-muted">Preferred Date</dt>
                          <dd className="mt-1 font-semibold text-ink">{lookupResult.visitDateLabel}</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              ) : receipt ? (
                <div className="space-y-6" aria-live="polite">
                  <div className="bg-blush border-2 border-plum p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-crest-border pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="stamp-exaggerate inline-flex items-center bg-teal-care text-paper font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 font-bold">
                          RECORDED
                        </span>
                        <span className="font-serif text-xl font-bold text-ink">
                          Hospital Inquiry Logged
                        </span>
                      </div>
                      <span className="font-mono text-xs bg-white border border-plum px-3 py-1 text-plum font-bold">
                        REF: <RollingNumber value={receipt.reference} triggerOnView={false} />
                      </span>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="bg-white border border-crest-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Caller / Patient</dt>
                        <dd className="mt-1 text-ink font-semibold break-words">
                          {receipt.inquiry.name} ({receipt.inquiry.callerRole})
                        </dd>
                      </div>
                      <div className="bg-white border border-crest-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Phone</dt>
                        <dd className="mt-1 text-ink font-semibold break-words">{receipt.inquiry.phone}</dd>
                      </div>
                      <div className="bg-white border border-crest-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Care Pathway</dt>
                        <dd className="mt-1 text-ink font-semibold break-words">{receipt.inquiry.visitType}</dd>
                      </div>
                      <div className="bg-white border border-crest-border p-3 min-w-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Timing &amp; Date</dt>
                        <dd className="mt-1 text-ink font-semibold break-words">
                          {receipt.inquiry.preferredWindow} · {receipt.inquiry.visitDateLabel}
                        </dd>
                      </div>
                      <div className="bg-white border border-crest-border p-3 min-w-0 sm:col-span-2">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Subject &amp; Note</dt>
                        <dd className="mt-1 text-ink font-medium break-words">
                          <strong>{receipt.inquiry.subject}:</strong> {receipt.inquiry.message}
                        </dd>
                      </div>
                    </dl>

                    <p className="text-xs text-muted pt-2 border-t border-crest-border">
                      Save reference <span className="font-mono text-ink font-semibold">{receipt.reference}</span>{" "}
                      or call{" "}
                      <a href={hospital.contact.mobileHref} className="text-plum font-semibold hover:underline">
                        {hospital.contact.mobile}
                      </a>{" "}
                      for urgent guidance.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={receipt.mailtoHref}
                      className="inline-flex items-center justify-center gap-2 bg-plum hover:bg-plum-dark text-paper text-sm font-semibold px-6 py-3.5 min-h-[48px] transition-colors"
                    >
                      <span>Send via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy("summary", receipt.summaryText, "Inquiry summary")}
                      className="inline-flex items-center justify-center gap-2 bg-blush hover:bg-paper text-ink border border-plum text-sm font-semibold px-5 py-3.5 min-h-[48px] transition-colors"
                    >
                      {copiedKey === "summary" ? "Summary Copied" : "Copy Summary"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupInput(receipt.reference);
                        setStudioTab("lookup");
                      }}
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blush text-plum border border-crest-border text-sm font-semibold px-5 py-3.5 min-h-[48px] transition-colors"
                    >
                      Verify in Tracker
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setForm(EMPTY_FORM);
                      }}
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-paper text-muted border border-crest-border text-sm font-medium px-5 py-3.5 min-h-[48px] transition-colors"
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
                        Patient / Caller Name <span className="text-coral">*</span>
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
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-plum min-h-[48px]"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Mobile Number <span className="text-coral">*</span>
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
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-plum min-h-[48px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Email Address <span className="text-coral">*</span>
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
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-plum min-h-[48px]"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="patient-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
                      >
                        Preferred Visit Date (Optional)
                      </label>
                      <input
                        id="patient-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => updateField("preferredDate", e.target.value)}
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink focus:border-plum min-h-[48px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="min-w-0">
                      <label
                        htmlFor="visit-pathway"
                        className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
                      >
                        Care Pathway
                      </label>
                      <select
                        id="visit-pathway"
                        name="visitType"
                        value={form.visitType}
                        onChange={(e) => updateField("visitType", e.target.value)}
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink focus:border-plum min-h-[48px]"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Consultation & Timings">Consultation &amp; Timings</option>
                        <option value="Family Care Desk">Family Care Desk</option>
                        <option value="Patient Assistance">Patient Assistance</option>
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="inquiry-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                      >
                        Subject <span className="text-coral">*</span>
                      </label>
                      <input
                        id="inquiry-subject"
                        name="subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => updateField("subject", e.target.value)}
                        placeholder="e.g., Consultation Timings / Family Care"
                        className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-plum min-h-[48px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink mb-2"
                    >
                      Inquiry Details <span className="text-coral">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder="Share your consultation timing question, family care needs, or preferred callback slot..."
                      className="form-input w-full bg-paper border border-crest-border px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-plum resize-y"
                    />
                  </div>

                  {isSubmitting && (
                    <div
                      className="bg-blush border border-plum px-4 py-3 text-xs font-mono text-plum flex items-center justify-between gap-2"
                      aria-live="polite"
                    >
                      <span>{SUBMIT_STEPS[submitStepIdx]}</span>
                      <span>Step {submitStepIdx + 1}/3</span>
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="bg-blush border-l-4 border-coral px-4 py-3 text-sm text-coral font-semibold"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-muted">
                      Logged with an RBH Reference ID for{" "}
                      <span className="font-mono text-ink">{hospital.contact.email}</span>.
                    </p>
                    <OriginButton
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-plum hover:bg-plum-dark disabled:opacity-60 text-paper font-semibold text-sm px-8 py-3.5 min-h-[50px] shrink-0"
                    >
                      {isSubmitting ? "Recording..." : "Submit Inquiry"}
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
