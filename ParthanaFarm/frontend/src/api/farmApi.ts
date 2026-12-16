import type {
  FarmProfile,
  InquiryRequestPayload,
  InquiryStatusResponse,
  InquirySuccessResponse
} from "../types/farm";

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = typeof data?.error === "string" ? data.error : "Request failed.";
    throw new Error(message);
  }
  return data as T;
}

export async function fetchFarmProfile(signal?: AbortSignal): Promise<FarmProfile> {
  const res = await fetch("/api/farm", { signal });
  return parseJsonResponse<FarmProfile>(res);
}

export async function submitFarmInquiry(
  payload: InquiryRequestPayload
): Promise<InquirySuccessResponse> {
  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return parseJsonResponse<InquirySuccessResponse>(res);
}

export async function fetchInquiryStatus(reference: string): Promise<InquiryStatusResponse> {
  const cleanRef = encodeURIComponent(reference.trim().toUpperCase());
  const res = await fetch(`/api/inquiries/${cleanRef}`);
  return parseJsonResponse<InquiryStatusResponse>(res);
}
