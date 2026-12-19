import type { HospitalProfile } from "../types/hospital";

export const FALLBACK_HOSPITAL_PROFILE: HospitalProfile = {
  name: "Rainbow Hospital",
  shortName: "Rainbow Hospital",
  categoryLabel: "Hospital · Samratnagar, Nanded",
  regionLabel: "Anna Bhau Sathe Chowk, Samratnagar · Nanded 431602",
  mapConfidencePct: 95.4,
  address: {
    full: "Anna Bhau Sathe Chowk, Samratnagar, Nanded, Maharashtra - 431602, India",
    short: "Anna Bhau Sathe Chowk, Samratnagar, Nanded 431602",
    street: "Anna Bhau Sathe Chowk, Samratnagar",
    locality: "Samratnagar, Nanded",
    city: "Nanded",
    state: "Maharashtra",
    pincode: "431602"
  },
  coordinates: {
    lat: 19.162406,
    lon: 77.318367
  },
  mapLinks: {
    googleSearch: "https://www.google.com/maps/search/?api=1&query=19.162406,77.318367",
    osmEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.3139%2C19.1589%2C77.3229%2C19.1659&layer=mapnik&marker=19.162406%2C77.318367",
    googleEmbed:
      "https://maps.google.com/maps?q=Rainbow+Hospital,+Anna+Bhau+Sathe+Chowk,+Samratnagar,+Nanded+431602&ll=19.162406,77.318367&z=16&output=embed"
  },
  contact: {
    mobile: "+91 73877 89060",
    mobileRaw: "+917387789060",
    mobileHref: "tel:+917387789060",
    email: "rainbowhospitalnanded@gmail.com",
    emailHref: "mailto:rainbowhospitalnanded@gmail.com",
    responsePromise: "Direct Reception Desk · Samratnagar, Nanded"
  },
  socials: {
    facebook: "https://www.facebook.com/112778814735146"
  },
  website: {
    listed: "https://www.rainbowhospitalnanded.in/",
    domainDisplay: "rainbowhospitalnanded.in"
  },
  assets: {
    logo: "/01_facebook_profile.jpg"
  },
  carePathways: [
    {
      id: "consultation-timings",
      code: "PATHWAY 01",
      audience: "Outpatient Visit & Timings Check",
      title: "Consultation & Timings Desk",
      description:
        "Confirm current OPD consultation slots, visiting hours, and walk-in desk guidance directly with our Samratnagar reception before travelling.",
      presetSubject: "Consultation & OPD Timings Inquiry",
      visitType: "Consultation & Timings",
      ctaLabel: "Select & Enquire",
      featured: false
    },
    {
      id: "family-care-desk",
      code: "PATHWAY 02",
      audience: "Mother, Child & Family Care Support",
      title: "Family, Mother & Child Care Desk",
      description:
        "Rooted in Rainbow Hospital's mother-and-child care emblem — connect directly with our Nanded reception team for family visit guidance and priority callback.",
      presetSubject: "Family & Mother-Child Care Desk Inquiry",
      visitType: "Family Care Desk",
      ctaLabel: "Request Priority Callback",
      featured: true
    },
    {
      id: "patient-assistance",
      code: "PATHWAY 03",
      audience: "Direct Reception & Route Support",
      title: "Patient Assistance & Arrival Desk",
      description:
        "Need immediate helpline contact, route clarity near Anna Bhau Sathe Chowk, or follow-up on a submitted inquiry? Connect directly with our Nanded desk.",
      presetSubject: "Patient Assistance & Arrival Inquiry",
      visitType: "Patient Assistance",
      ctaLabel: "Select & Enquire",
      featured: false
    }
  ],
  highlights: [
    {
      id: "address",
      title: "Anna Bhau Sathe Chowk Address",
      description:
        "Centrally positioned at Anna Bhau Sathe Chowk, Samratnagar, Nanded (431602) for clear local access."
    },
    {
      id: "helpline",
      title: "Direct Mobile Reception",
      description:
        "Call +91 73877 89060 directly to speak with Rainbow Hospital reception without intermediary call routing."
    },
    {
      id: "email",
      title: "Official Email Correspondence",
      description:
        "Share written visit requests or questions directly with rainbowhospitalnanded@gmail.com and receive a tracked Reference ID."
    },
    {
      id: "gps",
      title: "95.4% Verified GPS Pin",
      description:
        "High-confidence coordinates (19.162406, 77.318367) ensure auto-rickshaws, cabs, and family vehicles reach the entrance smoothly."
    },
    {
      id: "crest",
      title: "Mother & Child Care Crest",
      description:
        "Our verified emblem of protective hands cradling mother and child reflects attentive, family-first hospital care."
    },
    {
      id: "tracking",
      title: "Trackable RBH Reference Desk",
      description:
        "Every inquiry submitted through the reception form issues a unique RBH-YYYYMMDD-XXXX code for instant status checks."
    }
  ],
  arrivalGuides: [
    {
      id: "auto-cab",
      label: "Auto & Cab",
      corridor: "Samratnagar Central Corridor",
      summary:
        "Share 'Rainbow Hospital, Anna Bhau Sathe Chowk, Samratnagar' with any local Nanded auto-rickshaw or cab driver for direct drop-off.",
      landmarkTip: "Right at Anna Bhau Sathe Chowk in Samratnagar, Nanded 431602."
    },
    {
      id: "rail-bus",
      label: "Rail & Bus",
      corridor: "Nanded City Transit Approach",
      summary:
        "Conveniently reachable from Nanded railway and state transport bus hubs by heading toward Samratnagar via verified GPS navigation.",
      landmarkTip: "Set navigation pin to 19.162406, 77.318367 or open Google Maps directly below."
    },
    {
      id: "landmark",
      label: "Local Landmark",
      corridor: "Anna Bhau Sathe Chowk · 431602",
      summary:
        "Located in the well-known Samratnagar residential and civic zone of Nanded. Open the Driver Direction Card anytime for full-screen bold print.",
      landmarkTip: "Tap 'Driver Direction Card' above to show bold address text to your driver."
    }
  ],
  faqs: [
    {
      id: "timings",
      question: "How can I confirm current consultation hours before visiting?",
      answer:
        "Because OPD and doctor schedules can change, we never publish unverified timings. Please call +91 73877 89060 or submit a quick inquiry below so our reception desk confirms today's live hours directly."
    },
    {
      id: "directions",
      question: "What landmark should I tell my auto or taxi driver in Nanded?",
      answer:
        "Ask for Rainbow Hospital at Anna Bhau Sathe Chowk, Samratnagar, Nanded 431602. You can also copy the verified GPS coordinates (19.162406, 77.318367) or open the Driver Direction Card."
    },
    {
      id: "contact",
      question: "How do I reach Rainbow Hospital by phone, email, or Facebook?",
      answer:
        "Call +91 73877 89060 for direct reception support, email rainbowhospitalnanded@gmail.com, or visit our verified Facebook profile linked in the footer."
    },
    {
      id: "tracking",
      question: "How can I track an inquiry I submitted on this website?",
      answer:
        "Every submitted form generates a unique Reference ID (e.g., RBH-20261218-1234). Switch to the 'Track Reference' tab in the Contact section anytime to check its status."
    }
  ]
};
