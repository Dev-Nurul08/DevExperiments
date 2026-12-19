import type {
  HospitalProfile,
  InquiryFormValues,
  InquiryLookupResult,
  InquiryReceipt
} from "../types/hospital";

type LatencyListener = (ms: number) => void;
const listeners = new Set<LatencyListener>();
let lastApiLatencyMs = 28;

export function getLastApiLatencyMs(): number {
  return lastApiLatencyMs;
}

export function subscribeLatency(listener: LatencyListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function recordLatency(startedAt: number) {
  const elapsed = Math.max(4, Math.round(performance.now() - startedAt));
  lastApiLatencyMs = elapsed;
  listeners.forEach((cb) => cb(elapsed));
}

export async function fetchHospitalProfile(signal?: AbortSignal): Promise<HospitalProfile> {
  const t0 = performance.now();
  const res = await fetch("/api/hospital", { signal });
  if (!res.ok) {
    throw new Error("Unable to load Rainbow Hospital profile.");
  }
  const data = (await res.json()) as HospitalProfile;
  recordLatency(t0);
  return data;
}

export async function submitInquiry(payload: InquiryFormValues): Promise<InquiryReceipt> {
  const t0 = performance.now();
  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const body = await res.json();
  recordLatency(t0);
  if (!res.ok) {
    throw new Error(body?.error || "Unable to submit your inquiry right now.");
  }
  return body as InquiryReceipt;
}

export async function lookupInquiryStatus(reference: string): Promise<InquiryLookupResult> {
  const t0 = performance.now();
  const cleanRef = encodeURIComponent(reference.trim().toUpperCase());
  const res = await fetch(`/api/inquiries/${cleanRef}`);
  const body = await res.json();
  recordLatency(t0);
  if (!res.ok) {
    throw new Error(body?.error || "Reference not found.");
  }
  return body as InquiryLookupResult;
}
