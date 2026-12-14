import type { HospitalProfile } from "../types/hospital";

export const FALLBACK_HOSPITAL_PROFILE: HospitalProfile = {
  name: "Rane Hospital Multispeciality",
  shortName: "Rane Hospital",
  categoryLabel: "Multispeciality Hospital",
  regionLabel: "Pestom Sagar · Chembur West · Mumbai 400089",
  mapConfidencePct: 99.5,
  address: {
    full: "Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai, Maharashtra - 400089, India",
    short: "Pestom Sagar Rd No. 2, Chembur, Mumbai 400089",
    street: "Pestom Sagar Road No. 2",
    locality: "Pestom Sagar Colony · Chembur West, Mumbai",
    pincode: "400089"
  },
  coordinates: {
    lat: 19.069721,
    lon: 72.903713
  },
  mapLinks: {
    googleSearch: "https://www.google.com/maps/search/?api=1&query=19.069721,72.903713",
    osmEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=72.8992%2C19.0662%2C72.9082%2C19.0732&layer=mapnik&marker=19.069721%2C72.903713",
    googleEmbed:
      "https://maps.google.com/maps?q=Rane+Hospital+Multispeciality,+Chembur,+Mumbai&ll=19.069721,72.903713&z=16&output=embed"
  },
  contact: {
    mobile: "+91 93247 30004",
    mobileHref: "tel:+919324730004",
    email: "sandiprane1@gmail.com",
    emailHref: "mailto:sandiprane1@gmail.com",
    responsePromise: "Direct Patient Desk · Mumbai"
  },
  socials: {
    facebook: "https://www.facebook.com/103609368851205"
  },
  assets: {
    logo: "/01_facebook_profile.jpg"
  },
  carePathways: [
    {
      id: "opd-consultation",
      code: "PATHWAY 01",
      audience: "Outpatient Consultation & Review",
      title: "General & Specialist OPD Desk",
      description:
        "Schedule outpatient visits, share prior prescription summaries, or confirm doctor consultation slots directly with our reception desk.",
      presetSubject: "OPD Consultation Appointment Request",
      visitType: "OPD Consultation",
      ctaLabel: "Select & Enquire",
      featured: false
    },
    {
      id: "multispeciality-priority",
      code: "PATHWAY 02",
      audience: "Multispeciality & Coordinated Care",
      title: "Priority Multispeciality & Follow-Up",
      description:
        "Our dedicated coordination desk for comprehensive multispeciality care, specialist second opinions, and direct admission guidance in Chembur.",
      presetSubject: "Multispeciality Care & Priority Desk Inquiry",
      visitType: "Multispeciality Priority",
      ctaLabel: "Priority Callback",
      featured: true
    },
    {
      id: "family-diagnostics",
      code: "PATHWAY 03",
      audience: "Family Visits & Diagnostic Coordination",
      title: "Diagnostics & Patient Support Desk",
      description:
        "Reach our Chembur West reception before travelling for check-up coordination, visiting guidance, or family care queries.",
      presetSubject: "Diagnostic & Patient Support Inquiry",
      visitType: "Diagnostics & Support",
      ctaLabel: "Select & Enquire",
      featured: false
    }
  ],
  highlights: [
    {
      id: "pestom-sagar",
      title: "Pestom Sagar Rd No. 2 Access",
      description:
        "Situated inside Pestom Sagar Colony (Chembur West, Mumbai 400089), convenient for local residents and eastern suburb families."
    },
    {
      id: "direct-line",
      title: "Single-Tap Mobile Helpline",
      description:
        "Connect immediately with the hospital reception desk on +91 93247 30004 without navigating automated call mazes."
    },
    {
      id: "email-desk",
      title: "Direct Email Coordination",
      description:
        "Send clinical reports, referrals, or visit queries directly to sandiprane1@gmail.com with structured reference tracking."
    },
    {
      id: "gps-pin",
      title: "99.5% Verified GPS Accuracy",
      description:
        "Exact geolocation (19.069721, 72.903713) ensures cabs, ambulances, and visiting relatives reach the right lane."
    },
    {
      id: "transit-links",
      title: "Chembur & Tilak Nagar Reach",
      description:
        "Accessible from Tilak Nagar station, Chembur railway corridor, and the Eastern Express Highway via Amar Mahal."
    },
    {
      id: "trackable-id",
      title: "Trackable Reference Receipts",
      description:
        "Every inquiry submitted on this portal receives a unique RH reference code for transparent reception follow-up."
    }
  ],
  arrivalGuides: [
    {
      id: "rail",
      label: "Local Rail",
      corridor: "Harbour Line · Tilak Nagar & Chembur",
      summary:
        "Located in Pestom Sagar Colony near Tilak Nagar and Chembur Harbour Line stations, making short auto-rickshaw transfers straightforward.",
      landmarkTip: "Ask for Pestom Sagar Road No. 2, Chembur West (PIN 400089)."
    },
    {
      id: "highway",
      label: "Express Highway",
      corridor: "Eastern Express Highway · Amar Mahal",
      summary:
        "Direct turn-off from the Eastern Express Highway near Amar Mahal / Chheda Nagar into Pestom Sagar residential lanes.",
      landmarkTip: "Share GPS coordinates 19.069721, 72.903713 with your cab driver."
    },
    {
      id: "local",
      label: "Local Landmarks",
      corridor: "Pestom Sagar Colony · Chheda Nagar",
      summary:
        "Calm residential hospital street on Road No. 2 within Pestom Sagar Colony, M/W Ward, Chembur West, Mumbai.",
      landmarkTip: "Keep the Driver Direction Slip handy for exact lane guidance."
    }
  ],
  faqs: [
    {
      id: "appointment",
      question: "How can I request an outpatient appointment or consultation?",
      answer:
        "Choose a care pathway above to prefill the Direct Patient Desk form, or call +91 93247 30004 directly to speak with our reception team."
    },
    {
      id: "location",
      question: "What landmark should I share with a cab or ambulance driver?",
      answer:
        "Share 'Rane Hospital Multispeciality, Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai 400089' or open the high-contrast Driver Direction Slip in the Location section."
    },
    {
      id: "records",
      question: "Can I send referral notes or prior reports by email?",
      answer:
        "Yes. Submit an inquiry below to receive a Reference ID, then use the 'Send via Email App' button to attach summaries for sandiprane1@gmail.com."
    },
    {
      id: "tracking",
      question: "How do I check the status of a patient inquiry I submitted?",
      answer:
        "Every inquiry receives an instant Reference ID (e.g., RH-20261213-1234). Switch to the 'Track Reference' tab in the Contact section anytime."
    }
  ]
};
