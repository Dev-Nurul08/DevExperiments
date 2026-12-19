import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Copy,
  FileSearch,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PARENT_FAQS } from '../data/fallbackSchoolData';
import { useClipboard } from '../hooks/useClipboard';
import type {
  AgeGroup,
  CarePreference,
  ContactMode,
  InquiryDraft,
  ProgramTrack,
  PublicInquirySummary,
  SchoolProfile,
} from '../types/school';

interface FaqEnquirySectionProps {
  profile: SchoolProfile;
  draft: InquiryDraft;
  highlightToken: number;
}

const AGE_GROUPS: AgeGroup[] = [
  '1.5 - 2.5 yrs',
  '2.5 - 3.5 yrs',
  '3.5 - 4.5 yrs',
  '4.5 - 6 yrs',
  'Day Care Enquiry',
];

const PROGRAM_TRACKS: ProgramTrack[] = [
  'Playgroup',
  'Nursery',
  'Junior KG (LKG)',
  'Senior KG (UKG)',
  'Day Care Support',
];

const CARE_OPTIONS: CarePreference[] = [
  'Morning Preschool',
  'Preschool + Day Care',
  'Campus Visit & Counselling',
];

const CONTACT_MODES: ContactMode[] = [
  'In-Person Campus Tour',
  'Phone Callback',
  'Email Details',
];

export function FaqEnquirySection({ profile, draft, highlightToken }: FaqEnquirySectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [activeFormTab, setActiveFormTab] = useState<'submit' | 'track'>('submit');

  // Form states
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [childAgeGroup, setChildAgeGroup] = useState<AgeGroup>(draft.childAgeGroup);
  const [programTrack, setProgramTrack] = useState<ProgramTrack>(draft.programTrack);
  const [carePreference, setCarePreference] = useState<CarePreference>(draft.carePreference);
  const [contactMode, setContactMode] = useState<ContactMode>(draft.contactMode);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<PublicInquirySummary | null>(null);
  const [flashHighlight, setFlashHighlight] = useState(false);

  // Reference tracker state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<PublicInquirySummary | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const { copiedKey, copyText } = useClipboard();

  useEffect(() => {
    setProgramTrack(draft.programTrack);
    setCarePreference(draft.carePreference);
    setContactMode(draft.contactMode);
    setChildAgeGroup(draft.childAgeGroup);
  }, [draft]);

  useEffect(() => {
    if (highlightToken === 0) return;
    setActiveFormTab('submit');
    setSubmittedSummary(null);
    setFlashHighlight(true);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
    const flashTimer = window.setTimeout(() => {
      setFlashHighlight(false);
    }, 1200);
    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(flashTimer);
    };
  }, [highlightToken]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName,
          phone,
          email,
          childAgeGroup,
          programTrack,
          carePreference,
          contactMode,
          message,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        inquiry?: PublicInquirySummary;
      };

      if (!response.ok || !data.ok || !data.inquiry) {
        setFormError(data.error ?? 'Unable to submit enquiry. Please check your entries.');
        return;
      }

      setSubmittedSummary(data.inquiry);
      setLookupCode(data.inquiry.refId);
      setParentName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setFormError(
        `Could not reach the enquiry server right now. Please call ${profile.mobileDisplay} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);

    const trimmed = lookupCode.trim().toUpperCase();
    if (!trimmed) {
      setLookupError('Enter your Reference ID (for example: SKZ-2026-XXXXX).');
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(`/api/inquiries/${encodeURIComponent(trimmed)}`);
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        inquiry?: PublicInquirySummary;
      };
      if (!res.ok || !data.ok || !data.inquiry) {
        setLookupError(data.error ?? 'Reference ID not found.');
        return;
      }
      setLookupResult(data.inquiry);
    } catch {
      setLookupError('Unable to check Reference ID right now. Please try again.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <section id="enquiry" className="bg-surface border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Parent FAQ Accordion */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <div className="font-technical text-xs uppercase tracking-widest text-brand font-semibold">
                05 / Parent FAQs &amp; Admission Desk
              </div>
              <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-ink leading-tight">
                Common Parent Questions
              </h2>
              <p className="text-sm text-ink-muted">
                Clear answers grounded in verified campus information before you call or visit.
              </p>
            </div>

            <div className="border border-border-strong bg-card divide-y divide-border">
              {PARENT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-4 text-left flex items-start justify-between gap-3 hover:bg-surface transition-colors"
                    >
                      <span className="font-semibold text-sm text-ink leading-snug">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-brand shrink-0 mt-0.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-ink-muted leading-relaxed bg-canvas border-t border-border pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Working Direct Inquiry Form + Reference ID Tracker */}
          <div className="lg:col-span-7">
            <div
              className={`bg-card border-2 border-brand-deep shadow-offset-deep transition-all ${
                flashHighlight ? 'enquiry-highlight-flash' : ''
              }`}
            >
              {/* Tab Switcher: Submit vs Track */}
              <div
                className="grid grid-cols-2 border-b border-border bg-surface text-xs sm:text-sm font-technical font-semibold"
                role="tablist"
                aria-label="Enquiry form modes"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFormTab === 'submit'}
                  onClick={() => setActiveFormTab('submit')}
                  className={`py-3.5 px-4 flex items-center justify-center gap-2 border-r border-border transition-colors ${
                    activeFormTab === 'submit'
                      ? 'bg-card text-brand-deep border-b-2 border-b-brand'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Direct Enquiry</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFormTab === 'track'}
                  onClick={() => setActiveFormTab('track')}
                  className={`py-3.5 px-3 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                    activeFormTab === 'track'
                      ? 'bg-card text-brand-deep border-b-2 border-b-brand'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <FileSearch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Track Reference</span>
                </button>
              </div>

              {activeFormTab === 'submit' ? (
                submittedSummary ? (
                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-track-daycare shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <div className="font-technical text-xs uppercase text-track-daycare font-semibold">
                          Enquiry Recorded
                        </div>
                        <h3 className="font-editorial font-bold text-2xl text-ink mt-0.5">
                          Thank You! Your Request Is Registered
                        </h3>
                      </div>
                    </div>

                    <div className="bg-sun-tint border border-sun p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-technical text-[11px] uppercase text-ink-muted">
                          Trackable Reference ID
                        </div>
                        <div className="font-technical text-xl font-bold text-brand-deep mt-0.5">
                          {submittedSummary.refId}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText('refId', submittedSummary.refId)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-card border border-border-strong text-xs font-technical font-semibold text-ink hover:bg-surface"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedKey === 'refId' ? 'Copied ID' : 'Copy ID'}</span>
                      </button>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="bg-surface border border-border p-3">
                        <dt className="font-technical uppercase text-ink-subtle">Program Track</dt>
                        <dd className="font-semibold text-ink mt-1">{submittedSummary.programTrack}</dd>
                      </div>
                      <div className="bg-surface border border-border p-3">
                        <dt className="font-technical uppercase text-ink-subtle">Care Preference</dt>
                        <dd className="font-semibold text-ink mt-1">{submittedSummary.carePreference}</dd>
                      </div>
                      <div className="bg-surface border border-border p-3">
                        <dt className="font-technical uppercase text-ink-subtle">Follow-Up Mode</dt>
                        <dd className="font-semibold text-ink mt-1">{submittedSummary.contactMode}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="px-4 py-2 bg-surface border border-border-strong text-xs font-semibold text-ink hover:bg-canvas"
                      >
                        Submit Another Enquiry
                      </button>
                      <a
                        href={`tel:${profile.mobileRaw}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand text-canvas text-xs font-technical font-semibold hover:bg-brand-deep"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {profile.mobileDisplay}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="bg-sun-tint border border-sun-burnt px-4 py-3 text-xs sm:text-sm text-ink flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 text-sun-burnt shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="parentName"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Parent / Guardian Name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="parentName"
                          name="parentName"
                          type="text"
                          required
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          placeholder="e.g., Priya Deshmukh"
                          className="w-full px-3.5 py-2.5 bg-canvas border border-border-strong text-sm text-ink placeholder:text-ink-subtle focus:border-brand"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full px-3.5 py-2.5 bg-canvas border border-border-strong text-sm font-technical text-ink placeholder:text-ink-subtle focus:border-brand"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className="w-full px-3.5 py-2.5 bg-canvas border border-border-strong text-sm text-ink placeholder:text-ink-subtle focus:border-brand"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="childAgeGroup"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Child Age Group *
                        </label>
                        <select
                          id="childAgeGroup"
                          name="childAgeGroup"
                          value={childAgeGroup}
                          onChange={(e) => setChildAgeGroup(e.target.value as AgeGroup)}
                          className="w-full px-3.5 py-2.5 bg-canvas border border-border-strong text-sm text-ink focus:border-brand"
                        >
                          {AGE_GROUPS.map((age) => (
                            <option key={age} value={age}>
                              {age}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="programTrack"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Program Track
                        </label>
                        <select
                          id="programTrack"
                          name="programTrack"
                          value={programTrack}
                          onChange={(e) => setProgramTrack(e.target.value as ProgramTrack)}
                          className="w-full px-3 py-2.5 bg-surface border border-border-strong text-xs sm:text-sm font-medium text-ink focus:border-brand"
                        >
                          {PROGRAM_TRACKS.map((track) => (
                            <option key={track} value={track}>
                              {track}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="carePreference"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Care Schedule
                        </label>
                        <select
                          id="carePreference"
                          name="carePreference"
                          value={carePreference}
                          onChange={(e) => setCarePreference(e.target.value as CarePreference)}
                          className="w-full px-3 py-2.5 bg-surface border border-border-strong text-xs sm:text-sm font-medium text-ink focus:border-brand"
                        >
                          {CARE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contactMode"
                          className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                        >
                          Follow-Up Mode
                        </label>
                        <select
                          id="contactMode"
                          name="contactMode"
                          value={contactMode}
                          onChange={(e) => setContactMode(e.target.value as ContactMode)}
                          className="w-full px-3 py-2.5 bg-surface border border-border-strong text-xs sm:text-sm font-medium text-ink focus:border-brand"
                        >
                          {CONTACT_MODES.map((mode) => (
                            <option key={mode} value={mode}>
                              {mode}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-technical text-xs uppercase text-ink-muted mb-1.5"
                      >
                        Preferred Visit Timing or Questions (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask about morning batch timings, fee structure, or preferred date to visit Borhadewadi campus..."
                        className="w-full px-3.5 py-2.5 bg-canvas border border-border-strong text-sm text-ink placeholder:text-ink-subtle focus:border-brand"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-ink-subtle">
                        Generates an instant Reference ID. Details stay private to the campus office.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand text-canvas text-sm font-semibold border border-brand-deep shadow-offset-sun hover:bg-brand-deep disabled:opacity-60 transition-colors shrink-0"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                      </button>
                    </div>
                  </form>
                )
              ) : (
                <div className="p-5 sm:p-7 space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-editorial font-bold text-xl text-ink">
                      Verify Enquiry Receipt Status
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted">
                      Enter your generated Reference ID to confirm your enquiry is queued. Personal contact details
                      are never displayed publicly.
                    </p>
                  </div>

                  <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={lookupCode}
                      onChange={(e) => setLookupCode(e.target.value)}
                      placeholder="Enter Reference ID (e.g., SKZ-2026-XXXXX)"
                      aria-label="Enquiry Reference ID"
                      className="flex-1 px-3.5 py-2.5 bg-canvas border border-border-strong font-technical text-sm uppercase text-ink placeholder:normal-case placeholder:text-ink-subtle"
                    />
                    <button
                      type="submit"
                      disabled={lookupLoading}
                      className="px-5 py-2.5 bg-brand text-canvas text-sm font-semibold border border-brand-deep hover:bg-brand-deep disabled:opacity-60 transition-colors"
                    >
                      {lookupLoading ? 'Checking...' : 'Check Status'}
                    </button>
                  </form>

                  {lookupError && (
                    <div
                      role="alert"
                      className="bg-sun-tint border border-sun-burnt px-4 py-3 text-xs sm:text-sm text-ink flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-sun-burnt shrink-0 mt-0.5" />
                      <span>{lookupError}</span>
                    </div>
                  )}

                  {lookupResult && (
                    <div className="bg-surface border border-border-strong p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                        <span className="font-technical text-sm font-bold text-brand-deep">
                          {lookupResult.refId}
                        </span>
                        <span className="px-2.5 py-0.5 bg-card border border-track-daycare text-track-daycare font-technical text-xs font-semibold uppercase">
                          Status: {lookupResult.status}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                        <div>
                          <dt className="font-technical text-ink-subtle uppercase">Program</dt>
                          <dd className="font-semibold text-ink mt-0.5">{lookupResult.programTrack}</dd>
                        </div>
                        <div>
                          <dt className="font-technical text-ink-subtle uppercase">Schedule</dt>
                          <dd className="font-semibold text-ink mt-0.5">{lookupResult.carePreference}</dd>
                        </div>
                        <div>
                          <dt className="font-technical text-ink-subtle uppercase">Submitted</dt>
                          <dd className="font-technical text-ink mt-0.5">
                            {new Date(lookupResult.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
