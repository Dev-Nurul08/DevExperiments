import type {
  HospitalProfile,
  InquiryFormValues,
  InquiryLookupResult,
  InquiryReceipt
} from "../types/hospital";

export interface ProfileFetchResult {
  profile: HospitalProfile;
  latencyMs: number;
}

export async function fetchHospitalProfile(signal?: AbortSignal): Promise<ProfileFetchResult> {
  const startedAt = performance.now();
  const res = await fetch("/api/hospital", { signal });
  if (!res.ok) {
    throw new Error("Unable to load hospital profile.");
  }
  const profile = (await res.json()) as HospitalProfile;
  const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
  return { profile, latencyMs };
}

export async function submitInquiry(payload: InquiryFormValues): Promise<InquiryReceipt> {
  const startedAt = performance.now();
  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const body = (await res.json()) as InquiryReceipt & { error?: string };
  if (!res.ok) {
    throw new Error(body.error || "Unable to submit your patient inquiry.");
  }
  const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
  return { ...body, latencyMs };
}

export async function lookupInquiryStatus(reference: string): Promise<InquiryLookupResult> {
  const startedAt = performance.now();
  const cleaned = encodeURIComponent(reference.trim().toUpperCase());
  const res = await fetch(`/api/inquiries/${cleaned}`);
  const body = (await res.json()) as InquiryLookupResult & { error?: string };
  if (!res.ok) {
    throw new Error(body.error || "Reference ID not found.");
  }
  const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
  return { ...body, latencyMs };
}
