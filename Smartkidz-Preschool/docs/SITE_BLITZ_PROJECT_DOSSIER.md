# Site Blitz — Client Project Dossier: Smartkidz Preschool, Borhadewadi, Moshi

> **Client Lead ID:** `1434648` (`overture_id`: `ffa5e13c-b2b1-43a7-8320-b43614e00df7`)  
> **Category:** `day_care_preschool` (Preschool & Day Care)  
> **Location:** 111/9 Moshi Road, Borhadewadi, Moshi, Pimpri-Chinchwad, Maharashtra 412105  
> **Target Digital Domain:** `smartkidzpune.com` (previously unresolved DNS)  
> **Deliverables:** Full-Stack Web Application (React + TypeScript + Tailwind + Express) & 4K 60fps Vertical Commercial Showcase Reel (`deliverables/Smartkidz_Preschool_SiteBlitz_4K60.mp4`)

---

## 1. Pre-Project Input Audit & Ground-Truth Fact Table

| Field | Verified Value (Source: `lead.json` & `01_facebook_profile.jpg`) | Usage & Truth Constraints |
| :--- | :--- | :--- |
| **Listed Business Name** | Smartkidz Preschool, Borhadewadi, Moshi | Primary H1, metadata, and footer identity |
| **Brand Emblem Title** | VISION SMART KIDZ PRE-SCHOOL (`01_facebook_profile.jpg`) | Displayed inside Brand Crest card & Lightbox |
| **Address** | 111/9 Moshi Road, Pimpri-Chinchwad, Maharashtra 412105 | Top Ribbon, Hero, Location module, Pocket Card |
| **GPS Pin** | `18.668434, 73.833515` (`97.1%` map confidence) | Interactive OSM embed, Copy GPS button, Google Maps link |
| **Direct Mobile** | `+917385309930` (`+91 73853 09930`) | Clickable `tel:` CTA across Ribbon, Navbar, Hero, Mobile Dock |
| **Official Email** | `esmartkidzpune@gmail.com` | `mailto:` direct contact channel |
| **Social Presence** | `https://www.facebook.com/104838935639766` | External verified link in Philosophy & Footer |
| **Not Provided (Excluded)** | Fees, batch timings, seat counts, ratings, parent reviews, classroom photos | **Zero fabrication rule:** No synthetic fees, reviews, counts, or stock classroom photos used. Transparent office disclosure included. |

---

## 2. Logo-Derived Solid Color Token Rationale

Sampled directly from the client's `720×720` official crest (`01_facebook_profile.jpg` dominant pixels: Sun Gold `#FFAA01`, Sun Orange `#FF7701`, KIDZ Blue `#0187FF`, Charcoal Ink `#1A1A1A`, plus secondary SMART block accents):

| Token Role | Hex | Origin & Editorial Purpose |
| :--- | :--- | :--- |
| **Primary Brand Accent** | `#0D5BA6` | Deepened cerulean grounded in `#0187FF` ("KIDZ" & "S" block) for WCAG AA+ buttons, active tabs, and focus borders. |
| **Deep Contrast Ink** | `#083463` | Darker shade of primary brand color for the Top Contact Ribbon, Footer, offset structural frames, and video banners. |
| **Warm Secondary Accent** | `#F29F05` | Grounded sunburst gold sampled from `#FFAA01` sun/text for section accents, active underlines, offset blocks, and touch ripples. |
| **Divider & Border Tone** | `#DDD2C0` | Warm sandstone `1px` grid dividers and solid offset card borders (`#C4B59B` strong variant). |
| **Paper / Tinted Surface** | `#FDFBF7` / `#F5EFE4` | Warm Ivory canvas (`#FDFBF7`) allowing `mix-blend-mode: multiply` to seat `01_facebook_profile.jpg` without a white box; Soft Linen (`#F5EFE4`) secondary sections. |
| **Primary / Muted Ink** | `#1A1A1A` / `#544E46` | Sampled from mascot hair ink (`#1A1A1A`) for high-contrast editorial typography paired with warm slate `#544E46`. |
| **Stage Stripe Accents** | `#0D5BA6`, `#C41236`, `#D95F02`, `#7A1288`, `#5E8508` | Desaturated editorial top-edge stripes across the 5 preschool/day-care tracks echoing the S-M-A-R-T blocks without neon glare. |

---

## 3. Full-Stack Technical Specification

### Frontend Architecture (`React + TypeScript + Vite + Tailwind CSS`)
- **Typography:** Display serif `Fraunces` (headings), geometric sans `Plus Jakarta Sans` (body & controls), technical monospace `JetBrains Mono` (coordinates, phone numbers, section markers `01`–`05`, PIN `412105`, Reference IDs).
- **Interactive Modules Implemented:**
  - `TopRibbon` + Sticky Scroll-Spy `Navbar` with mobile accessible drawer (`Escape` close, ARIA expanded).
  - `HeroSection`: 3 interactive tabs (`Brand Crest`, `Campus Fact Sheet`, `Parent Visit Guide`) + accessible full-screen **Crest Lightbox Modal**.
  - `BrandStorySection`: Grounded early-learning & day-care philosophy + verified office disclosure + official Facebook link.
  - `ProgramConfiguratorSection`: Interactive 5-stage selector (`Playgroup`, `Nursery`, `Junior KG`, `Senior KG`, `Day Care Support`) + Care Schedule + Follow-Up Mode that dynamically pre-fills & highlights the admission enquiry form.
  - `HighlightsSection`: 6 factual campus & clarity cards.
  - `LocationSection`: One-tap **Copy Address** & **Copy GPS** buttons, 3 Arrival Corridor tabs, **Interactive OSM Map / Street & Pin Guide** switcher, and **Pocket Direction Card Modal**.
  - `FaqEnquirySection`: Parent FAQ accordion + **Direct Admission Enquiry Form** (`POST /api/inquiries`) + non-PII **Track Reference ID** lookup (`GET /api/inquiries/:refId`).
  - `MobileBottomDock`: Sticky thumb-friendly mobile dock (`Call` · `Directions` · `Enquire`).

### Backend API (`Node.js + Express + TypeScript`)
- `GET /api/health` — Service status & ISO timestamp.
- `GET /api/profile` — Dynamically reads `lead.json` and strips internal prospecting metadata (`hot_rank`, `hot_score`, `signal`, `reasons`).
- `POST /api/inquiries` — Validates parent name, Indian mobile format, optional email, program/care selections; writes atomically via temp-file + `rename` inside a serialized write queue to `data/inquiries.json`; issues collision-safe `SKZ-YYYY-XXXXX` Reference ID.
- `GET /api/inquiries/:refId` — Returns non-PII receipt status (`refId`, `status`, `programTrack`, `carePreference`, `contactMode`, `createdAt`) without exposing personal contact details.
- `GET /media/smartkidz-logo.jpg` — Serves authentic `01_facebook_profile.jpg`.
- Static SPA serving from `dist/` for production (`npm start`).

---

## 4. Hinglish 4K 60fps Showcase Reel Production Plan

- **Format:** `2160×3840` (9:16 4K UHD) · `60.000 fps` · H.264 High@L5.1 (`-g 60`, `-bf 0`, `-slices 4`, `yuv420p`) · AAC 44.1 kHz Stereo.
- **Voiceover Talent:** `hi-IN-SwaraNeural` conversational Hinglish, internal pauses `> 0.22s` compressed cleanly.
- **Audio Architecture:** Overlapping acoustic/Rhodes chords (`Fmaj9 -> Cadd9/E -> Dm9 -> Bbmaj7`) + gentle fingerpicked plucks, smooth RMS sidechain ducking under speech, frame-locked UI tap clicks & soft reveal chimes.

### Script & Beat Map
1. **Beat 1 (`0.00s – 11.40s` · Premium First Impression · Mobile Hero & Crest Lightbox):**  
   *VO:* "Borhadewadi, Moshi में जब parents preschool search करते हैं, तो Smartkidz Preschool की पहली झलक ही तुरंत trust build करती है, official crest और warm design के साथ।"
2. **Beat 2 (`11.40s – 20.20s` · Clear Offering Exploration · Mobile Programs Explorer):**  
   *VO:* "Playgroup से Senior KG और Day Care तक, parents हर stage को explore करके एक tap में अपनी preference enquiry form में pre-fill कर सकते हैं।"
3. **Beat 3 (`20.20s – 30.00s` · One-Tap Location & Directions · Mobile GPS -> Morph to Desktop Map):**  
   *VO:* "111/9 Moshi Road का verified address, one-tap GPS copy और Pocket Direction Card campus visit को बिल्कुल effortless बना देते हैं।"
4. **Beat 4 (`30.00s – 38.00s` · Direct Trackable Inquiries · Desktop Live Typing & Ref ID):**  
   *VO:* "Parents direct admission enquiry submit करके अपना trackable Reference ID तुरंत पा सकते हैं, बिना किसी confusion के।"
5. **Beat 5 (`38.00s – 47.60s` · Consistent Multi-Device Experience · Site Blitz Finale):**  
   *VO:* "Mobile से desktop तक हर screen पर crisp और ready for admissions, यही है Smartkidz Preschool के लिए Site Blitz का digital experience."

---

## 5. Final QA Verification Ledger

- **TypeScript & Production Bundle (`npm run build`):** Passed cleanly (`tsc --noEmit`, `tsc -p tsconfig.server.json --noEmit`, Vite client build `dist/`, Express server build `dist-server/`).
- **Backend API Suite (`npm run test:api`):** Passed all assertions (`/api/health`, `/api/profile` with prospecting fields stripped, `/media/smartkidz-logo.jpg`, `POST /api/inquiries` 400 validation & 201 creation, `GET /api/inquiries/:refId` non-PII lookup & 404).
- **Live Headless Browser QA (Chromium, Desktop `1440×900` & Mobile `390×844`):**
  - Horizontal overflow: `false` (both desktop and mobile).
  - Logo rendering & multiply integration: Verified loaded (`naturalWidth > 0`) and blended onto `#FDFBF7` canvas (`(253,251,247)`).
  - Console errors / Page errors / Internal API failures: `0`.
  - Clean Client Data State: `data/inquiries.json` verified restored to `[]` after QA and screen capture.
- **4K 60fps Showcase MP4 (`deliverables/Smartkidz_Preschool_SiteBlitz_4K60.mp4`):**
  - Video: `h264` High@L5.1, `2160×3840`, `yuv420p`, `60/1` fps, `has_b_frames: 0`, `47.600s`, `44,696,772` bytes (`7.51 Mbps`).
  - Audio: `aac` LC, `44100 Hz` Stereo, integrated loudness `-15.7 LUFS`, `LRA 1.8 LU`, true peak `-3.3 dBFS`, zero silence dropouts.
  - Decode benchmark: `47.60s` stream decoded in `8.454s` (`5.63×` real-time).

---

## 6. Deployment & Repository Record

- **Live Vercel Production URL:** [https://smartkidz-preschool.vercel.app](https://smartkidz-preschool.vercel.app) (`nurul-shaikhs-projects/smartkidz-preschool`)
- **GitHub Monorepo Folder:** [https://github.com/Dev-Nurul08/DevExperiments/tree/main/Smartkidz-Preschool](https://github.com/Dev-Nurul08/DevExperiments/tree/main/Smartkidz-Preschool)
- **Serverless Configuration:** `vercel.json` (`npm run vercel-build`, `outputDirectory: "dist"`, `includeFiles: "lead.json"`, CDN `/media/* -> /assets/*` rewrite, SPA rewrite) + `api/[...slug].mjs` wrapping compiled Express `createApp()` with `preloadedLead` and `/tmp/smartkidz-preschool-inquiries.json`.
- **Live Production Smoke Test:**
  - `GET /` -> `200 OK` (`text/html`)
  - `GET /api/health` -> `200 OK` (`application/json`)
  - `GET /api/profile` -> `200 OK` (`Smartkidz Preschool, Borhadewadi, Moshi`, `412105`, prospecting fields stripped)
  - `GET /media/smartkidz-logo.jpg` -> `200 OK` (`image/jpeg`, `46712` bytes)
  - `POST /api/inquiries` validation -> `400 Bad Request` on invalid input


