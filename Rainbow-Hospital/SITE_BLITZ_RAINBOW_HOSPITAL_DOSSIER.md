# Site Blitz — Project & Reel Dossier: Rainbow Hospital (Nanded)

> **Client:** Rainbow Hospital (`lead_id: 1381730`, Overture `ffdd1201-5ebf-489e-8fd7-7e2127574e30`, Tier 1 · Hot Score `90`)  
> **Location:** Anna Bhau Sathe Chowk, Samratnagar, Nanded, Maharashtra 431602 (`19.162406° N, 77.318367° E`, `95.4%` GPS confidence)  
> **Deliverables:** Full-Stack React + TypeScript + Tailwind CSS + Express Platform (`rainbowhospitalnanded.in` restoration) & 4K `60fps` Vertical Hinglish Showcase Reel (`rainbow_hospital_reel.mp4`)

---

## 1. Input Audit & Strict Truth Boundaries

Every detail across the website, backend API, and showcase reel originates strictly from `lead.json` and `01_facebook_profile.jpg`:

| Field | Verified Source (`lead.json` / `01_facebook_profile.jpg`) | Status |
| :--- | :--- | :--- |
| **Business Name** | `Rainbow Hospital` | Verified (`lead.json`) |
| **Category & Crest** | `hospital` · Mother & child cradled in caring hands (`01_facebook_profile.jpg`) | Verified (`lead.json` & Facebook `112778814735146`) |
| **Street Address & PIN** | `Anna Bhau Sathe Chowk, Samratnagar, Nanded, Maharashtra - 431602` | Verified (`lead.json`) |
| **GPS Coordinates** | `19.162406, 77.318367` (`map_confidence: 0.954` -> `95.4%`) | Verified (`lead.json`) |
| **Direct Mobile Helpline** | `+91 73877 89060` (`+917387789060`) | Verified (`lead.json`) |
| **Official Email Desk** | `rainbowhospitalnanded@gmail.com` | Verified (`lead.json`) |
| **Social Profile** | `https://www.facebook.com/112778814735146` | Verified (`lead.json`) |
| **Target Domain** | `https://www.rainbowhospitalnanded.in/` (`signal: domain_not_resolving` — restored here) | Verified (`lead.json`) |
| **Ratings / Fees / Hours / Doctors** | Explicitly `null` / `not_available` (`archive_check: not_archived`) | Omitted — zero fabricated claims; visitors confirm live hours with reception |

---

## 2. Logo-Derived Solid Color System (Zero Gradients, Zero Neon)

All CSS variables and Tailwind color tokens were sampled directly from `01_facebook_profile.jpg` and tuned for calm healthcare legibility and WCAG AA contrast:

- **Primary Plum (`--rh-plum`):** `#6D286B` / hover `#4F1B4E` — sampled from the dominant right-hand crest magenta-plum hue (primary CTAs, active tabs, accent rules).
- **Deep Indigo Ink (`--rh-indigo`):** `#221F4B` — derived from the deep indigo-violet right arc (Top Contact Ribbon, Von Restorff focal Care Desk card, Footer, and Reel Caption Banner).
- **Warm Amber Crest (`--rh-amber`):** `#E5A94C` — sampled from the golden saffron arc (solid `editorial-frame` architectural offset shadows `8px 8px 0 0` / `5px 5px 0 0`, focal badges, progress strip).
- **Warm Coral (`--rh-coral`):** `#C8434A` — toned from the mother silhouette coral arc (required field asterisks, schematic location pin).
- **Clinical Teal (`--rh-teal`):** `#1E6F5C` — toned from the central protective teal arc (verified GPS telemetry, Doherty latency badge, Change-Blindness `Pathway Synced` indicators).
- **Cobalt Arc (`--rh-cobalt`):** `#2D4C96` — used in the 5-segment solid architectural rainbow hairline (`#C8434A | #E5A94C | #1E6F5C | #2D4C96 | #6D286B`, zero CSS gradients).
- **Paper & Tinted Surface Pair:** `#FCF9F5` (`paper` allowing seamless `mix-blend-mode: multiply` logo seating) & `#F4EEF4` (`blush`) with `#DCD0DC` (`crest-border`), paired with `#1B1626` (`ink`) and `#584E65` (`muted`).
- **3-Font Hierarchy:** *Cormorant Garamond* (Display Serif), *Plus Jakarta Sans* (Geometric Sans), *JetBrains Mono* (Technical Monospace).

---

## 3. Architecture & Interactive Modules

### Frontend (`frontend/src/`)
1. **TopRibbon & Scroll-Spy Navbar (`TopRibbon.tsx`, `Navbar.tsx`):** Verified Samratnagar address, direct phone/email links, live Doherty API latency readout (`DESK <ms>`), 5-segment solid rainbow hairline, and mobile drawer menu (`MorphMenuIcon`).
2. **Hero & Authentic Emblem Lightbox (`HeroSection.tsx`):** Verified Nanded identity, `RollingNumber` metrics (`431602`, `95.4%`, `RBH-ID`), 3-tab emblem detail switcher (`SpringGliderTabs`: `Care Crest`, `Care Spectrum`, `Nanded 431602`), and accessible full-screen **FLIP shared-element Lightbox**.
3. **Brand Story & Truth Ledger (`AboutSection.tsx`):** Explains the mother-and-child care emblem and digital restoration of `rainbowhospitalnanded.in` alongside a 3-pillar verified truth summary.
4. **Interactive Care Desk & Visit Configurator (`CarePathwaysSection.tsx`):** Caller Role (`Patient`, `Parent / Guardian`, `Family Attendant`) + Preferred Timing Window (`Confirm Available Hours`, `Morning Session`, `Afternoon Session`, `Evening Session`) + 3 Care Pathway cards featuring `PATHWAY 02` (`Family, Mother & Child Care Desk`) highlighted via the **Von Restorff Effect** (`#221F4B` + `#E5A94C`), dynamically pre-filling `#contact`.
5. **Verified Highlights & Snap Rail (`HighlightsSection.tsx`):** 6 staggered highlight cards + interactive horizontal `scroll-snap-type: x mandatory` rail with pointer **Fling** coasting and **Rubber-Banding** overscroll physics.
6. **Location, Local Guide & Driver Card (`LocationSection.tsx`):** One-tap `Copy Address` & `Copy GPS`, 3 Arrival Mode tabs (`Auto & Cab`, `Rail & Bus`, `Local Landmark`), 3-way Map View Switcher (`Street Map` OpenStreetMap iframe with solid `SkeletonBlock` loader, `Local Guide` custom SVG schematic of Anna Bhau Sathe Chowk, and `Google Embed`), and high-contrast **Driver Direction Card** modal.
7. **FAQ Accordion & Trackable Reception Desk (`FaqSection.tsx`, `ContactSection.tsx`):** Accessible `+` ↔ `−` FAQ accordion + dual-mode Inquiry Desk (`New Inquiry` with 3-step validation progress & `RECORDED` `RBH-YYYYMMDD-XXXX` receipt + `Track Reference` non-PII status check).
8. **Mobile Quick-Action Dock & Footer (`QuickActionDock.tsx`, `Footer.tsx`):** Sticky mobile bottom dock (`Call`, `Directions`, `Enquire`) and calm `#221F4B` footer with spring `Back to Top`.

### Backend (`backend/server.js` & `api/[...slug].mjs`)
- `GET /api/health` — API health and service identity
- `GET /api/hospital` — dynamically formats `lead.json` into verified profile payload
- `POST /api/inquiries` — validates fields uniformly, writes atomically to `backend/data/inquiries.json`, returns `RBH-YYYYMMDD-XXXX` reference & `mailto:` summary
- `GET /api/inquiries/:reference` — public non-PII inquiry lookup (strips `name`, `email`, `phone`)
- Serves production `frontend/dist` static bundle & Vercel serverless fallback (`vercel.json` + `api/[...slug].mjs`).

---

## 4. Hinglish 4K `60fps` Showcase Reel (`rainbow_hospital_reel.mp4`)

### 5-Beat Conversational Hinglish Script (`hi-IN-SwaraNeural`, Internal Pauses Compressed `> 0.22s -> 0.09s`)
1. **Beat 1 (`0.35s – 10.59s`, Benefit 01 · First Impression):**  
   *"नमस्ते! Rainbow Hospital Nanded के लिए पेश है Site Blitz का नया website preview, जो rainbowhospitalnanded.in को देता है instant trust और calm first impression।"*
2. **Beat 2 (`10.87s – 19.04s`, Benefit 02 · Clear Care Desk):**  
   *"Mobile पर ही families अपने visit के लिए Care Desk में time slot और care pathway चुन सकती हैं — बिल्कुल साफ और बिना किसी confusion के।"*
3. **Beat 3 (`19.32s – 29.09s`, Benefit 03 · GPS & Directions + Mobile->Desktop Morph):**  
   *"अब देखिए mobile से smooth desktop morph! Anna Bhau Sathe Chowk, Samratnagar का address, GPS copy, Driver Card और live street map — सब एक tap में ready।"*
4. **Beat 4 (`29.37s – 37.07s`, Benefit 04 · Trackable RBH ID):**  
   *"Patients कुछ seconds में inquiry भेजकर instant RBH Reference ID पा सकते हैं, जिसे tracker में कभी भी check किया जा सकता है।"*
5. **Beat 5 (`37.35s – 45.21s`, Benefit 05 · Multi-Device Ready & Launch CTA):**  
   *"Phone हो या desktop — हर screen पर clean solid design। Rainbow Hospital Nanded की live website तैयार है — आइए आज ही launch करें!"*

---

## 5. Verification Summary

- **Backend & TypeScript (`npm test`):** 4/4 Node backend API tests passed (`GET /api/health`, `GET /api/hospital`, validation check, `POST /api/inquiries` + non-PII `GET /api/inquiries/:reference`) and `tsc --noEmit` passed with 0 errors.
- **Production Build (`npm run build`):** Vite transformed 46 modules cleanly into `frontend/dist/`.
- **Live Headless QA (`qa_verify.py`):** Verified zero console/page errors, zero horizontal overflow on Mobile (`390 × 844`, `scrollWidth: 390`) and Desktop (`1440 × 900`, `scrollWidth: 1440`), `gradCount: 0`, `blurCount: 0`, mobile drawer, lightbox, configurator sync, live inquiry submission + non-PII tracker, and Driver Direction Card modal.
- **4K 60fps Reel (`rainbow_hospital_reel.mp4`):**
  - **Video Stream:** `2160 × 3840` @ `60/1 fps` (`h264`, High L5.2, `yuv420p`, `bt709`, `tv` range, `has_b_frames=0`, `slices=4`, `1s` GOP keyframes `0, 60, 120...`, `7.67 Mbps`, `43.52 MB`, `46.162s`, `2,769` frames).
  - **Audio Stream:** `AAC LC 44.1 kHz stereo` (`225.3 kbps`), `silence_events_gt_0.6s: []`, Hinglish narration over continuous overlapping warm acoustic chords with smooth sidechain ducking and frame-synced tap/chime SFX.
  - **Decode Benchmark:** Verified at `291 fps` (`4.84x` real-time) via FFmpeg null-decode.
- **Clean State Verified:** `backend/data/inquiries.json` confirmed reset to `[]`, with zero internal test scripts or temporary files left inside the project folder.
