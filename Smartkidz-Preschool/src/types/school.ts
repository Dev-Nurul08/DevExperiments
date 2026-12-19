export type ProgramTrack =
  | 'Playgroup'
  | 'Nursery'
  | 'Junior KG (LKG)'
  | 'Senior KG (UKG)'
  | 'Day Care Support';

export type CarePreference =
  | 'Morning Preschool'
  | 'Preschool + Day Care'
  | 'Campus Visit & Counselling';

export type ContactMode =
  | 'In-Person Campus Tour'
  | 'Phone Callback'
  | 'Email Details';

export type AgeGroup =
  | '1.5 - 2.5 yrs'
  | '2.5 - 3.5 yrs'
  | '3.5 - 4.5 yrs'
  | '4.5 - 6 yrs'
  | 'Day Care Enquiry';

export interface SchoolProfile {
  name: string;
  shortName: string;
  emblemTitle: string;
  categoryLabel: string;
  addressLine: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  fullAddress: string;
  lat: number;
  lon: number;
  mapLink: string;
  mapConfidencePercent: number;
  mobileRaw: string;
  mobileDisplay: string;
  emails: string[];
  facebookUrl: string;
  domainLabel: string;
  logoUrl: string;
  timingsDisclosure: string;
}

export interface ProgramItem {
  id: string;
  track: ProgramTrack;
  suggestedAge: AgeGroup;
  code: string;
  stripeColor: string;
  tagline: string;
  summary: string;
  focusAreas: string[];
}

export interface InquiryDraft {
  programTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  childAgeGroup: AgeGroup;
}

export interface PublicInquirySummary {
  refId: string;
  status: 'received';
  programTrack: ProgramTrack;
  carePreference: CarePreference;
  contactMode: ContactMode;
  createdAt: string;
}
