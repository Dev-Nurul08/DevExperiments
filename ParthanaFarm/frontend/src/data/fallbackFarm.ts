import type { FarmProfile } from "../types/farm";

export const FALLBACK_FARM_PROFILE: FarmProfile = {
  name: "Prathana Farm",
  subtitle: "Weekend Home · Luxury Nature Farmhouse",
  tagline: "Prathana Farm – Best Farm in Vadodara",
  regionLabel: "Vadodara · Gujarat",
  domainDisplay: "prathanafarm.com",
  address: {
    full: "Prathana Farm, Vadodara, Gujarat, India",
    short: "Prathana Farm, Vadodara, Gujarat",
    locality: "Vadodara · Gujarat"
  },
  coordinates: {
    lat: 22.461037,
    lon: 73.18919,
    confidencePercent: 100
  },
  mapLinks: {
    googleSearch: "https://www.google.com/maps/search/?api=1&query=22.461037,73.18919",
    osmEmbed:
      "https://www.openstreetmap.org/export/embed.html?bbox=73.1792%2C22.4530%2C73.1992%2C22.4690&layer=mapnik&marker=22.461037%2C73.18919",
    googleEmbed: "https://maps.google.com/maps?q=22.461037,73.18919&z=15&output=embed"
  },
  contact: {
    mobilePrimary: "+91 92270 05500",
    mobilePrimaryHref: "tel:+919227005500",
    mobileSecondary: "+91 92270 05501",
    mobileSecondaryHref: "tel:+919227005501",
    bookingDesk: "+91 97261 01501",
    bookingDeskHref: "tel:+919726101501",
    email: "prathanafarm@gmail.com",
    emailHref: "mailto:prathanafarm@gmail.com",
    responsePromise: "Direct owner & event desk response"
  },
  socials: {
    facebook: "https://www.facebook.com/prathana.farm",
    facebookPageIdUrl: "https://www.facebook.com/100669298438799",
    instagram: "https://www.instagram.com/prathana_farm/"
  },
  about: {
    headline: "Welcome To Prathana Farm",
    eyebrow: "Luxury Nature Farmhouse in Vadodara",
    leadParagraph:
      "Our guests are drawn to the magic of nature, the slow pace of life, and relief from the pressures of modern living—a calm zen experience from arrival to final farewell.",
    bodyParagraph:
      "Prathana farmhouse sprawling across 1 lakh sq.Feet of lush greenery, our farmhouse in Vadodara encompasses 7 opulent rooms and 2 dining outlets.",
    extendedParagraph:
      "With an outdoor swimming pool, a rejuvenating tree house, a well-equipped play zone, and a special kids activity area, Prathana Farm is suited for leisure stays, destination weddings, and corporate off-sites."
  },
  metrics: [
    { id: "area", value: 100000, suffix: "", unit: "sq. ft.", label: "Lush Greenery Estate" },
    { id: "rooms", value: 7, suffix: "", unit: "Rooms", label: "Opulent AC & Non-AC" },
    { id: "dining", value: 2, suffix: "", unit: "Outlets", label: "On-Site Dining" },
    { id: "events", value: 4, suffix: "+", unit: "Zones", label: "Events & Party Plot" }
  ],
  assets: {
    logo: "/02_logo_clean.png",
    logoRaw: "/02_logo.jpg",
    profileCard: "/01_facebook_profile.jpg"
  },
  gallerySlides: [
    {
      id: "birthday-hall",
      code: "01",
      category: "Birthday Party",
      title: "Celebration Hall & Stage Setup",
      caption:
        "Indoor celebration space tailored for birthday parties, DJ setups, and round-table family gatherings.",
      image: "/03_archived_image.jpg",
      alt: "Birthday party celebration hall setup at Prathana Farm Vadodara",
      highlight: "Party Plot + Indoor Banquet"
    },
    {
      id: "anniversary-lawn",
      code: "02",
      category: "Wedding Anniversary",
      title: "Lush Flourished Garden Lawn",
      caption:
        "Open green garden landscapes designed for wedding anniversaries, engagement ceremonies, and evening receptions.",
      image: "/04_archived_image.jpg",
      alt: "Wedding anniversary outdoor garden gathering at Prathana Farm",
      highlight: "1 Lakh Sq. Ft. Greenery"
    },
    {
      id: "corporate-offsite",
      code: "03",
      category: "Corporate Events",
      title: "Corporate Off-Sites & Team Meets",
      caption:
        "Peaceful out-of-city retreat in Vadodara combining team sessions, 2 dining outlets, and overnight stay comfort.",
      image: "/05_archived_image.jpg",
      alt: "Corporate team meeting and off-site session for Prathana Farm",
      highlight: "7 Rooms · 2 Dining Outlets"
    },
    {
      id: "weekend-emblem",
      code: "04",
      category: "Weekend Home",
      title: "Prathana Farm Official Desk Card",
      caption:
        "Verified Weekend Home emblem and direct desk contacts: +91 92270 05500, +91 92270 05501, and prathanafarm@gmail.com.",
      image: "/01_facebook_profile.jpg",
      alt: "Prathana Farm Weekend Home official emblem and contact details",
      highlight: "Pool · Tree House · Play Zone"
    }
  ],
  bookingPackages: [
    {
      id: "weekend-home-stay",
      code: "PACKAGE 01",
      audience: "Families & Small Retreats",
      title: "Weekend Home & Room Stay",
      description:
        "Leisure stay across our 7 opulent AC & Non-AC rooms with access to the outdoor swimming pool, tree house, play zone, and 2 dining outlets.",
      recommendedRooms: 4,
      recommendedDays: 2,
      presetSubject: "Weekend Home Stay Inquiry — Rooms & Leisure Access",
      ctaLabel: "Configure & Enquire",
      featured: false
    },
    {
      id: "full-estate-celebration",
      code: "PACKAGE 02 · SIGNATURE",
      audience: "Destination Weddings, Engagements & Milestone Parties",
      title: "Complete Farmhouse & Party Plot Buyout",
      description:
        "Full 1 lakh sq. ft. estate exclusivity combining the flourished garden lawn, party plot, all 7 rooms, pool, kids zone, and dedicated parking.",
      recommendedRooms: 7,
      recommendedDays: 2,
      presetSubject: "Signature Full Estate Buyout — Event & 7 Rooms Inquiry",
      ctaLabel: "Select Signature Buyout",
      featured: true
    },
    {
      id: "corporate-offsite-day",
      code: "PACKAGE 03",
      audience: "Teams, Conferences & Off-Sites",
      title: "Corporate Off-Site & Day Celebration",
      description:
        "Dedicated garden and indoor gathering space in serene Vadodara greenery with 2 dining outlets and hassle-free group parking.",
      recommendedRooms: 3,
      recommendedDays: 1,
      presetSubject: "Corporate Off-Site & Group Gathering Inquiry",
      ctaLabel: "Configure & Enquire",
      featured: false
    }
  ],
  facilities: [
    {
      id: "garden",
      code: "01",
      title: "Well Flourished Garden Area",
      description:
        "Sprawling across 1 lakh sq. ft. of balmy, manicured greenery to keep celebrations green and graceful."
    },
    {
      id: "rooms",
      code: "02",
      title: "7 Opulent Rooms (AC & Non-AC)",
      description:
        "Comfortable overnight accommodation equipped with essential amenities for weekend homes and wedding guests."
    },
    {
      id: "pool-treehouse",
      code: "03",
      title: "Outdoor Swimming Pool & Tree House",
      description:
        "Relax beside the outdoor swimming pool or unwind inside the rejuvenating tree house amid natural landscapes."
    },
    {
      id: "dining",
      code: "04",
      title: "2 Dining Outlets",
      description:
        "Two on-site dining spaces designed to host relaxed family meals, birthday feasts, and corporate catering."
    },
    {
      id: "kids-play",
      code: "05",
      title: "Play Zone & Special Kids Activity Area",
      description:
        "Dedicated well-equipped play zone and children's activity area so families enjoy every celebration stress-free."
    },
    {
      id: "parking-plot",
      code: "06",
      title: "Party Plot & Dedicated Parking",
      description:
        "One-stop party plot destination backed by a huge, hassle-free dedicated parking area for guest convoys."
    }
  ],
  arrivalGuides: [
    {
      id: "gps-route",
      label: "Direct GPS",
      corridor: "Verified Pin · 22.461037, 73.18919",
      summary:
        "Use our verified GPS coordinates (22.461037, 73.18919) for accurate turn-by-turn navigation directly to Prathana Farm in Vadodara, Gujarat.",
      landmarkTip: "Tap 'Copy GPS Pin' or open Google Maps straight from the Location dock before departing."
    },
    {
      id: "family-convoy",
      label: "Event Guests",
      corridor: "Hassle-Free Dedicated Parking",
      summary:
        "Arriving with family cars or celebration buses? Our huge dedicated parking area accommodates smooth guest arrival and exit.",
      landmarkTip: "Share the Driver Direction Card modal or call +91 92270 05500 for arrival assistance."
    },
    {
      id: "weekend-check",
      label: "Desk Support",
      corridor: "Direct Owner & Desk Coordination",
      summary:
        "Before heading out for a weekend stay or venue walkthrough, confirm timings directly with our desk on +91 92270 05500 or +91 97261 01501.",
      landmarkTip: "Written event plans can also be sent to prathanafarm@gmail.com."
    }
  ],
  faqs: [
    {
      id: "events",
      question: "What events and celebrations can we host at Prathana Farm?",
      answer:
        "Prathana Farm hosts Birthday Parties, Wedding Anniversaries, Engagement Events, Destination Weddings, Corporate Off-Sites, and relaxed family Weekend Home stays across 1 lakh sq. ft. of lush greenery."
    },
    {
      id: "rooms-facilities",
      question: "How many rooms and leisure amenities are available on-site?",
      answer:
        "The property encompasses 7 opulent AC & Non-AC rooms, 2 dining outlets, a well flourished garden area, an outdoor swimming pool, a rejuvenating tree house, a play zone, a special kids activity area, and dedicated parking."
    },
    {
      id: "rates-visit",
      question: "How do I request availability, pricing, or a property tour?",
      answer:
        "Use the Event & Stay Configurator above to tailor your occasion, rooms, and preferred dates, then submit an inquiry for an instant Reference ID—or call +91 92270 05500 / +91 92270 05501 / +91 97261 01501 directly."
    },
    {
      id: "tracking",
      question: "How can I track an inquiry after submitting it?",
      answer:
        "Every submitted inquiry generates a trackable Reference ID (PF-YYYYMMDD-XXXX). Switch to the 'Track Reference' tab in the Contact Desk section anytime to verify your submission status."
    }
  ]
};
