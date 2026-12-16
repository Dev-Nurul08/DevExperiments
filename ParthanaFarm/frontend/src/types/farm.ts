export interface FarmMetric {
  id: string;
  value: number;
  suffix: string;
  unit: string;
  label: string;
}

export interface GallerySlide {
  id: string;
  code: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  highlight: string;
}

export interface BookingPackage {
  id: string;
  code: string;
  audience: string;
  title: string;
  description: string;
  recommendedRooms: number;
  recommendedDays: number;
  presetSubject: string;
  ctaLabel: string;
  featured: boolean;
}

export interface FarmFacility {
  id: string;
  code: string;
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

export interface FarmProfile {
  name: string;
  subtitle: string;
  tagline: string;
  regionLabel: string;
  domainDisplay: string;
  address: {
    full: string;
    short: string;
    locality: string;
  };
  coordinates: {
    lat: number;
    lon: number;
    confidencePercent: number;
  };
  mapLinks: {
    googleSearch: string;
    osmEmbed: string;
    googleEmbed: string;
  };
  contact: {
    mobilePrimary: string;
    mobilePrimaryHref: string;
    mobileSecondary: string;
    mobileSecondaryHref: string;
    bookingDesk: string;
    bookingDeskHref: string;
    email: string;
    emailHref: string;
    responsePromise: string;
  };
  socials: {
    facebook: string;
    facebookPageIdUrl: string;
    instagram: string;
  };
  about: {
    headline: string;
    eyebrow: string;
    leadParagraph: string;
    bodyParagraph: string;
    extendedParagraph: string;
  };
  metrics: FarmMetric[];
  assets: {
    logo: string;
    logoRaw: string;
    profileCard: string;
  };
  gallerySlides: GallerySlide[];
  bookingPackages: BookingPackage[];
  facilities: FarmFacility[];
  arrivalGuides: ArrivalGuide[];
  faqs: FaqItem[];
}

export interface InquiryRequestPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  eventType: string;
  guests: number;
  rooms: number;
  checkin: string;
  checkout: string;
  message: string;
}

export interface InquirySuccessResponse {
  reference: string;
  status: string;
  createdAt: string;
  summaryText: string;
  mailtoHref: string;
  inquiry: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    eventType: string;
    guests: number | null;
    rooms: number | null;
    stayDates: string;
    message: string;
  };
}

export interface InquiryStatusResponse {
  reference: string;
  status: string;
  subject: string;
  eventType: string;
  stayDates: string;
  createdAt: string;
}
