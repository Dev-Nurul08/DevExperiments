# Prathana Farm (Vadodara) — Site Blitz Project & 19-Principle UX Architecture

> **Client:** Prathana Farm — Weekend Home & Luxury Nature Farmhouse (`prathanafarm.com`)  
> **Location:** Vadodara, Gujarat, India (`22.461037, 73.18919`, 100% map confidence)  
> **Deliverables:** Full-Stack React + TypeScript + Express Web Platform & 4K `60fps` Vertical Hinglish Commercial Reel (`prathana_farm_reel.mp4`)

---

## 1. Ground-Truth Brand Audit (Zero Fabricated Claims)

Every factual detail on the website and commercial reel is derived exclusively from `lead.json`, `old_site.html`, `01_facebook_profile.jpg`, and `02_logo.jpg`:

| Fact Category | Verified Source Value |
|---|---|
| **Business Name & Title** | Prathana Farm (`Weekend Home` emblem) — *Prathana Farm – Best Farm in Vadodara* |
| **Scale & Greenery** | 1,00,000 sq. ft. (`1 lakh sq.Feet of lush greenery`) |
| **Accommodation & Dining** | 7 opulent rooms (AC & Non-AC with all amenities) · 2 dining outlets |
| **Leisure & Grounds** | Outdoor swimming pool, rejuvenating tree house, well-equipped play zone, special kids activity area, well flourished garden area, huge dedicated parking area, and party plot |
| **Occasions Hosted** | Birthday Party, Wedding Anniversary, Engagement Events, Destination Weddings, Corporate Off-Sites, and Leisure Weekend Home Stays |
| **Direct Contact Channels** | Primary Mobile: `+91 92270 05500` · Alternate: `+91 92270 05501` · Desk: `+91 97261 01501` · Email: `prathanafarm@gmail.com` |
| **Social Channels** | Facebook (`facebook.com/prathana.farm`) · Instagram (`instagram.com/prathana_farm/`) |
| **GPS Pin** | `22.461037, 73.18919` (`https://www.google.com/maps/search/?api=1&query=22.461037,73.18919`) |
| **Excluded Non-Factual Items** | No invented nightly rates/tariffs, no fabricated star ratings or review counts (`rating: null`), no guessed hours (`hours: null`), and no WordPress Lorem Ipsum text from `old_site.html`. |

---

## 2. Logo-Derived Solid Color Token System

Strictly solid colors only — **zero CSS gradients**, **zero neon hues**, **zero glassmorphism blur**:

- **Canopy Green (`#1D6333` / `#144925`):** Botanical primary brand accent derived from the pine trees and roof gable of `02_logo.jpg`.
- **Estate Midnight (`#10232E`):** Deep contrast ink derived from the dark roof & *Weekend Home* typography (top ribbon, dark badges, footer, caption banner).
- **Brick Crimson (`#9E2B25` / `#7A1E19`):** Warm secondary accent sampled directly from the crimson *Farm* wordmark — isolated for **Von Restorff Effect** primary booking actions.
- **Sun Ochre & Soft Sandstone (`#C78D20` / `#D9C797`):** Sampled from the logo's golden sun disc for crisp solid architectural offset shadows (`8px 8px 0 0`) and borders.
- **Warm Paper & Botanical Parchment (`#F9F7F1` / `#EFF3EA` / `#FCFBF8`):** High-readability editorial surfaces allowing `02_logo_clean.png` + `mix-blend-mode: multiply` to seat without box artifacts.
- **3-Font Hierarchy:** *Cormorant Garamond* (Display Serif), *Plus Jakarta Sans* (Geometric Sans), *JetBrains Mono* (Technical Monospace).

---

## 3. Implementation Map of All 19 UI/UX & Motion Principles

| # | Principle | Implementation & User Experience | Primary Source Files |
|---|---|---|---|
| **1** | **Rolling number** | Vertical digit-wheel odometer strip with Indian numbering formatting (`1,00,000`, `7`, `2`, `4+`) on hero viewport entry and live guest/room/day steppers in the Configurator. | `frontend/src/components/RollingNumber.tsx`, `HeroSection.tsx`, `PackagesConfiguratorSection.tsx` |
| **2** | **Staggering** | IntersectionObserver-backed sequential `55ms` staggered card entrance across Estate Facilities & Booking Packages, plus `35ms` staggered links in the mobile nav drawer. | `frontend/src/components/StaggerReveal.tsx`, `AboutAndFacilitiesSection.tsx`, `Navbar.tsx` |
| **3** | **Exaggeration** | Editorial stamp overshoot settle (`animate-stamp-exaggerate`, `scale(0.94 -> 1.045 -> 1)`) on package selection, copy confirmation, and Reference ID registration. | `frontend/src/index.css`, `PackagesConfiguratorSection.tsx`, `LocationSection.tsx`, `ContactSection.tsx` |
| **4** | **Shared element transition** | (a) `SharedLightbox` measures clicked thumbnail `DOMRect` and performs FLIP expansion from the exact card bounds; (b) `AnimatedTabs` glides a shared active pill/underline seamlessly across tabs. | `frontend/src/components/SharedLightbox.tsx`, `AnimatedTabs.tsx` |
| **5** | **Origin awareness** | (a) `TactileButton` & `TactileLink` spawn solid ink ripples from exact pointer coordinates (`getLocalPointerOrigin`); (b) Driver Direction Card modal & mobile menu drawer scale from their trigger origins (`transform-origin`). | `frontend/src/motion/physics.ts`, `TactileButton.tsx`, `LocationSection.tsx`, `Navbar.tsx` |
| **6** | **Morph** | Smooth CSS/SVG geometry morphing across Hamburger (`☰` ↔ `✕`), FAQ Accordion (`+` ↔ `−`), facility scope filtering, and copy button label/icon states. | `frontend/src/components/Icons.tsx`, `Navbar.tsx`, `FaqSection.tsx` |
| **7** | **Scroll snap** | Mandatory horizontal `scroll-snap-type: x mandatory` + `snap-center` on the Occasions & Real Estate Spaces showcase strip with keyboard/button stepping. | `frontend/src/components/GalleryShowcaseSection.tsx` |
| **8** | **Squash and stretch** | Tactile `scaleX(1.035) scaleY(0.945)` press compression and elastic `pf-squash-stretch-release` spring release on buttons, steppers, mobile quick dock, and carousel indicator pills. | `frontend/src/index.css`, `TactileButton.tsx`, `GalleryShowcaseSection.tsx` |
| **9** | **Rubber banding** | Hyperbolic damped overscroll resistance (`rubberBandOffset`) when dragging past the left/right edges of `GalleryShowcaseSection` or pulling vertically on `SharedLightbox`, returning with `stepSpring`. | `frontend/src/motion/physics.ts`, `GalleryShowcaseSection.tsx`, `SharedLightbox.tsx` |
| **10** | **Labor illusion** | Purposeful 3-step live progress indicator (`Step 1/3 -> 2/3 -> 3/3`) during inquiry submission (`POST /api/inquiries`) conveying diligent desk validation before issuing `PF-YYYYMMDD-XXXX`. | `frontend/src/components/ContactSection.tsx` |
| **11** | **Doherty threshold** | Optimistic `< 120ms` interactive response across tabs, steppers, accordion toggles, clipboard copies, and fast Express API handlers backed by non-blocking fallback data. | `AnimatedTabs.tsx`, `FaqSection.tsx`, `backend/server.js` |
| **12** | **Anticipation** | Corner brackets subtly shift inward (`anticipation-card`) on card hover/focus before click expansion, signaling interactivity prior to engagement. | `frontend/src/index.css`, `HeroSection.tsx`, `AboutAndFacilitiesSection.tsx` |
| **13** | **Skeleton screens** | Pure solid-color architectural skeleton grids (`SkeletonMapGrid`, `SkeletonTrackerCard`, zero CSS gradients) displayed during live OpenStreetMap/Google Map loading and Reference ID lookup. | `frontend/src/components/SkeletonBlock.tsx`, `LocationSection.tsx`, `ContactSection.tsx` |
| **14** | **Fitts's law** | Generous `min-h-[48px]` touch targets on all buttons/inputs, full-row clickable FAQ rows, tightly grouped GPS/Address action clusters, and a sticky bottom mobile `QuickActionDock`. | `TactileButton.tsx`, `FaqSection.tsx`, `QuickActionDock.tsx` |
| **15** | **Von Restorff effect** | Signature focal CTA (`Plan Your Event or Stay`) and **Complete Farmhouse & Party Plot Buyout** card isolated cleanly in Brick Crimson (`#9E2B25`) + Sun Ochre offset shadow amidst calm Canopy/Paper surfaces. | `HeroSection.tsx`, `PackagesConfiguratorSection.tsx` |
| **16** | **Change blindness** | Syncing from Configurator scrolls smoothly to `#contact` and triggers a crimson border flash + `Updated From Selection` stamp badge; Copy buttons visibly swap icons & labels in-place. | `ContactSection.tsx`, `LocationSection.tsx`, `App.tsx` |
| **17** | **Interruptible motion** | RequestAnimationFrame fling/spring loops cancel immediately (`cancelAnimationFrame`) if grabbed mid-glide, and `AnimatedTabs` / mobile drawer CSS transitions retarget mid-flight with zero input lock. | `GalleryShowcaseSection.tsx`, `AnimatedTabs.tsx`, `Navbar.tsx` |
| **18** | **Peak-end rule** | High-craft gallery & live configurator peak followed by an unmistakable **Registered Inquiry Pass** receipt (`PF-YYYYMMDD-XXXX`, summary, 1-tap copy, `mailto:` prefill, live tracker handoff) and clean brand footer. | `ContactSection.tsx`, `Footer.tsx` |
| **19** | **Fling** | Real velocity-tracking pointer drag (`velocityPxPerMs`) on `GalleryShowcaseSection` and `SharedLightbox` that coasts smoothly with exponential friction decay and snaps onto the nearest card. | `GalleryShowcaseSection.tsx`, `SharedLightbox.tsx` |

---

## 4. Full-Stack & Video Specifications

- **Backend (`backend/server.js` & `api/[...slug].mjs`):**
  - `GET /api/health` — service status
  - `GET /api/farm` — reads live `lead.json` and builds verified profile payload
  - `POST /api/inquiries` — validates dates, guest counts, room bounds (`0–7`), email & phone; persists atomically and issues `PF-YYYYMMDD-XXXX`
  - `GET /api/inquiries/:reference` — public non-PII inquiry status lookup
- **Commercial Reel (`prathana_farm_reel.mp4`):**
  - **Canvas:** `2160 × 3840` (4K UHD 9:16 vertical), true `60fps`
  - **Codec:** H.264 (`libx264`, `yuv420p`, `1s` GOP keyframes `g=60`, zero B-frames `bf=0`, `4` slices, `-movflags +faststart`)
  - **Audio:** `44.1 kHz` stereo AAC (`192 kbps`), warm Indian female Hinglish voiceover (`en-IN-NeerjaExpressiveNeural` with internal pauses `> 0.22s` compressed cleanly), continuous overlapping acoustic chords with sidechain speech ducking, frame-locked UI tap clicks, and soft harmonic chimes.
