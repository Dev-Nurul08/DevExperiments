import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { fetchInquiryStatus, submitFarmInquiry } from "../api/farmApi";
import type {
  FarmProfile,
  InquiryStatusResponse,
  InquirySuccessResponse
} from "../types/farm";
import { AnimatedTabs } from "./AnimatedTabs";
import { ArrowRightIcon, CheckIcon, CopyIcon, MailIcon, PhoneIcon } from "./Icons";
import { SkeletonTrackerCard } from "./SkeletonBlock";
import { TactileButton, TactileLink } from "./TactileButton";

interface ContactSectionProps {
  farm: FarmProfile;
  selectedSubject: string;
  selectedEventType: string;
  selectedGuests: number;
  selectedRooms: number;
  selectedMessageNote: string;
  selectionCounter: number;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label?: string) => Promise<boolean>;
}

type DeskMode = "enquire" | "track";

const DESK_TABS: { id: DeskMode; label: string }[] = [
  { id: "enquire", label: "Send Event / Stay Inquiry" },
  { id: "track", label: "Track Reference ID" }
];

const LABOR_STEPS = [
  "Validating occasion, rooms & date window...",
  "Logging request with Prathana Farm Vadodara desk...",
  "Generating trackable Reference ID..."
];

/**
 * Principles #3 (Exaggeration), #10 (Labor Illusion), #13 (Skeleton Screens),
 * #14 (Fitts's Law), #16 (Change Blindness), #18 (Peak-End Rule):
 * Real Express-backed reservation & event inquiry desk with remote highlight cue,
 * purposeful 3-step verification progression, and a confirmed Reference Pass receipt.
 */
export function ContactSection({
  farm,
  selectedSubject,
  selectedEventType,
  selectedGuests,
  selectedRooms,
  selectedMessageNote,
  selectionCounter,
  copiedKey,
  onCopy
}: ContactSectionProps) {
  const [mode, setMode] = useState<DeskMode>("enquire");
  const [highlighted, setHighlighted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(selectedEventType || "Birthday Party");
  const [guests, setGuests] = useState<number>(selectedGuests || 80);
  const [rooms, setRooms] = useState<number>(selectedRooms || 4);
  const [subject, setSubject] = useState(selectedSubject || "Weekend Home & Event Inquiry");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [laborStepIndex, setLaborStepIndex] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquirySuccessResponse | null>(null);

  const [trackRefInput, setTrackRefInput] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackedStatus, setTrackedStatus] = useState<InquiryStatusResponse | null>(null);

  // Change Blindness Prevention: illuminate & prefill form whenever remote selection changes
  useEffect(() => {
    if (selectionCounter === 0) return;
    setMode("enquire");
    setReceipt(null);
    if (selectedSubject) setSubject(selectedSubject);
    if (selectedEventType) setEventType(selectedEventType);
    if (selectedGuests) setGuests(selectedGuests);
    if (selectedRooms !== undefined) setRooms(selectedRooms);
    if (selectedMessageNote) setMessage(selectedMessageNote);

    setHighlighted(true);
    const timer = window.setTimeout(() => setHighlighted(false), 1800);
    return () => window.clearTimeout(timer);
  }, [
    selectionCounter,
    selectedSubject,
    selectedEventType,
    selectedGuests,
    selectedRooms,
    selectedMessageNote
  ]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    setLaborStepIndex(0);

    try {
      // Purposeful Labor Illusion step progression alongside genuine API persistence
      const apiPromise = submitFarmInquiry({
        name,
        email,
        phone,
        subject,
        eventType,
        guests,
        rooms,
        checkin,
        checkout,
        message
      });

      await new Promise((r) => window.setTimeout(r, 310));
      setLaborStepIndex(1);
      await new Promise((r) => window.setTimeout(r, 320));
      setLaborStepIndex(2);
      await new Promise((r) => window.setTimeout(r, 300));

      const response = await apiPromise;
      setReceipt(response);
      setTrackRefInput(response.reference);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Could not submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!trackRefInput.trim()) {
      setTrackError("Enter your Reference ID (e.g. PF-20261215-1234).");
      return;
    }
    setTrackError(null);
    setTrackingLoading(true);
    setTrackedStatus(null);

    try {
      const result = await fetchInquiryStatus(trackRefInput);
      setTrackedStatus(result);
    } catch (err) {
      setTrackError(err instanceof Error ? err.message : "Reference not found.");
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-paper py-12 sm:py-16 pb-28 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Desk Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
                06 · Direct Booking &amp; Event Desk
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mt-1">
                Connect With Prathana Farm
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
                Send your celebration or weekend stay details directly to our Vadodara desk for an
                instant trackable Reference ID, or reach us straight by phone.
              </p>
            </div>

            <div className="bg-parchment border border-hairline divide-y divide-hairline">
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Primary Mobile
                  </p>
                  <p className="font-mono text-base font-semibold text-midnight">
                    {farm.contact.mobilePrimary}
                  </p>
                </div>
                <TactileLink
                  href={farm.contact.mobilePrimaryHref}
                  rippleColorClass="bg-white"
                  className="px-4 py-2 bg-canopy text-white text-xs font-mono uppercase tracking-[0.1em]"
                >
                  <PhoneIcon className="w-3.5 h-3.5" />
                  <span>Call</span>
                </TactileLink>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Alternate Desk Numbers
                  </p>
                  <p className="font-mono text-sm font-medium text-midnight">
                    {farm.contact.mobileSecondary} · {farm.contact.bookingDesk}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Official Email
                  </p>
                  <p className="font-mono text-sm font-semibold text-midnight truncate">
                    {farm.contact.email}
                  </p>
                </div>
                <TactileButton
                  type="button"
                  onClick={() => onCopy(farm.contact.email, "email", "Email address")}
                  rippleColorClass="bg-canopy"
                  className="px-3.5 py-2 border border-hairline bg-card-ivory text-xs font-mono shrink-0"
                >
                  {copiedKey === "email" ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-canopy" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </TactileButton>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry / Tracker Card */}
          <div className="lg:col-span-7">
            <div
              className={`bg-card-ivory border border-hairline editorial-frame p-6 sm:p-8 inquiry-card ${
                highlighted ? "is-highlighted" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-hairline">
                <AnimatedTabs
                  tabs={DESK_TABS}
                  activeId={mode}
                  onChange={setMode}
                  ariaLabel="Switch inquiry or reference tracker"
                />

                {highlighted ? (
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 bg-crimson text-white animate-stamp-exaggerate">
                    Updated From Selection
                  </span>
                ) : null}
              </div>

              {mode === "enquire" ? (
                receipt ? (
                  /* Principle #18 (Peak-End Rule): Confirmed Estate Pass Receipt */
                  <div className="pt-6 space-y-5 animate-stamp-exaggerate" role="status">
                    <div className="bg-parchment border border-canopy p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 bg-canopy text-white font-semibold">
                          Inquiry Registered
                        </span>
                        <span className="font-mono text-xs text-ink-muted">
                          {new Date(receipt.createdAt).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-midnight pt-1">
                        Reference ID:{" "}
                        <span className="font-mono text-crimson">{receipt.reference}</span>
                      </h3>
                      <p className="text-sm text-ink-muted">
                        Your inquiry for <strong>{receipt.inquiry.eventType}</strong> (
                        {receipt.inquiry.stayDates}) has been recorded with our Vadodara desk.
                      </p>
                    </div>

                    <div className="bg-paper border border-hairline p-4 font-mono text-xs text-ink whitespace-pre-wrap leading-relaxed">
                      {receipt.summaryText}
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                      <TactileButton
                        type="button"
                        onClick={() => onCopy(receipt.reference, "ref-id", "Reference ID")}
                        rippleColorClass="bg-white"
                        className="px-5 py-3 bg-canopy text-white text-sm font-semibold justify-center"
                      >
                        {copiedKey === "ref-id" ? (
                          <>
                            <CheckIcon className="w-4 h-4" />
                            <span>Reference Copied</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon className="w-4 h-4" />
                            <span>Copy Reference ID</span>
                          </>
                        )}
                      </TactileButton>

                      <TactileLink
                        href={receipt.mailtoHref}
                        rippleColorClass="bg-canopy"
                        className="px-5 py-3 border border-hairline bg-paper text-ink text-sm font-semibold justify-center hover:border-canopy"
                      >
                        <MailIcon className="w-4 h-4" />
                        <span>Send Email Copy</span>
                      </TactileLink>

                      <TactileButton
                        type="button"
                        onClick={() => {
                          setMode("track");
                          setTrackedStatus({
                            reference: receipt.reference,
                            status: receipt.status,
                            subject: receipt.inquiry.subject,
                            eventType: receipt.inquiry.eventType,
                            stayDates: receipt.inquiry.stayDates,
                            createdAt: receipt.createdAt
                          });
                        }}
                        rippleColorClass="bg-canopy"
                        className="px-5 py-3 border border-canopy bg-parchment text-canopy text-sm font-semibold justify-center"
                      >
                        <span>Verify Status</span>
                      </TactileButton>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="text-xs font-mono uppercase tracking-[0.12em] text-ink-muted underline underline-offset-4 hover:text-ink"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="pt-6 space-y-4">
                    {formError ? (
                      <div
                        role="alert"
                        className="p-3.5 bg-parchment border border-crimson text-crimson text-sm font-medium"
                      >
                        {formError}
                      </div>
                    ) : null}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Full Name *
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Patel"
                          className="form-input w-full min-h-[48px] px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Phone Number *
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98250 00000"
                          className="form-input w-full min-h-[48px] px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Email Address *
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="form-input w-full min-h-[48px] px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Occasion Type
                        </span>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="form-input w-full min-h-[48px] px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                        >
                          <option value="Birthday Party">Birthday Party</option>
                          <option value="Wedding Anniversary">Wedding Anniversary</option>
                          <option value="Engagement Events">Engagement Events</option>
                          <option value="Corporate Events">Corporate Events</option>
                          <option value="Weekend Home Stay">Weekend Home Stay</option>
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Guests
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={2000}
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value) || 1)}
                          className="form-input w-full min-h-[48px] px-3 py-2 bg-paper border border-hairline text-sm font-mono text-ink"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Rooms (0–7)
                        </span>
                        <input
                          type="number"
                          min={0}
                          max={7}
                          value={rooms}
                          onChange={(e) => setRooms(Math.min(7, Math.max(0, Number(e.target.value) || 0)))}
                          className="form-input w-full min-h-[48px] px-3 py-2 bg-paper border border-hairline text-sm font-mono text-ink"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Arrival Date
                        </span>
                        <input
                          type="date"
                          value={checkin}
                          onChange={(e) => setCheckin(e.target.value)}
                          className="form-input w-full min-h-[48px] px-2.5 py-2 bg-paper border border-hairline text-xs font-mono text-ink"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                          Departure Date
                        </span>
                        <input
                          type="date"
                          value={checkout}
                          onChange={(e) => setCheckout(e.target.value)}
                          className="form-input w-full min-h-[48px] px-2.5 py-2 bg-paper border border-hairline text-xs font-mono text-ink"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Subject *
                      </span>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="form-input w-full min-h-[48px] px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Event / Stay Requirements *
                      </span>
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred garden/hall setup, room preferences (AC / Non-AC), or timing details..."
                        className="form-input w-full px-3.5 py-2.5 bg-paper border border-hairline text-sm text-ink"
                      />
                    </label>

                    {/* Principle #10 (Labor Illusion): Transparent 3-step submission verification */}
                    {submitting ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="p-4 bg-parchment border border-canopy space-y-2.5"
                      >
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-canopy font-semibold">
                          Step {laborStepIndex + 1} / {LABOR_STEPS.length} ·{" "}
                          {LABOR_STEPS[laborStepIndex]}
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {LABOR_STEPS.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-2 transition-colors duration-200 ${
                                idx <= laborStepIndex ? "bg-canopy" : "bg-hairline"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <TactileButton
                      type="submit"
                      disabled={submitting}
                      rippleColorClass="bg-white"
                      className="w-full py-3.5 px-6 bg-crimson text-white font-semibold text-sm sm:text-base justify-center hover:bg-crimson-deep disabled:opacity-60"
                    >
                      <span>{submitting ? "Registering Inquiry..." : "Submit & Get Reference ID"}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </TactileButton>
                  </form>
                )
              ) : (
                <div className="pt-6 space-y-5">
                  <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={trackRefInput}
                      onChange={(e) => setTrackRefInput(e.target.value)}
                      placeholder="Enter Reference ID (e.g. PF-20261215-4821)"
                      aria-label="Inquiry Reference ID"
                      className="form-input flex-1 min-h-[48px] px-4 py-2.5 bg-paper border border-hairline font-mono text-sm text-ink uppercase"
                    />
                    <TactileButton
                      type="submit"
                      disabled={trackingLoading}
                      rippleColorClass="bg-white"
                      className="px-6 py-3 bg-canopy text-white text-sm font-semibold justify-center hover:bg-canopy-deep"
                    >
                      <span>{trackingLoading ? "Checking..." : "Track Status"}</span>
                    </TactileButton>
                  </form>

                  {trackingLoading ? <SkeletonTrackerCard /> : null}

                  {trackError ? (
                    <div
                      role="alert"
                      className="p-4 bg-parchment border border-crimson text-crimson text-sm font-medium"
                    >
                      {trackError}
                    </div>
                  ) : null}

                  {trackedStatus && !trackingLoading ? (
                    <div className="p-5 bg-parchment border border-canopy space-y-2 animate-stamp-exaggerate">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-sm font-bold text-midnight">
                          {trackedStatus.reference}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 bg-canopy text-white">
                          Status: {trackedStatus.status}
                        </span>
                      </div>
                      <p className="font-serif text-xl font-semibold text-midnight">
                        {trackedStatus.subject}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">
                        Occasion: {trackedStatus.eventType} · Dates: {trackedStatus.stayDates}
                      </p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
