# Shivaay International School — Site Blitz Project Documentation

## 1. Verified Source Audit
- **Primary Data Contract:** `lead.json` (Overture Maps Places + archived SiteBlitz record)
- **Visual Anchor:** `01_facebook_profile.jpg` (670×670 official school crest, circular seal trimmed cleanly to `public/assets/school-crest.png` with original preserved at `public/assets/school-crest-original.jpg`)
- **Legacy Snapshot:** `old_site.html` (Wayback snapshot dated `2024-05-18` of `shivaayinternationalschool.com`, whose DNS has lapsed)

### Verified Facts Retained
- **Name:** Shivaay International School (Shankarpur, Forbesganj, Araria, Bihar 854318)
- **Address:** Saifganj - Mahthawa Rd., Shankarpur (Near Shankarpur Petrol Pump), PO- Parwaha, PS- Forbesganj, Distt. - Araria, Bihar - 854318
- **GPS Coordinates:** `26.30402, 87.264523` (95.2% confidence)
- **Contact:** `+91 70425 46981` · `shivaayinternationalschool@gmail.com`
- **Timings:** Monday – Saturday (`08:00 AM – 02:00 PM`), Sunday (`Closed`)
- **Leadership & Staff:** Sanjeev Kr. Gupta (Director), Subrata Mitra (Principal), Kishan Kumar Ranu (Teacher · B.Tech ME, B.Ed. TGT), Sanjeev Kumar Sah (Teacher · Post Graduate), DevJyoti Ray (Teacher · BLIS, ADCA), Randhir Kumar (Hostel Warden)
- **Programs & Pillars:** Learning Classes, Math Classes, Drawing Classes, Multimedia Classes, Yoga & Martial Art, Direct Parent Meetings, Hostel Residential Care
- **Activities:** Creativity of Student, Medical Camp, Republic Day Celebration
- **Archived Testimonials:** 6 real quotes (Divya, Sandhya Kumari, Khushi Kumari, Lucky Singh, Randhir Kumar, Avnish Raj)

### Intentionally Omitted (Strict Truth Rule)
- No invented tuition fees, classroom counts, or Google star ratings (`lead.json` explicitly notes no ratings/reviews are available from Overture Maps)
- No placeholder lorem ipsum (removed legacy template lorem ipsum under "Our Courses")
- No fake stock campus photographs (exclusively uses the verified school crest and crisp vector arrival schematic)
- No internal prospecting metadata exposed on `/api/school`

## 2. Solid Color Token System (Derived from Crest `01_facebook_profile.jpg`)
Zero gradients, zero neon, zero glassmorphism:
- **Primary Brand Accent (`--color-primary`):** `#0C5E3B` (Academic Emerald derived from `#03A55A` crest figure)
- **Deep Contrast Ink (`--color-deep`):** `#083D26` (Heritage Pine for top ribbon, active tabs, and footer)
- **Warm Secondary Accent (`--color-saffron`):** `#C44906` (Terracotta Saffron derived from `#EA5C08` crest figure)
- **Crest Gold Border/Accent (`--color-ochre`):** `#B48605` (Sampled directly from the crest's golden open book & nib)
- **Paper & Tinted Surfaces:** `#FAF7F0` (Ivory Paper), `#F1EAE0` (Warm Sandstone), `#FFFDF9` (Card Surface), `#DCD3C1` (1px Architectural Rule)
- **Typography:** `Fraunces` (display serif) + `Plus Jakarta Sans` (body/UI sans) + `JetBrains Mono` (coordinates, phone, hours, reference codes)

## 3. Unified Server & API Contract
- `GET /api/health` — service heartbeat & school name
- `GET /api/school` — sanitized verified profile built from `lead.json` and archived snapshot
- `POST /api/inquiries` — validates parent/student inputs, generates unique `SIS-YYYY-XXXXXX` Reference ID, persists atomically to `data/inquiries.json`
- `GET /api/inquiries/:referenceId` — public non-PII Reference ID lookup

## 4. Site Blitz 4K 60fps Showcase Reel Specification
- **Deliverable:** `Shivaay_International_School_Site_Blitz_4K_60fps.mp4` (`2160×3840`, 9:16 vertical, `60fps`, `44.50s`, `37.36 MB`)
- **Video Stream:** H.264 (`yuv420p`, `has_b_frames=0`, `slices=4`, `keyint=60`, `scenecut=0`, `faststart`) decoded cleanly at `271 fps` (`4.52x` real-time)
- **Audio Stream:** AAC `44.1 kHz` stereo (`mean_volume: -19.5 dB`, `max_volume: -3.8 dB`, zero `>=1.2s` dead silence gaps)
- **Voice & Mix:** Conversational Hinglish (`hi-IN-SwaraNeural`, compressed internal pauses `>0.20s`), continuous overlapping Dmaj9–Bm7–Gmaj7–A6 acoustic chords with `-8.4 dB` speech ducking, synced UI tap/keystroke SFX, and soft reveal chimes
- **Visual Flow:** Live Mobile walkthrough first (Hero, Official Crest Lightbox, Academics & Program Configurator) → smooth 60fps morph to Desktop (Location Copy/GPS, Direction Card modal, multi-step Pre-filled Inquiry Form typing, `SIS-2026-856094` receipt & status verification) → Multi-Device Site Blitz closing showcase displaying `https://www.shivaayinternationalschool.com`

## 5. Deployment Dossier (Step 7)
- **GitHub Monorepo Folder:** https://github.com/Dev-Nurul08/DevExperiments/tree/main/Shivaay-International-School
- **Live Vercel Production URL:** https://shivaay-international-school.vercel.app
- **Vercel Project & Scope:** `nurul-shaikhs-projects/shivaay-international-school` (`prj_99u5aWhN2TkWWKfdYBJ6pSwr8lVW`)
- **Serverless Configuration:** [vercel.json](file:///e:/Nurul/Shivay_School/vercel.json) + [api/[...slug].mjs](file:///e:/Nurul/Shivay_School/api/[...slug].mjs) (using `preloadedLead` and `/tmp/shivaay-international-school-inquiries.json`)


