export interface SchoolFacultyMember {
  name: string;
  role: string;
  qualification: string;
  category: 'Leadership' | 'Faculty' | 'Residential Care';
}

export interface SchoolProgram {
  id: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
}

export interface SchoolFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SchoolActivity {
  id: string;
  title: string;
  category: string;
  description: string;
}

export interface SchoolTestimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
}

export interface SchoolTiming {
  days: string;
  hours: string;
  note?: string;
}

export interface SchoolProfile {
  name: string;
  shortName: string;
  locality: string;
  categoryLabel: string;
  curriculumNote: string;
  address: {
    street: string;
    landmark: string;
    postOffice: string;
    policeStation: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    formatted: string;
  };
  coordinates: {
    lat: number;
    lon: number;
    mapLink: string;
    confidenceLabel: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
  };
  socials: {
    facebook: string;
    facebookVideo: string;
    instagram: string;
    twitter: string;
  };
  archiveMeta: {
    previousDomain: string;
    snapshotDate: string;
  };
  mission: string;
  principalMessage: {
    salutation: string;
    paragraphs: string[];
    signatories: string;
  };
  timings: SchoolTiming[];
  pillars: SchoolFeature[];
  programs: SchoolProgram[];
  faculty: SchoolFacultyMember[];
  activities: SchoolActivity[];
  archivedNotices: { title: string; dateLabel: string }[];
  testimonials: SchoolTestimonial[];
}

export interface InquiryPayload {
  parentName: string;
  studentName?: string;
  phone: string;
  email?: string;
  program: string;
  supportMode: 'Day Scholar (08:00 AM - 02:00 PM)' | 'Hostel / Residential Care';
  inquiryType: 'New Admission Enquiry' | 'Parent-Teacher / Campus Visit' | 'TC / School Records Query';
  gradeLevel?: string;
  message?: string;
}

export interface InquiryReceipt {
  referenceId: string;
  status: string;
  submittedAt: string;
  program: string;
  supportMode: InquiryPayload['supportMode'];
  inquiryType: InquiryPayload['inquiryType'];
  preferredWindow: string;
}
