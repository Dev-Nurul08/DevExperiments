import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { InquiryPayload, InquiryReceipt } from '../src/types/school.js';

export interface StoredInquiry extends InquiryPayload, InquiryReceipt {}

const DEFAULT_LOCAL_FILE = path.resolve(process.cwd(), 'data', 'inquiries.json');
const DEFAULT_VERCEL_FILE = '/tmp/shivaay-international-school-inquiries.json';

function resolveInquiriesFile(customPath?: string): string {
  if (customPath) return customPath;
  if (process.env.VERCEL) return DEFAULT_VERCEL_FILE;
  return DEFAULT_LOCAL_FILE;
}

const ALLOWED_SUPPORT_MODES = new Set([
  'Day Scholar (08:00 AM - 02:00 PM)',
  'Hostel / Residential Care',
]);

const ALLOWED_INQUIRY_TYPES = new Set([
  'New Admission Enquiry',
  'Parent-Teacher / Campus Visit',
  'TC / School Records Query',
]);

export function validateInquiryPayload(body: unknown): {
  ok: true;
  data: InquiryPayload;
} | {
  ok: false;
  errors: Record<string, string>;
} {
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { form: 'Request body must be a JSON object.' } };
  }

  const input = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const parentName = typeof input.parentName === 'string' ? input.parentName.trim() : '';
  if (parentName.length < 2 || parentName.length > 80) {
    errors.parentName = 'Please enter parent or guardian full name (2–80 characters).';
  }

  const studentName = typeof input.studentName === 'string' ? input.studentName.trim().slice(0, 80) : undefined;

  const rawPhone = typeof input.phone === 'string' ? input.phone.trim() : '';
  const digitsOnly = rawPhone.replace(/\D/g, '');
  const normalizedTen =
    digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

  if (!/^[6-9]\d{9}$/.test(normalizedTen)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  const email = typeof input.email === 'string' ? input.email.trim() : '';
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  const program = typeof input.program === 'string' ? input.program.trim() : '';
  if (program.length < 2 || program.length > 80) {
    errors.program = 'Please select an academic program or activity track.';
  }

  const supportMode =
    typeof input.supportMode === 'string' && ALLOWED_SUPPORT_MODES.has(input.supportMode)
      ? (input.supportMode as InquiryPayload['supportMode'])
      : 'Day Scholar (08:00 AM - 02:00 PM)';

  const inquiryType =
    typeof input.inquiryType === 'string' && ALLOWED_INQUIRY_TYPES.has(input.inquiryType)
      ? (input.inquiryType as InquiryPayload['inquiryType'])
      : 'New Admission Enquiry';

  const gradeLevel = typeof input.gradeLevel === 'string' ? input.gradeLevel.trim().slice(0, 40) : undefined;
  const message = typeof input.message === 'string' ? input.message.trim().slice(0, 800) : undefined;

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      parentName,
      ...(studentName ? { studentName } : {}),
      phone: `+91 ${normalizedTen.slice(0, 5)} ${normalizedTen.slice(5)}`,
      ...(email ? { email } : {}),
      program,
      supportMode,
      inquiryType,
      ...(gradeLevel ? { gradeLevel } : {}),
      ...(message ? { message } : {}),
    },
  };
}

function readAllInquiries(inquiriesFile: string): StoredInquiry[] {
  if (!fs.existsSync(inquiriesFile)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(inquiriesFile, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}

function writeAllInquiriesAtomic(items: StoredInquiry[], inquiriesFile: string): void {
  const dir = path.dirname(inquiriesFile);
  fs.mkdirSync(dir, { recursive: true });
  const tempFile = path.join(dir, `${path.basename(inquiriesFile)}.${process.pid}.${Date.now()}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(items, null, 2), 'utf-8');
  fs.renameSync(tempFile, inquiriesFile);
}

function generateReferenceId(existing: StoredInquiry[]): string {
  const existingIds = new Set(existing.map((i) => i.referenceId));
  for (let attempt = 0; attempt < 10; attempt++) {
    const year = new Date().getFullYear();
    const code = crypto.randomBytes(3).toString('hex').toUpperCase();
    const candidate = `SIS-${year}-${code}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `SIS-${Date.now().toString(36).toUpperCase()}`;
}

export function createInquiry(payload: InquiryPayload, inquiriesPath?: string): InquiryReceipt {
  const targetFile = resolveInquiriesFile(inquiriesPath);
  const existing = readAllInquiries(targetFile);
  const referenceId = generateReferenceId(existing);
  const record: StoredInquiry = {
    ...payload,
    referenceId,
    status: 'Received — Shankarpur Admissions Desk',
    submittedAt: new Date().toISOString(),
    preferredWindow: 'Mon–Sat · 08:00 AM – 02:00 PM',
  };

  existing.push(record);
  writeAllInquiriesAtomic(existing, targetFile);

  return {
    referenceId: record.referenceId,
    status: record.status,
    submittedAt: record.submittedAt,
    program: record.program,
    supportMode: record.supportMode,
    inquiryType: record.inquiryType,
    preferredWindow: record.preferredWindow,
  };
}

/**
 * Public non-PII status lookup: never returns parentName, studentName, phone, email, or message.
 */
export function lookupInquiryStatus(referenceId: string, inquiriesPath?: string): InquiryReceipt | null {
  const normalized = referenceId.trim().toUpperCase();
  if (!/^SIS-[A-Z0-9-]{4,24}$/.test(normalized)) {
    return null;
  }

  const targetFile = resolveInquiriesFile(inquiriesPath);
  const found = readAllInquiries(targetFile).find((item) => item.referenceId === normalized);
  if (!found) {
    return null;
  }

  return {
    referenceId: found.referenceId,
    status: found.status,
    submittedAt: found.submittedAt,
    program: found.program,
    supportMode: found.supportMode,
    inquiryType: found.inquiryType,
    preferredWindow: found.preferredWindow,
  };
}

export function deleteInquiryForTest(referenceId: string, inquiriesPath?: string): boolean {
  const normalized = referenceId.trim().toUpperCase();
  const targetFile = resolveInquiriesFile(inquiriesPath);
  const all = readAllInquiries(targetFile);
  const filtered = all.filter((item) => item.referenceId !== normalized);
  if (filtered.length === all.length) {
    return false;
  }
  writeAllInquiriesAtomic(filtered, targetFile);
  return true;
}
