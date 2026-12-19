import type { ProgramItem, SchoolProfile } from '../types/school';

export const FALLBACK_SCHOOL_PROFILE: SchoolProfile = {
  name: 'Smartkidz Preschool, Borhadewadi, Moshi',
  shortName: 'Smartkidz Preschool',
  emblemTitle: 'Vision Smart Kidz Pre-School',
  categoryLabel: 'Preschool & Day Care',
  addressLine: '111/9 Moshi Road',
  locality: 'Borhadewadi, Moshi',
  city: 'Pimpri-Chinchwad',
  state: 'Maharashtra',
  pincode: '412105',
  fullAddress: '111/9 Moshi Road, Borhadewadi, Moshi, Pimpri-Chinchwad, Maharashtra 412105',
  lat: 18.668434,
  lon: 73.833515,
  mapLink: 'https://www.google.com/maps/search/?api=1&query=18.668434,73.833515',
  mapConfidencePercent: 97.1,
  mobileRaw: '+917385309930',
  mobileDisplay: '+91 73853 09930',
  emails: ['esmartkidzpune@gmail.com'],
  facebookUrl: 'https://www.facebook.com/104838935639766',
  domainLabel: 'smartkidzpune.com',
  logoUrl: '/assets/smartkidz-logo.jpg',
  timingsDisclosure:
    'Batch timings, age cutoffs, and fee details are shared directly by the campus office upon enquiry or visit.',
};

export const PROGRAM_CATALOG: ProgramItem[] = [
  {
    id: 'playgroup',
    track: 'Playgroup',
    suggestedAge: '1.5 - 2.5 yrs',
    code: 'STAGE 01',
    stripeColor: '#0D5BA6',
    tagline: 'Gentle First Step into Social & Sensory Discovery',
    summary:
      'Designed for toddlers stepping into a cheerful preschool group for the first time, building comfort, rhythm, and early communication.',
    focusAreas: [
      'Sensory play & tactile recognition',
      'Action songs & social comfort',
      'Fine motor coordination basics',
    ],
  },
  {
    id: 'nursery',
    track: 'Nursery',
    suggestedAge: '2.5 - 3.5 yrs',
    code: 'STAGE 02',
    stripeColor: '#C41236',
    tagline: 'Curiosity, Vocabulary & Pre-Writing Readiness',
    summary:
      'Encourages young learners to observe, ask questions, recognize shapes and sounds, and build joyful classroom habits.',
    focusAreas: [
      'Phonetic sounds & picture stories',
      'Number sense & pattern sorting',
      'Art, craft & guided group play',
    ],
  },
  {
    id: 'jrkg',
    track: 'Junior KG (LKG)',
    suggestedAge: '3.5 - 4.5 yrs',
    code: 'STAGE 03',
    stripeColor: '#D95F02',
    tagline: 'Early Literacy, Numeracy & Expressive Confidence',
    summary:
      'Strengthens foundational reading readiness, conversational expression, and structured activity habits in a supportive setting.',
    focusAreas: [
      'Letter formation & sight words',
      'Hands-on counting & logic games',
      'Show-and-tell & peer teamwork',
    ],
  },
  {
    id: 'srkg',
    track: 'Senior KG (UKG)',
    suggestedAge: '4.5 - 6 yrs',
    code: 'STAGE 04',
    stripeColor: '#7A1288',
    tagline: 'Confident Readiness for Primary School',
    summary:
      'Prepares children smoothly for Grade 1 expectations through independent thinking, reading comprehension, and structured writing.',
    focusAreas: [
      'Sentence building & joyful reading',
      'Foundational addition & reasoning',
      'Independent classroom confidence',
    ],
  },
  {
    id: 'daycare',
    track: 'Day Care Support',
    suggestedAge: 'Day Care Enquiry',
    code: 'CARE TRACK',
    stripeColor: '#5E8508',
    tagline: 'Reliable Post-Preschool Care for Working Families',
    summary:
      'Structured day-care supervision aligned with preschool schedules so families around Moshi Road have dependable local support.',
    focusAreas: [
      'Supervised rest & afternoon routine',
      'Guided play & calm engagement',
      'Direct parent office coordination',
    ],
  },
];

export const CAMPUS_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Preschool & Day Care Together',
    detail:
      'Registered under Day Care & Preschool, letting parents coordinate early childhood learning and daily care from a single neighbourhood campus.',
    tag: 'Verified Category',
  },
  {
    index: '02',
    title: 'Borhadewadi · Moshi Road Access',
    detail:
      'Positioned at 111/9 Moshi Road in Pimpri-Chinchwad (PIN 412105), convenient for families commuting across Borhadewadi, Moshi, and Bhosari.',
    tag: '111/9 Moshi Road',
  },
  {
    index: '03',
    title: 'Direct Campus Desk Reach',
    detail:
      'Speak straight with the school desk on +91 73853 09930 or email esmartkidzpune@gmail.com without aggregator call-centre delays.',
    tag: 'Direct Line',
  },
  {
    index: '04',
    title: 'Transparent In-Person Walkthroughs',
    detail:
      'Parents are encouraged to book a visit to see the campus firsthand and confirm current batch timings, age guidelines, and fee details directly.',
    tag: 'Honest Guidance',
  },
  {
    index: '05',
    title: 'GPS-Pinned Drop-Off Accuracy',
    detail:
      'High-confidence coordinates (18.668434° N, 73.833515° E · 97.1% pin accuracy) help first-time visiting parents and family pickups arrive easily.',
    tag: '97.1% Map Pin',
  },
  {
    index: '06',
    title: 'Trackable Online Enquiry ID',
    detail:
      'Every admission or campus visit request generates a dedicated SKZ Reference ID so parents can check submission status anytime.',
    tag: 'Instant Ref ID',
  },
];

export const ARRIVAL_ROUTES = [
  {
    id: 'moshi',
    label: 'Moshi & Spine Road',
    corridor: 'Via Moshi Road -> Borhadewadi',
    summary:
      'Approach directly along Moshi Road toward the Borhadewadi residential pocket. Look for address parcel 111/9 Moshi Road (PIN 412105) using the GPS pin.',
    pinTip: 'Use "Copy GPS" or open Google Maps directly to navigate straight to 18.668434, 73.833515.',
  },
  {
    id: 'bhosari',
    label: 'Bhosari / Nashik Hwy',
    corridor: 'Pune–Nashik Road -> Moshi Chowk -> Moshi Road',
    summary:
      'Head north toward Moshi Chowk along the Pune–Nashik corridor and turn onto Moshi Road into Borhadewadi for direct neighbourhood access.',
    pinTip: 'Call +91 73853 09930 before departing if you would like landmark guidance from the office.',
  },
  {
    id: 'chikhali',
    label: 'Chikhali & Alandi Belt',
    corridor: 'Local Pimpri-Chinchwad Internal Approach',
    summary:
      'Connect from Chikhali or Alandi side roads into Moshi–Borhadewadi (Pimpri-Chinchwad 412105). Ideal for daily morning drop-offs.',
    pinTip: 'Save the Quick Direction Card on your phone for family members or van/cab coordination.',
  },
];

export const PARENT_FAQS = [
  {
    q: 'Where exactly is Smartkidz Preschool located in Moshi?',
    a: 'Smartkidz Preschool is located at 111/9 Moshi Road, Borhadewadi, Moshi, Pimpri-Chinchwad, Maharashtra 412105. Verified GPS coordinates are 18.668434° N, 73.833515° E.',
  },
  {
    q: 'Does the campus offer both Preschool classes and Day Care?',
    a: 'Yes. Smartkidz Preschool operates under Day Care & Preschool, supporting early-learning preschool stages as well as supervised day-care enquiries for working parents.',
  },
  {
    q: 'How can parents check current fees, school timings, and age cutoffs?',
    a: 'Because timings, seat availability, and fee plans vary by program and care schedule, we do not publish estimated or generic fee numbers online. Call +91 73853 09930, email esmartkidzpune@gmail.com, or submit the enquiry form to receive accurate official details directly from the school office.',
  },
  {
    q: 'Can we visit the campus in Borhadewadi before confirming admission?',
    a: 'Absolutely. You can select "In-Person Campus Tour" in the Programs Explorer or Admission Enquiry form below to get a trackable Reference ID, or call +91 73853 09930 directly to fix a convenient time.',
  },
  {
    q: 'How does the Enquiry Reference ID lookup work?',
    a: 'After you submit the direct enquiry form, the backend generates a unique code such as SKZ-2026-XXXXX. You can enter that code anytime in the "Track Reference ID" tab to verify receipt status—no personal phone or email details are exposed publicly.',
  },
];
