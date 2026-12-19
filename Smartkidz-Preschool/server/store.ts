import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const PROGRAM_TRACKS = [
  'Playgroup',
  'Nursery',
  'Junior KG (LKG)',
  'Senior KG (UKG)',
  'Day Care Support',
] as const;

export const CARE_PREFERENCES = [
  'Morning Preschool',
  'Preschool + Day Care',
  'Campus Visit & Counselling',
] as const;

export const CONTACT_MODES = [
  'In-Person Campus Tour',
  'Phone Callback',
  'Email Details',
] as const;

export const AGE_GROUPS = [
  '1.5 - 2.5 yrs',
  '2.5 - 3.5 yrs',
  '3.5 - 4.5 yrs',
  '4.5 - 6 yrs',
  'Day Care Enquiry',
] as const;

export type ProgramTrack = (typeof PROGRAM_TRACKS)[number];
export type CarePreference = (typeof CARE_PREFERENCES)[number];
export type ContactMode = (typeof CONTACT_MODES)[number];
export type AgeGroup = (typeof AGE_GROUPS)[number];

export interface StoredInquiry {
  refId: string;
  status: 'received';
  parentName: string;
  phone: string;
  email: string;
  childAgeGroup: AgeGroup;
  programTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  message: string;
  createdAt: string;
}

export interface PublicInquirySummary {
  refId: string;
  status: 'received';
  programTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  createdAt: string;
}

export interface InquiryValidationError {
  field: string;
  message: string;
}

export interface ValidatedInquiryInput {
  parentName: string;
  phone: string;
  email: string;
  childAgeGroup: AgeGroup;
  programTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  message: string;
}

const DEFAULT_DATA_DIR = path.resolve(process.cwd(), 'data');
let writeChain: Promise<unknown> = Promise.resolve();

function getDataFilePath(dataDirOrFile = DEFAULT_DATA_DIR): string {
  if (dataDirOrFile.toLowerCase().endsWith('.json')) {
    return dataDirOrFile;
  }
  return path.join(dataDirOrFile, 'inquiries.json');
}

function normalizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function isAllowed<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === 'string' && (list as readonly string[]).includes(value);
}

export function validateInquiryPayload(
  raw: unknown
): { ok: true; data: ValidatedInquiryInput } | { ok: false; errors: InquiryValidationError[] } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, errors: [{ field: 'form', message: 'Invalid request payload.' }] };
  }

  const body = raw as Record<string, unknown>;
  const errors: InquiryValidationError[] = [];

  const parentName = normalizeText(body.parentName, 80);
  if (parentName.length < 2) {
    errors.push({ field: 'parentName', message: 'Please enter the parent or guardian name (at least 2 characters).' });
  }

  const rawPhone = normalizeText(body.phone, 24);
  const digits = rawPhone.replace(/\D/g, '');
  const phoneNormalized = digits.length === 10 ? `+91${digits}` : digits.length === 12 && digits.startsWith('91') ? `+${digits}` : rawPhone;
  const validIndianMobile =
    (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) ||
    (digits.length === 12 && /^91[6-9]\d{9}$/.test(digits)) ||
    (digits.length >= 10 && digits.length <= 13 && /^\+?\d[\d\s-]{8,20}$/.test(rawPhone));

  if (!validIndianMobile) {
    errors.push({ field: 'phone', message: 'Please enter a valid 10-digit Indian mobile or phone number.' });
  }

  const email = normalizeText(body.email, 120);
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.push({ field: 'email', message: 'Please enter a valid email address or leave it blank.' });
  }

  if (!isAllowed(AGE_GROUPS, body.childAgeGroup)) {
    errors.push({ field: 'childAgeGroup', message: 'Please select an age group.' });
  }

  if (!isAllowed(PROGRAM_TRACKS, body.programTrack)) {
    errors.push({ field: 'programTrack', message: 'Please select a preschool or day-care track.' });
  }

  if (!isAllowed(CARE_PREFERENCES, body.carePreference)) {
    errors.push({ field: 'carePreference', message: 'Please choose a care preference.' });
  }

  if (!isAllowed(CONTACT_MODES, body.contactMode)) {
    errors.push({ field: 'contactMode', message: 'Please select your preferred contact or visit mode.' });
  }

  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 800) : '';

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      parentName,
      phone: phoneNormalized,
      email,
      childAgeGroup: body.childAgeGroup as AgeGroup,
      programTrack: body.programTrack as ProgramTrack,
      carePreference: body.carePreference as CarePreference,
      contactMode: body.contactMode as ContactMode,
      message,
    },
  };
}

export async function readInquiries(dataDir = DEFAULT_DATA_DIR): Promise<StoredInquiry[]> {
  const filePath = getDataFilePath(dataDir);
  try {
    const content = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeInquiriesAtomic(items: StoredInquiry[], dataDir = DEFAULT_DATA_DIR): Promise<void> {
  const filePath = getDataFilePath(dataDir);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(items, null, 2)}\n`, 'utf8');
  await fs.rename(tempPath, filePath);
}

function generateReferenceId(existing: Set<string>): string {
  const year = new Date().getFullYear();
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  for (let attempt = 0; attempt < 16; attempt++) {
    let suffix = '';
    const bytes = crypto.randomBytes(5);
    for (let i = 0; i < 5; i++) {
      suffix += alphabet[bytes[i] % alphabet.length];
    }
    const candidate = `SKZ-${year}-${suffix}`;
    if (!existing.has(candidate)) {
      return candidate;
    }
  }
  return `SKZ-${year}-${Date.now().toString(36).toUpperCase()}`;
}

export function toPublicSummary(record: StoredInquiry): PublicInquirySummary {
  return {
    refId: record.refId,
    status: record.status,
    programTrack: record.programTrack,
    carePreference: record.carePreference,
    contactMode: record.contactMode,
    createdAt: record.createdAt,
  };
}

export function createInquiry(
  input: ValidatedInquiryInput,
  dataDir = DEFAULT_DATA_DIR
): Promise<PublicInquirySummary> {
  const task = writeChain.then(async () => {
    const existing = await readInquiries(dataDir);
    const ids = new Set(existing.map((entry) => entry.refId));
    const record: StoredInquiry = {
      refId: generateReferenceId(ids),
      status: 'received',
      ...input,
      createdAt: new Date().toISOString(),
    };
    existing.push(record);
    await writeInquiriesAtomic(existing, dataDir);
    return toPublicSummary(record);
  });

  writeChain = task.catch(() => undefined);
  return task;
}

export async function findPublicInquiry(
  refId: string,
  dataDir = DEFAULT_DATA_DIR
): Promise<PublicInquirySummary | null> {
  const normalized = refId.trim().toUpperCase();
  if (!/^SKZ-\d{4}-[A-Z0-9]{4,10}$/.test(normalized)) {
    return null;
  }
  const items = await readInquiries(dataDir);
  const match = items.find((entry) => entry.refId.toUpperCase() === normalized);
  return match ? toPublicSummary(match) : null;
}

export async function initInquiryStore(dataDir = DEFAULT_DATA_DIR): Promise<void> {
  const filePath = getDataFilePath(dataDir);
  try {
    await fs.access(filePath);
  } catch {
    await writeInquiriesAtomic([], dataDir);
  }
}
