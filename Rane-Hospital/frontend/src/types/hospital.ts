export interface CarePathway {
  id: string;
  code: string;
  audience: string;
  title: string;
  description: string;
  presetSubject: string;
  visitType: string;
  ctaLabel: string;
  featured: boolean;
}

export interface HospitalHighlight {
  id: string;
  title: string;
  description: string;
}

export interface ArrivalGuide {
  id: string;
  label: string;
  corridor: string;
  summary: string;
  landmarkTip: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HospitalProfile {
  name: string;
  shortName: string;
  categoryLabel: string;
  regionLabel: string;
  mapConfidencePct: number;
  address: {
    full: string;
    short: string;
    street: string;
    locality: string;
    pincode: string;
  };
  coordinates: {
    lat: number;
    lon: number;
  };
  mapLinks: {
    googleSearch: string;
    osmEmbed: string;
    googleEmbed: string;
  };
  contact: {
    mobile: string;
    mobileHref: string;
    email: string;
    emailHref: string;
    responsePromise: string;
  };
  socials: {
    facebook: string;
  };
  assets: {
    logo: string;
  };
  carePathways: CarePathway[];
  highlights: HospitalHighlight[];
  arrivalGuides: ArrivalGuide[];
  faqs: FaqItem[];
}

export interface InquiryFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  visitType: string;
  preferredDate: string;
  message: string;
}

export interface InquiryReceipt {
  reference: string;
  status: string;
  createdAt: string;
  summaryText: string;
  mailtoHref: string;
  latencyMs?: number;
  inquiry: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    visitType: string;
    preferredDate: string;
    message: string;
  };
}

export interface InquiryLookupResult {
  reference: string;
  status: string;
  subject: string;
  visitType: string;
  preferredDate: string;
  createdAt: string;
  latencyMs?: number;
}
