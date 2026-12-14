# Site Blitz — Project & Reel Dossier: Rane Hospital Multispeciality

> **Client:** Rane Hospital Multispeciality (`lead_id: 1329683`, Overture `ffc55d00-0f3a-4e40-99f6-863af07ae8bf`)  
> **Location:** Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai, Maharashtra 400089 (`19.069721° N, 72.903713° E`, 99.5% GPS confidence)  
> **Target Deliverables:** Full-stack React + TypeScript + Express web app & 4K 60fps English vertical showcase reel (`rane_hospital_reel.mp4`)

---

## 1. Input Audit & Strict Truth Boundaries

| Field | Verified Source (`lead.json` / OSM Reverse Geocode) | Status |
| :--- | :--- | :--- |
| Business Name | `Rane Hospital Multispeciality` | Verified (`lead.json`) |
| Address & PIN | Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai – 400089 | Verified (`lead.json` `"2"` + OSM `400089`) |
| GPS Coordinates | `19.069721, 72.903713` (`map_confidence: 0.995`) | Verified (`lead.json`) |
| Mobile Helpline | `+91 93247 30004` (`+919324730004`) | Verified (`lead.json`) |
| Email Desk | `sandiprane1@gmail.com` | Verified (`lead.json`) |
| Official Crest Logo | `01_facebook_profile.jpg` (Facebook `103609368851205`) | Verified (`lead.json`) |
| Ratings / Fees / Hours | Explicitly `null` in `lead.json` | Omitted — zero fabricated claims |

---

## 2. Logo-Derived Solid Color System (Zero Gradients, Zero Neon)

All UI tokens were sampled directly from `01_facebook_profile.jpg` and paired for WCAG AA legibility:

- **Primary Botanical (`--rh-botanical`):** `#2D662C` (deep botanical leaf — primary CTAs, active tabs, borders)
- **Deep Pine Contrast (`--rh-pine`):** `#1B3B1E` (top ribbon, Von Restorff focal card, footer, reel caption banner)
- **Sprout Highlight (`--rh-sprout`):** `#A9CD45` (light botanical leaf — solid `editorial-frame` offset shadows, active pills, progress track)
- **Helix Cobalt (`--rh-cobalt`):** `#124DA5` (DNA helix blue — GPS telemetry, Doherty latency, change-blindness sync borders)
- **Helix Crimson (`--rh-crimson`):** `#C81D25` (DNA helix red — required field markers, schematic location pin)
- **Paper & Tinted Surface Pair:** `#F9FAF5` (`paper` allowing `mix-blend-mode: multiply` seamless logo integration) & `#EEF4E7` (`sage-wash`) with `#C5D4B5` (`sage-border`)

---

## 3. All 19 UX & Motion Design Principles Implemented

| # | Principle | Implementation in Codebase |
| :---: | :--- | :--- |
| 01 | **Rolling number** | `RollingNumber` (`MotionPrimitives.tsx`) — vertical `0..9` digit reels with `tabular-nums` on PIN `400089`, `99.5%` confidence, GPS coordinates, live section index, API latency `ms`, and `RH-` Reference ID. |
| 02 | **Staggering** | `useInView` + `--stagger-idx * 55ms` cascade across Hero elements, Horizontal Standards rail, Care Pathways, 6-card Highlights grid, FAQ accordion, and mobile drawer items. |
| 03 | **Exaggeration** | `stamp-exaggerate` oversized seal drop (`scale(1.36) rotate(-4deg) -> 0.94 -> 1.0`) on Inquiry Confirmation + exaggerated `editorial-frame` solid shadow shift on hover/press. |
| 04 | **Shared element transition** | True FLIP (`getBoundingClientRect()`) flight in `HeroSection.tsx` launching the Hospital Crest plate directly from its card rect into the centered Lightbox modal and back. |
| 05 | **Origin awareness** | `OriginButton` / `OriginAnchor` solid circular ripples anchored at exact `(clientX, clientY)` click coordinates; directional `useDirectionalOrigin` hover underlines; modal `transform-origin` anchored at trigger button center. |
| 06 | **Morph** | `MorphMenuIcon` (`Hamburger <-> X`), `MorphCopyIcon` (`Copy <-> Checkmark`), `SpringGliderTabs` gliding indicator resize/reposition, and `QuickActionDock` scroll collapse morph. |
| 07 | **Scroll snap** | `CareHighlightStrip.tsx` (`snap-rail` with `scroll-snap-type: x mandatory` and `scroll-snap-stop: always`) paired with pagination dots and step controls. |
| 08 | **Squash and stretch** | Volume-preserving `squash-press` button compression (`scaleX(1.035) scaleY(0.94)`) and `pin-squash-bounce` hospital location pin drop inside the Pestom Sagar schematic SVG. |
| 09 | **Rubber banding** | Logarithmic boundary resistance (`68 * (1 - exp(-excess / 150))`) in `CareHighlightStrip.tsx` when dragging past rail edges, returning via damped spring physics. |
| 10 | **Labor illusion** | Transparent 3-step clinical validation sequence during Inquiry submission (`ContactSection.tsx`) and 2-step `Verify Corridor` check (`LocationSection.tsx`). |
| 11 | **Doherty threshold** | Immediate `<100ms` UI tactile response plus live `performance.now()` latency readout (`DESK <ms>`) measured by `hospitalApi.ts` and displayed in `TopRibbon.tsx` and receipts. |
| 12 | **Anticipation** | `anticipate-arrow` `-3px` pullback wind-up before launching `+4px` forward on primary CTA hover. |
| 13 | **Skeleton screens** | Solid botanical-sage bone blocks (`skeleton-solid`, zero gradients) displayed during map iframe loading (`MapSkeletonOverlay`) and Reference ID lookup. |
| 14 | **Fitts's law** | Full-width mobile bottom thumb dock (`min-h-[54px]`), `44x44px` minimum close controls, generous CTAs, and large card tap targets. |
| 15 | **Von Restorff effect** | `Pathway 02` (`Priority Multispeciality & Follow-Up`) isolated in solid Deep Pine `#1B3B1E` with Sprout `#A9CD45` offset frame and `PRIMARY CARE DESK` badge. |
| 16 | **Change blindness** | Auto-scroll + `change-sweep-bar` Cobalt sweep + `Pathway Synced` badge and border highlight whenever Care Pathway selections update the Desk form. |
| 17 | **Interruptible motion** | `requestAnimationFrame` harmonic spring hook (`useSpringValue` + `interruptibleScrollTo`) redirecting mid-flight tab gliders, halting fling coast on grab, and yielding scroll-to-top on user input. |
| 18 | **Peak-end rule** | Peak: `RECORDED` confirmation stamp + Rolling `RH-` Reference ID + one-tap Email/Copy summary; End: calm centered Footer crest with spring Back-to-Top return. |
| 19 | **Fling** | Pointer velocity sampling `(dx / dt)` in `CareHighlightStrip.tsx` launching damped friction coasting (`vel *= 0.92`) that feeds seamlessly into boundary rubber-banding or snap detents. |

---

## 4. Verification Summary

- **Backend & TypeScript (`npm test`):** 4/4 Node backend API tests passed (`GET /api/health`, `GET /api/hospital`, `POST /api/inquiries`, `GET /api/inquiries/:reference` non-PII check) and `tsc --noEmit` passed cleanly.
- **Production Build (`npm run build`):** Vite built 47 modules cleanly into `frontend/dist/`.
- **Live Headless QA (`qa_verify.py`):** Verified zero console/page errors, zero horizontal overflow on mobile (`390x844`) and desktop (`1440x900`), `gradient_count: 0`, and all 19 interactive principle hooks inside the live `19 UX & Motion Specs` modal.
- **4K 60fps Reel (`rane_hospital_reel.mp4`):**
  - Resolution & Frame Rate: `2160 x 3840` @ `60/1 fps` (`h264`, `yuv420p`, `bt709`, `tv` range, `has_b_frames=0`, `slices=4`, `1s` GOP keyframes, VBV `13 Mbps`, `ref=2`)
  - Duration & Size: `44.87s`, `53.03 MB`, `2,692` frames, `frozen_runs: []`, `max_pkt_bytes: 316,687`, `peak_1s_mbps: 18.52`
  - Audio Stream: `AAC 44.1 kHz stereo` (`227.1 kbps`), zero unintended silence events, 100% English commercial narration (`en-IN-NeerjaExpressiveNeural`) layered over continuous acoustic chords with speech ducking and frame-synced tap/reveal SFX.
  - Decode Throughput: Verified at `318 fps` (`5.29x` real-time) via FFmpeg null-decode benchmark.
- **Database State:** Verified `backend/data/inquiries.json` cleaned back to `[]`.
