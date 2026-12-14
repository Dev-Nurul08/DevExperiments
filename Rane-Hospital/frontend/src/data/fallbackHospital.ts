import type { HospitalProfile } from "../types/hospital";

export const FALLBACK_HOSPITAL_PROFILE: HospitalProfile = {
  name: "Rane Hospital Multispeciality",
  shortName: "Rane Hospital",
  categoryLabel: "Multispeciality Hospital",
  regionLabel: "Pestom Sagar · Chembur West · Mumbai 400089",
  mapConfidencePct: 99.5,
  address: {
    full: "37, Pestom Sagar Road Number 2, Chembur West, Mumbai, Maharashtra - 400089, India",
    short: "37, Pestom Sagar Rd No. 2, Chembur West, Mumbai 400089",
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
      "https://maps.google.com/maps?q=Rane%20Hospital%20%26%20Mumbai%20Heart%20Clinic&t=m&z=13&output=embed&iwloc=near"
  },
  contact: {
    mobile: "+91 93247 30004",
    mobileHref: "tel:+919324730004",
    appointmentPhone: "+91 85919 95446",
    appointmentHref: "tel:+918591995446",
    landline: "022-35130080 / 81 / 82 / 83",
    landlineHref: "tel:02235130080",
    whatsappHref: "https://api.whatsapp.com/send?phone=918591995446",
    email: "sandiprane1@gmail.com",
    emailHref: "mailto:sandiprane1@gmail.com",
    infoEmail: "info@ranehospital.com",
    infoEmailHref: "mailto:info@ranehospital.com",
    responsePromise: "24×7 Emergency & Direct Reception · Mumbai"
  },
  socials: {
    facebook: "https://www.facebook.com/people/Rane-Hospital-Multispeciality/100076122800279/?mibextid=ZbWKwL",
    facebookPage: "https://www.facebook.com/103609368851205",
    linkedin: "https://www.linkedin.com/company/rane-multi-speciality-hospital",
    instagram: "https://www.instagram.com/ranehospitalpvtltd/",
    youtube: "https://www.youtube.com/@kardiac2474"
  },
  portals: {
    driefcaseUrl: "https://appointments.driefcase.com/1c102",
    officialWebsite: "https://ranehospital.com/"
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
        "Schedule outpatient visits across 19 specialities, share prior prescription summaries, or confirm doctor slots directly with reception.",
      presetSubject: "OPD Consultation Appointment Request",
      visitType: "OPD Consultation",
      ctaLabel: "Select & Enquire",
      featured: false
    },
    {
      id: "multispeciality-priority",
      code: "PATHWAY 02",
      audience: "Cardiac & Multispeciality Care",
      title: "Priority Cardiac & Multispeciality Desk",
      description:
        "Direct coordination desk for Dr. Sandip Rane's interventional cardiology clinic, 24×7 critical care, second opinions, and planned admissions.",
      presetSubject: "Priority Cardiac & Multispeciality Inquiry",
      visitType: "Multispeciality Priority",
      ctaLabel: "Priority Callback",
      featured: true
    },
    {
      id: "family-diagnostics",
      code: "PATHWAY 03",
      audience: "Cathlab, Diagnostics & Rehab",
      title: "Diagnostics, Rehab & Support Desk",
      description:
        "Reach our Chembur West reception before travelling for Cathlab imaging, pathology check-ups, or cardiac rehabilitation scheduling.",
      presetSubject: "Diagnostic & Rehabilitation Support Inquiry",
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
        "Located at 37, Pestom Sagar Road Number 2, Chembur West, Mumbai 400089 with direct access from Eastern Express Highway."
    },
    {
      id: "direct-line",
      title: "24×7 Emergency & Appointment Lines",
      description:
        "Call Emergency +91 93247 30004 anytime, Appointment Desk +91 85919 95446, or Reception 022-35130080/81/82/83."
    },
    {
      id: "email-desk",
      title: "Direct Email Coordination",
      description:
        "Send clinical reports or referrals to info@ranehospital.com or sandiprane1@gmail.com with instant RH reference tracking."
    },
    {
      id: "gps-pin",
      title: "99.5% Verified GPS Accuracy",
      description:
        "Exact geolocation (19.069721, 72.903713) ensures ambulances, cabs, and visiting relatives reach the right gate."
    },
    {
      id: "nabh-quality",
      title: "NABH & Kayakalp Recognized",
      description:
        "Certified under NABH Entry Level Standards (PEH-2019-0962) and honored with Kayakalp cleanliness and safety accreditation."
    },
    {
      id: "legacy-1987",
      title: "Serving Since 1987 (40+ Years)",
      description:
        "Four decades of cardiac care, clinical ethics research, and community outreach across Chembur and Mumbai."
    }
  ],
  arrivalGuides: [
    {
      id: "rail",
      label: "Local Rail",
      corridor: "Harbour Line · Tilak Nagar & Chembur",
      summary:
        "Located in Pestom Sagar Colony near Tilak Nagar and Chembur Harbour Line stations, making short auto-rickshaw transfers straightforward.",
      landmarkTip: "Ask for 37, Pestom Sagar Road No. 2, Chembur West (PIN 400089)."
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
      corridor: "Pestom Sagar Colony · Mumbai Heart Clinic",
      summary:
        "Associated with Mumbai Heart Clinic on Road No. 2 within Pestom Sagar Colony, M/W Ward, Chembur West, Mumbai.",
      landmarkTip: "Keep the Driver Direction Slip handy for exact lane guidance."
    }
  ],
  faqs: [
    {
      id: "appointment",
      question: "How can I book an outpatient appointment or specialist slot?",
      answer:
        "Book online in minutes through our Request Consultation form, use the external Driefcase Portal, call +91 85919 95446, or dial 022-35130080/81/82/83."
    },
    {
      id: "emergency",
      question: "What number should I call for 24×7 cardiac or trauma emergencies?",
      answer:
        "Call our 24×7 emergency desk immediately on +91 93247 30004. Our Chembur West campus operates emergency and critical cardiac support round the clock."
    },
    {
      id: "location",
      question: "What landmark should I share with a cab or ambulance driver?",
      answer:
        "Share 'Rane Hospital Pvt. Ltd., 37, Pestom Sagar Road No. 2, Chembur West, Mumbai 400089' or open the high-contrast Driver Direction Slip on our Contact page."
    },
    {
      id: "records",
      question: "Can I send referral notes or prior reports by email?",
      answer:
        "Yes. Submit an appointment or inquiry here to generate a tracked RH Reference ID, then send prior reports to info@ranehospital.com or sandiprane1@gmail.com."
    }
  ]
};
