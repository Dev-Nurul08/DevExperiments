import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  HelpCircle,
  Loader2,
  Phone,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import type { InquiryPayload, InquiryReceipt, SchoolProfile } from '../types/school';
import type { ConfiguratorSelection } from './ProgramConfigurator';

interface FaqAndInquiryProps {
  school: SchoolProfile;
  preselected: ConfiguratorSelection | null;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

interface FaqItem {
  q: string;
  a: string;
}

export function FaqAndInquiry({
  school,
  preselected,
  copiedKey,
  onCopy,
}: FaqAndInquiryProps) {
  const faqs: FaqItem[] = [
    {
      q: 'Where is Shivaay International School located and what is the nearest landmark?',
      a: `The campus is located on Saifganj – Mahthawa Road, Shankarpur (near Shankarpur Petrol Pump), PO Parwaha, PS Forbesganj, District Araria, Bihar 854318.`,
    },
    {
      q: 'What are the school and admissions office hours?',
      a: 'Campus hours and the admissions desk operate Monday through Saturday from 08:00 AM to 02:00 PM. The school remains closed on Sundays.',
    },
    {
      q: 'What academic classes and activity wings are offered?',
      a: 'Alongside core CBSE-oriented Learning Classes and Math Classes, students participate in Drawing Classes, Multimedia audio-visual sessions, and a dedicated Yoga, Pranayam & Martial Art wing.',
    },
    {
      q: 'Does the school provide hostel accommodation?',
      a: 'Yes. In addition to regular Day Scholar attendance, the school maintains residential hostel care supervised by dedicated Hostel Warden Randhir Kumar.',
    },
    {
      q: 'How are parents kept updated about student progress and circulars?',
      a: 'The school organizes regular Parent-Teacher Direct Meetings on campus and shares examination schedules and important circulars directly with parents.',
    },
    {
      q: 'How can parents enquire about admissions or Transfer Certificate (TC) verification?',
      a: `You can submit the enquiry form right here for an instant trackable Reference ID, call the office directly at ${school.contact.phoneDisplay}, or visit during Mon–Sat (08:00 AM – 02:00 PM).`,
    },
  ];

  const [openFaq, setOpenFaq] = useState<number>(0);
  const [panelTab, setPanelTab] = useState<'form' | 'track'>('form');

  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [program, setProgram] = useState(school.programs[0]?.title ?? 'Learning Classes');
  const [supportMode, setSupportMode] = useState<InquiryPayload['supportMode']>(
    'Day Scholar (08:00 AM - 02:00 PM)'
  );
  const [inquiryType, setInquiryType] = useState<InquiryPayload['inquiryType']>(
    'New Admission Enquiry'
  );
  const [message, setMessage] = useState('');
  const [prefillBanner, setPrefillBanner] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

  const [lookupId, setLookupId] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<InquiryReceipt | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    if (!preselected) return;
    setProgram(preselected.program);
    setSupportMode(preselected.supportMode);
    setInquiryType(preselected.inquiryType);
    setPrefillBanner(true);
    setPanelTab('form');
    setReceipt(null);
  }, [preselected]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setSubmitError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName,
          studentName,
          phone,
          email,
          program,
          supportMode,
          inquiryType,
          gradeLevel,
          message,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: Record<string, string>;
        receipt?: InquiryReceipt;
      };

      if (!response.ok || !data.ok || !data.receipt) {
        if (data.errors) setFieldErrors(data.errors);
        setSubmitError(data.error ?? 'Please review the highlighted fields and try again.');
        return;
      }

      setReceipt(data.receipt);
      setLookupId(data.receipt.referenceId);
      setPrefillBanner(false);
    } catch {
      setSubmitError(
        `Unable to reach the admissions server right now. Please call ${school.contact.phoneDisplay} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupId.trim().toUpperCase();
    if (!cleaned) {
      setLookupError('Please enter your Reference ID (e.g. SIS-2026-XXXXXX).');
      return;
    }

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const response = await fetch(`/api/inquiries/${encodeURIComponent(cleaned)}`);
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        receipt?: InquiryReceipt;
      };
      if (!response.ok || !data.ok || !data.receipt) {
        setLookupError(data.error ?? 'No enquiry record found with that Reference ID.');
        return;
      }
      setLookupResult(data.receipt);
    } catch {
      setLookupError('Could not verify status right now. Please try again.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleResetForNew = () => {
    setReceipt(null);
    setParentName('');
    setStudentName('');
    setPhone('');
    setEmail('');
    setGradeLevel('');
    setMessage('');
    setFieldErrors({});
    setSubmitError(null);
  };

  return (
    <section id="enquire" className="py-14 sm:py-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-saffron font-semibold">
              06 / Parent FAQ & Direct Admissions Enquiry
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
              Questions & Direct School Outreach
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md">
            Submit an enquiry directly to our Shankarpur admissions desk and receive an instant
            trackable Reference ID.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Accessible FAQ Accordion */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 pb-2">
              <HelpCircle className="w-4 h-4 text-primary" />
              <h3 className="font-display text-xl font-semibold text-ink">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="border border-ink bg-card divide-y divide-border">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 hover:bg-surface transition-colors"
                    >
                      <span className="font-semibold text-sm sm:text-base text-ink leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-primary shrink-0 mt-1 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-muted leading-relaxed bg-surface/60">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Call Fallback Card */}
            <div className="p-5 bg-deep text-paper border border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase text-ochre">
                  Prefer Speaking Directly?
                </div>
                <div className="font-display text-lg font-semibold mt-0.5">
                  Call the School Office
                </div>
                <div className="text-xs text-paper/80 font-mono">
                  Mon – Sat · 08:00 AM – 02:00 PM
                </div>
              </div>
              <a
                href={school.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-ochre text-ink font-mono text-xs font-bold border border-paper hover:bg-paper transition-colors shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{school.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Working Inquiry Form + Reference ID Tracker */}
          <div className="lg:col-span-7 bg-card border border-ink frame-offset-gold overflow-hidden">
            <div
              role="tablist"
              aria-label="Enquiry options"
              className="grid grid-cols-2 border-b border-ink bg-surface font-mono text-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'form'}
                onClick={() => setPanelTab('form')}
                className={`py-3.5 px-4 font-semibold border-r border-border transition-colors ${
                  panelTab === 'form' ? 'bg-deep text-white' : 'text-ink hover:bg-paper'
                }`}
              >
                Submit Direct Enquiry
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'track'}
                onClick={() => setPanelTab('track')}
                className={`py-3.5 px-4 font-semibold transition-colors ${
                  panelTab === 'track' ? 'bg-deep text-white' : 'text-ink hover:bg-paper'
                }`}
              >
                Track Reference ID
              </button>
            </div>

            {panelTab === 'form' && (
              <div className="p-5 sm:p-8">
                {receipt ? (
                  <div className="space-y-6" data-testid="inquiry-receipt">
                    <div className="p-5 bg-surface border border-primary space-y-3">
                      <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Enquiry Recorded Successfully</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        Thank you. Your Reference ID is ready.
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <span className="px-4 py-2 bg-deep text-white font-mono text-base font-bold tracking-wider border border-ink">
                          {receipt.referenceId}
                        </span>
                        <button
                          type="button"
                          onClick={() => onCopy('receipt-id', receipt.referenceId)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-card border border-ink font-mono text-xs font-semibold hover:bg-paper"
                        >
                          {copiedKey === 'receipt-id' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-primary" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                      <div className="p-3.5 bg-paper border border-border">
                        <div className="text-muted uppercase">Status</div>
                        <div className="mt-1 text-ink font-semibold">{receipt.status}</div>
                      </div>
                      <div className="p-3.5 bg-paper border border-border">
                        <div className="text-muted uppercase">Selected Program</div>
                        <div className="mt-1 text-ink font-semibold">{receipt.program}</div>
                      </div>
                      <div className="p-3.5 bg-paper border border-border">
                        <div className="text-muted uppercase">Care Preference</div>
                        <div className="mt-1 text-ink font-semibold">{receipt.supportMode}</div>
                      </div>
                      <div className="p-3.5 bg-paper border border-border">
                        <div className="text-muted uppercase">Campus Hours</div>
                        <div className="mt-1 text-ink font-semibold">{receipt.preferredWindow}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                      <button
                        type="button"
                        onClick={handleResetForNew}
                        className="px-4 py-2.5 bg-card border border-ink text-xs font-mono font-semibold hover:bg-surface"
                      >
                        Submit Another Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => setPanelTab('track')}
                        className="font-mono text-xs font-semibold text-primary hover:underline"
                      >
                        Verify in Reference Tracker →
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {prefillBanner && (
                      <div className="p-3.5 bg-surface border border-primary flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-primary font-semibold">
                          <Sparkles className="w-4 h-4 text-saffron shrink-0" />
                          <span>
                            Pre-filled from Program Configurator: <strong>{program}</strong> ·{' '}
                            <strong>{supportMode}</strong>
                          </span>
                        </div>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="p-3.5 bg-surface border border-saffron text-saffron text-sm font-medium"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="parentName"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Parent / Guardian Name <span className="text-saffron">*</span>
                        </label>
                        <input
                          id="parentName"
                          name="parentName"
                          type="text"
                          required
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          placeholder="e.g. Rajesh Kumar"
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink placeholder:text-muted/60"
                        />
                        {fieldErrors.parentName && (
                          <p className="mt-1 text-xs text-saffron">{fieldErrors.parentName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Mobile Number <span className="text-saffron">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile e.g. 9876543210"
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm font-mono text-ink placeholder:text-muted/60"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-xs text-saffron">{fieldErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Student Name (Optional)
                        </label>
                        <input
                          id="studentName"
                          name="studentName"
                          type="text"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Child's full name"
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink placeholder:text-muted/60"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="gradeLevel"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Target Class / Grade (Optional)
                        </label>
                        <input
                          id="gradeLevel"
                          name="gradeLevel"
                          type="text"
                          value={gradeLevel}
                          onChange={(e) => setGradeLevel(e.target.value)}
                          placeholder="e.g. Nursery / Class 3 / Class 6"
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink placeholder:text-muted/60"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="program"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Program / Activity Focus
                        </label>
                        <select
                          id="program"
                          name="program"
                          value={program}
                          onChange={(e) => setProgram(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink"
                        >
                          {school.programs.map((p) => (
                            <option key={p.id} value={p.title}>
                              {p.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="supportMode"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Care Mode
                        </label>
                        <select
                          id="supportMode"
                          name="supportMode"
                          value={supportMode}
                          onChange={(e) =>
                            setSupportMode(e.target.value as InquiryPayload['supportMode'])
                          }
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink"
                        >
                          <option value="Day Scholar (08:00 AM - 02:00 PM)">
                            Day Scholar (08:00 AM - 02:00 PM)
                          </option>
                          <option value="Hostel / Residential Care">Hostel / Residential Care</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                        >
                          Enquiry Purpose
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={inquiryType}
                          onChange={(e) =>
                            setInquiryType(e.target.value as InquiryPayload['inquiryType'])
                          }
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink"
                        >
                          <option value="New Admission Enquiry">New Admission Enquiry</option>
                          <option value="Parent-Teacher / Campus Visit">
                            Parent-Teacher / Campus Visit
                          </option>
                          <option value="TC / School Records Query">TC / School Records Query</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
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
                          className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink placeholder:text-muted/60"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-saffron">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-mono uppercase font-semibold text-ink mb-1.5"
                      >
                        Questions or Preferred Visit Day (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share any questions regarding classes, hostel supervision, or visiting timings..."
                        className="w-full px-3.5 py-2.5 bg-paper border border-ink text-sm text-ink placeholder:text-muted/60"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-primary text-white font-semibold text-sm sm:text-base border border-ink hover:bg-deep disabled:opacity-60 transition-colors"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Registering Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Enquiry & Get Reference ID</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            {panelTab === 'track' && (
              <div className="p-5 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Verify Your Enquiry Reference ID
                  </h3>
                  <p className="text-sm text-muted">
                    Enter your Reference ID (such as <span className="font-mono text-ink">SIS-2026-XXXXXX</span>)
                    to confirm submission status without exposing personal details.
                  </p>
                </div>

                <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    aria-label="Enquiry Reference ID"
                    value={lookupId}
                    onChange={(e) => setLookupId(e.target.value)}
                    placeholder="Enter Reference ID (e.g. SIS-2026-A1B2C3)"
                    className="flex-1 px-3.5 py-2.5 bg-paper border border-ink font-mono text-sm text-ink uppercase"
                  />
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold border border-ink hover:bg-deep disabled:opacity-60"
                  >
                    {lookupLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                    <span>Check Status</span>
                  </button>
                </form>

                {lookupError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-surface border border-saffron text-saffron text-sm"
                  >
                    {lookupError}
                  </div>
                )}

                {lookupResult && (
                  <div className="p-5 bg-surface border border-primary space-y-3 text-xs font-mono">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                      <span className="font-bold text-sm text-ink">{lookupResult.referenceId}</span>
                      <span className="px-2.5 py-1 bg-primary text-white">
                        {lookupResult.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <span className="text-muted">PROGRAM: </span>
                        <span className="text-ink font-semibold">{lookupResult.program}</span>
                      </div>
                      <div>
                        <span className="text-muted">CARE MODE: </span>
                        <span className="text-ink font-semibold">{lookupResult.supportMode}</span>
                      </div>
                      <div>
                        <span className="text-muted">PURPOSE: </span>
                        <span className="text-ink font-semibold">{lookupResult.inquiryType}</span>
                      </div>
                      <div>
                        <span className="text-muted">DESK HOURS: </span>
                        <span className="text-ink font-semibold">{lookupResult.preferredWindow}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
