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
    appointmentPhone: string;
    appointmentHref: string;
    landline: string;
    landlineHref: string;
    whatsappHref: string;
    email: string;
    emailHref: string;
    infoEmail: string;
    infoEmailHref: string;
    responsePromise: string;
  };
  socials: {
    facebook: string;
    facebookPage: string;
    linkedin: string;
    instagram: string;
    youtube: string;
  };
  portals: {
    driefcaseUrl: string;
    officialWebsite: string;
  };
  assets: {
    logo: string;
  };
  carePathways: CarePathway[];
  highlights: HospitalHighlight[];
  arrivalGuides: ArrivalGuide[];
  faqs: FaqItem[];
}

export interface DoctorItem {
  id: string;
  name: string;
  qualification: string;
  department: string;
  isCoreTeam: boolean;
  photo: string;
  bio: string;
}

export interface SpecialityItem {
  slug: string;
  name: string;
  image: string;
  summary: string;
  details: string[];
  doctorIds: string[];
}

export interface GalleryPlate {
  id: string;
  title: string;
  category: string;
  src: string;
}

export interface CsrGalleryGroup {
  id: string;
  title: string;
  photos: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  sections: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  isShort: boolean;
  thumbnail: string;
  embedUrl: string;
  watchUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  department: string;
}

export interface HospitalCatalog {
  assets: {
    building: string;
    heartHero: string;
    middayArticle: string;
    reviewQr: string;
    nabhCert: string;
    nabhLogo: string;
    kayakalpCert: string;
    research1: string;
    research2: string;
  };
  contacts: {
    hospitalName: string;
    tagline: string;
    established: number;
    yearsLegacy: string;
    hours: string;
    address: {
      line1: string;
      line2: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
      formatted: string;
    };
    phones: {
      emergency: string;
      emergencyTel: string;
      appointment: string;
      appointmentTel: string;
      landline: string;
      landlineTel: string;
      whatsappUrl: string;
    };
    emails: {
      primary: string;
      secondary: string;
    };
    coordinates: {
      lat: number;
      lon: number;
      mapConfidencePct: number;
    };
    maps: {
      embedUrl: string;
      directionsUrl: string;
      openStreetMapUrl: string;
    };
    portals: {
      driefcaseUrl: string;
      driefcaseLabel: string;
      officialWebsite: string;
    };
    social: {
      linkedin: string;
      facebook: string;
      instagram: string;
      youtube: string;
    };
  };
  about: {
    headline: string;
    summary: string;
    secondary: string;
    pillars: string[];
    strengths: string[];
    chairman: {
      name: string;
      credentials: string;
      message: string;
    };
    middayArticle: {
      publication: string;
      title: string;
      excerpt: string;
      image: string;
      url: string;
    };
  };
  certificates: CertificateItem[];
  research: {
    title: string;
    overview: string;
    focus: string;
    committee: string;
    projects: {
      title: string;
      tag: string;
      description: string;
    }[];
    images: {
      id: string;
      caption: string;
      src: string;
    }[];
  };
  csrInfo: {
    title: string;
    overview: string;
    initiatives: {
      id: string;
      title: string;
      subtitle: string;
      paragraphs: string[];
      videoIds: string[];
    }[];
  };
  doctors: DoctorItem[];
  specialities: SpecialityItem[];
  gallery: GalleryPlate[];
  csrGalleries: CsrGalleryGroup[];
  blogs: BlogArticle[];
  testimonials: TestimonialItem[];
  videos: VideoItem[];
}

export interface InquiryFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  visitType: string;
  department?: string;
  doctorName?: string;
  preferredDate: string;
  message: string;
}

export interface InquiryPrefill {
  subject: string;
  visitType: string;
  department?: string;
  doctorName?: string;
  message?: string;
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
    department?: string;
    doctorName?: string;
    preferredDate: string;
    message: string;
  };
}

export interface InquiryLookupResult {
  reference: string;
  status: string;
  subject: string;
  visitType: string;
  department?: string;
  doctorName?: string;
  preferredDate: string;
  createdAt: string;
  latencyMs?: number;
}
