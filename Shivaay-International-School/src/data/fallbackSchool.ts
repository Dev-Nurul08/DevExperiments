import type { SchoolProfile } from '../types/school';

/**
 * Verified client-side fallback matching lead.json and old_site.html (2024-05-18 archive)
 * so the page renders immediately and reliably even before /api/school completes.
 */
export const FALLBACK_SCHOOL_PROFILE: SchoolProfile = {
  name: 'Shivaay International School',
  shortName: 'Shivaay International',
  locality: 'Shankarpur • Forbesganj, Araria',
  categoryLabel: 'CBSE-Oriented School · Day & Hostel Care',
  curriculumNote: 'International-Standard Education in Araria District',
  address: {
    street: 'Saifganj - Mahthawa Rd., Shankarpur',
    landmark: 'Near Shankarpur Petrol Pump',
    postOffice: 'Parwaha',
    policeStation: 'Forbesganj',
    city: 'Forbesganj',
    district: 'Araria',
    state: 'Bihar',
    pincode: '854318',
    formatted:
      'Saifganj - Mahthawa Rd., Shankarpur (Near Shankarpur Petrol Pump), PO- Parwaha, PS- Forbesganj, Distt. - Araria, Bihar - 854318',
  },
  coordinates: {
    lat: 26.30402,
    lon: 87.264523,
    mapLink: 'https://www.google.com/maps/search/?api=1&query=26.30402,87.264523',
    confidenceLabel: '95.2% Verified Map Pin',
  },
  contact: {
    phoneDisplay: '+91 70425 46981',
    phoneHref: 'tel:+917042546981',
    email: 'shivaayinternationalschool@gmail.com',
  },
  socials: {
    facebook: 'https://www.facebook.com/328034617841413',
    facebookVideo: 'https://fb.watch/jpkejDWHsR/',
    instagram: 'https://www.instagram.com/shivaayinternationational/',
    twitter: 'https://twitter.com/SchoolShivaay',
  },
  archiveMeta: {
    previousDomain: 'shivaayinternationalschool.com',
    snapshotDate: '2024-05-18',
  },
  mission:
    'The School provides facilities of International standard at a much lower cost in comparison to equivalent school. Our mission is to prepare students to live, work and excel in global society and we are constantly striving to accomplish this goal.',
  principalMessage: {
    salutation: 'Dear Parents & Guardians,',
    paragraphs: [
      'I am delighted to welcome you to Shivaay International School. Our core aspiration is to provide educational excellence so that every student makes a positive difference during their time with us.',
      'We ensure that children enjoy school in a happy, safe, and secure atmosphere designed to fulfill their potential. Alongside academic discipline, we strive to provide a caring, supportive, and stimulating environment where children grow and flourish to esteemed heights.',
      'Children are our most precious asset. Under the guidance of dedicated educators, we encourage every learner to do their best and aspire to excel in diverse fields.',
    ],
    signatories: 'Sanjeev Kr. Gupta (Director) & Subrata Mitra (Principal)',
  },
  timings: [
    { days: 'Monday – Saturday', hours: '08:00 AM – 02:00 PM', note: 'Regular Campus & Admissions Desk' },
    { days: 'Sunday', hours: 'Closed', note: 'Weekend Holiday' },
  ],
  pillars: [
    {
      id: 'expert-teachers',
      title: 'Expert Teachers',
      subtitle: 'Qualified & Mentorship-Driven',
      description:
        'Our faculty consists of qualified and trained teachers focused on building strong, positive mentor relationships with every student.',
    },
    {
      id: 'quality-education',
      title: 'Quality Education',
      subtitle: 'Scientific & Engaging Method',
      description:
        'We follow a thoughtful, scientific teaching method — guiding children toward curiosity and comprehension rather than rote pressure.',
    },
    {
      id: 'direct-meeting',
      title: 'Direct Parent Meetings',
      subtitle: 'Transparent Progress Updates',
      description:
        'Regular parent-teacher interaction sessions are organized from time to time to keep families closely informed about their ward.',
    },
    {
      id: 'yoga-martial-art',
      title: 'Yoga & Martial Art',
      subtitle: 'Cultural Wellness Wing',
      description:
        'A dedicated wing conducts Yoga, Pranayam, and Martial Arts to build physical vitality, focus, and cultural discipline.',
    },
    {
      id: 'active-learning',
      title: 'Learn With Fun',
      subtitle: 'Warm Foundation Stage',
      description:
        'Young learners thrive in a warm, playful, caring, and secure environment backed by structured active learning support and competitive exam guidance.',
    },
    {
      id: 'hostel-support',
      title: 'Residential Hostel Care',
      subtitle: 'Warden-Supervised Environment',
      description:
        'Structured hostel facilities with attentive warden supervision and a supportive home-away-from-home campus community.',
    },
  ],
  programs: [
    {
      id: 'learning-classes',
      title: 'Learning Classes',
      tag: 'Foundation & Active Learning',
      summary:
        'Core classroom instruction tailored to nurture comprehension, curiosity, and joyful daily study habits.',
      highlights: ['Active learning support', 'Caring foundation stage', 'Competitive exam orientation'],
    },
    {
      id: 'math-classes',
      title: 'Math Classes',
      tag: 'Numeracy & Logic',
      summary:
        'Structured mathematics mentoring designed to strengthen analytical clarity and problem-solving confidence.',
      highlights: ['Concept-first teaching', 'Step-by-step practice', 'Exam-oriented guidance'],
    },
    {
      id: 'drawing-classes',
      title: 'Drawing Classes',
      tag: 'Visual Arts & Creativity',
      summary:
        'Guided sketching, color expression, and creative workshops that foster imagination across every grade.',
      highlights: ['Creative skill building', 'Student art showcases', 'Hands-on visual exploration'],
    },
    {
      id: 'multimedia-classes',
      title: 'Multimedia Classes',
      tag: 'Audio-Visual Learning',
      summary:
        'Visual and multimedia classroom sessions that bring complex school concepts vividly to life.',
      highlights: ['Interactive visual lessons', 'Conceptual reinforcement', 'Modern teaching aids'],
    },
    {
      id: 'yoga-martial-art',
      title: 'Yoga & Martial Art',
      tag: 'Wellness & Discipline',
      summary:
        'Dedicated physical training combining traditional Yoga, Pranayam, and Martial Art practice.',
      highlights: ['Daily Yoga & Pranayam', 'Self-confidence & discipline', 'Mind-body balance'],
    },
  ],
  faculty: [
    {
      name: 'Sanjeev Kr. Gupta',
      role: 'Director',
      qualification: 'School Leadership & Vision',
      category: 'Leadership',
    },
    {
      name: 'Subrata Mitra',
      role: 'Principal',
      qualification: 'Academic Head & Administration',
      category: 'Leadership',
    },
    {
      name: 'Kishan Kumar Ranu',
      role: 'Teacher',
      qualification: 'B.Tech (ME), B.Ed. (TGT)',
      category: 'Faculty',
    },
    {
      name: 'Sanjeev Kumar Sah',
      role: 'Teacher',
      qualification: 'Post Graduate',
      category: 'Faculty',
    },
    {
      name: 'DevJyoti Ray',
      role: 'Teacher',
      qualification: 'BLIS, ADCA',
      category: 'Faculty',
    },
    {
      name: 'Randhir Kumar',
      role: 'Hostel Warden',
      qualification: 'Residential Care & Student Supervision',
      category: 'Residential Care',
    },
  ],
  activities: [
    {
      id: 'creativity-of-student',
      title: 'Creativity of Student',
      category: 'Co-Curricular Showcase',
      description:
        'Celebrating student imagination through drawing, projects, and creative classroom expression.',
    },
    {
      id: 'medical-camp',
      title: 'School Medical Camp',
      category: 'Student Health Initiative',
      description:
        'Organized on-campus medical checkup camp supporting student and staff health awareness.',
    },
    {
      id: 'republic-day',
      title: 'Republic Day Celebration',
      category: 'Cultural & Civic Spirit',
      description:
        'School-wide national celebration showcasing student participation, cultural pride, and community spirit.',
    },
  ],
  archivedNotices: [
    {
      title: 'Admissions desk open Monday to Saturday (08:00 AM – 02:00 PM) at Shankarpur campus.',
      dateLabel: 'Campus Desk',
    },
    {
      title: 'Half-Yearly Examination syllabus & academic circulars shared directly with parents via class groups.',
      dateLabel: 'Archived Circular',
    },
    {
      title: 'Transfer Certificate (TC) verification and admission form requests handled at the school office.',
      dateLabel: 'Office Services',
    },
  ],
  testimonials: [
    {
      id: 'divya',
      author: 'Divya',
      role: 'Alumna · 3-Year Student',
      quote:
        'The place where it felt like home and we believed our teachers were like our parents or guardians — where we received real education and practical learning from qualified teachers under the guidance of Sanjeev Kr. Gupta (Director) and Subrata Mitra (Principal).',
    },
    {
      id: 'sandhya',
      author: 'Sandhya Kumari',
      role: 'Alumna',
      quote:
        'Far from home but close to heart. School played an important role in my life where it felt like home with the best education. Thank you teachers for making me strong and self-confident to achieve my goals.',
    },
    {
      id: 'khushi',
      author: 'Khushi Kumari',
      role: 'Alumna',
      quote:
        'Shivaay International School Family is not just a school — it is my temple where I learned lessons of both books and life. Thank you for making me part of the family.',
    },
    {
      id: 'lucky',
      author: 'Lucky Singh',
      role: 'Hostel Alumnus',
      quote:
        'This was my first hostel where we learned so many things from the teachers. I will always miss the school, Director sir, Principal sir, and all the teachers. Thank you for providing quality education.',
    },
    {
      id: 'randhir',
      author: 'Randhir Kumar',
      role: 'Hostel Warden',
      quote:
        'As a Hostel Warden, I truly see how well-managed and dedicated our school environment is toward student discipline and care.',
    },
    {
      id: 'avnish',
      author: 'Avnish Raj',
      role: 'Student / Parent Community',
      quote:
        'Shivaay International School Family is welcoming and attentive to the needs of every student, with high-quality care across all staff members.',
    },
  ],
};
