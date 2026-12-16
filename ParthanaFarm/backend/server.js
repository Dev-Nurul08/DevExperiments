import cors from "cors";
import crypto from "node:crypto";
import express from "express";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const DEFAULT_LEAD_PATH = path.join(ROOT_DIR, "lead.json");
const DEFAULT_INQUIRIES_PATH = path.join(__dirname, "data", "inquiries.json");
const DEFAULT_DIST_DIR = path.join(ROOT_DIR, "frontend", "dist");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Formats lead.json raw records and archived site facts into the structured
 * Prathana Farm profile served to the React client.
 */
export function buildFarmProfile(lead) {
  const archivedPhones = lead?.details?.phone_numbers || [];
  const bookingDesk = archivedPhones[0] || "+91-9726101501";
  const mobilePrimaryRaw = lead?.mobile || "+919227005500";
  const email = lead?.emails?.[0] || "prathanafarm@gmail.com";
  const lat = lead?.lat ?? 22.461037;
  const lon = lead?.lon ?? 73.18919;

  return {
    name: "Prathana Farm",
    subtitle: "Weekend Home · Luxury Nature Farmhouse",
    tagline: lead?.site_title || "Prathana Farm – Best Farm in Vadodara",
    regionLabel: `${lead?.city || "Vadodara"} · ${lead?.state || "Gujarat"}`,
    domainDisplay: "prathanafarm.com",
    address: {
      full: `Prathana Farm, ${lead?.city || "Vadodara"}, ${lead?.state || "Gujarat"}, India`,
      short: `Prathana Farm, ${lead?.city || "Vadodara"}, ${lead?.state || "Gujarat"}`,
      locality: `${lead?.city || "Vadodara"} · ${lead?.state || "Gujarat"}`
    },
    coordinates: {
      lat,
      lon,
      confidencePercent: Math.round((lead?.map_confidence ?? 0.995) * 100)
    },
    mapLinks: {
      googleSearch:
        lead?.map_link || `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
      osmEmbed: `https://www.openstreetmap.org/export/embed.html?bbox=${(lon - 0.01).toFixed(4)}%2C${(lat - 0.008).toFixed(4)}%2C${(lon + 0.01).toFixed(4)}%2C${(lat + 0.008).toFixed(4)}&layer=mapnik&marker=${lat}%2C${lon}`,
      googleEmbed: `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`
    },
    contact: {
      mobilePrimary: "+91 92270 05500",
      mobilePrimaryHref: `tel:${mobilePrimaryRaw}`,
      mobileSecondary: "+91 92270 05501",
      mobileSecondaryHref: "tel:+919227005501",
      bookingDesk: bookingDesk.startsWith("+91-") ? "+91 97261 01501" : bookingDesk,
      bookingDeskHref: `tel:${bookingDesk.replace(/[^+\d]/g, "")}`,
      email,
      emailHref: `mailto:${email}`,
      responsePromise: "Direct owner & event desk response"
    },
    socials: {
      facebook: "https://www.facebook.com/prathana.farm",
      facebookPageIdUrl: lead?.socials?.facebook || "https://www.facebook.com/100669298438799",
      instagram: "https://www.instagram.com/prathana_farm/"
    },
    about: {
      headline: "Welcome To Prathana Farm",
      eyebrow: "Luxury Nature Farmhouse in Vadodara",
      leadParagraph:
        "Our guests are drawn to the magic of nature, the slow pace of life, and relief from the pressures of modern living—a calm zen experience from arrival to final farewell.",
      bodyParagraph:
        lead?.details?.about ||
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
        caption: "Indoor celebration space tailored for birthday parties, DJ setups, and round-table family gatherings.",
        image: "/03_archived_image.jpg",
        alt: "Birthday party celebration hall setup at Prathana Farm Vadodara",
        highlight: "Party Plot + Indoor Banquet"
      },
      {
        id: "anniversary-lawn",
        code: "02",
        category: "Wedding Anniversary",
        title: "Lush Flourished Garden Lawn",
        caption: "Open green garden landscapes designed for wedding anniversaries, engagement ceremonies, and evening receptions.",
        image: "/04_archived_image.jpg",
        alt: "Wedding anniversary outdoor garden gathering at Prathana Farm",
        highlight: "1 Lakh Sq. Ft. Greenery"
      },
      {
        id: "corporate-offsite",
        code: "03",
        category: "Corporate Events",
        title: "Corporate Off-Sites & Team Meets",
        caption: "Peaceful out-of-city retreat in Vadodara combining team sessions, 2 dining outlets, and overnight stay comfort.",
        image: "/05_archived_image.jpg",
        alt: "Corporate team meeting and off-site session for Prathana Farm",
        highlight: "7 Rooms · 2 Dining Outlets"
      },
      {
        id: "weekend-emblem",
        code: "04",
        category: "Weekend Home",
        title: "Prathana Farm Official Desk Card",
        caption: "Verified Weekend Home emblem and direct desk contacts: +91 92270 05500, +91 92270 05501, and prathanafarm@gmail.com.",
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
        landmarkTip: "Share the Driver Direction Card modal via WhatsApp or call +91 92270 05500 for arrival assistance."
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
}

/**
 * Validates and normalizes reservation and event inquiry payloads uniformly.
 */
export function validateInquiryPayload(rawBody) {
  const body = rawBody && typeof rawBody === "object" ? rawBody : {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const subject = String(body.subject || "").trim();
  const eventType = String(body.eventType || "Weekend Home Stay").trim();
  const guests = Number.isFinite(Number(body.guests)) ? Math.max(1, Math.min(2000, Math.round(Number(body.guests)))) : null;
  const rooms = Number.isFinite(Number(body.rooms)) ? Math.max(0, Math.min(7, Math.round(Number(body.rooms)))) : null;
  const checkin = String(body.checkin || "").trim();
  const checkout = String(body.checkout || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > 120) {
    return { error: "Please enter your full name (up to 120 characters)." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { error: "Please provide a valid email address so our desk can reply." };
  }
  if (!phone || phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
    return { error: "Please provide a valid contact phone number." };
  }
  if (!subject || subject.length > 160) {
    return { error: "Please specify a subject for your stay or event inquiry." };
  }
  if (checkin && !DATE_PATTERN.test(checkin)) {
    return { error: "Arrival date must be formatted as YYYY-MM-DD." };
  }
  if (checkout && !DATE_PATTERN.test(checkout)) {
    return { error: "Departure date must be formatted as YYYY-MM-DD." };
  }
  if (checkin && checkout && checkout < checkin) {
    return { error: "Departure date cannot be earlier than your arrival date." };
  }
  if (message.length < 3 || message.length > 2000) {
    return { error: "Please include your event or stay requirements (3 to 2000 characters)." };
  }

  return {
    data: { name, email, phone, subject, eventType, guests, rooms, checkin, checkout, message }
  };
}

async function readInquiries(filePath) {
  try {
    const raw = await fsp.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function writeInquiriesAtomic(filePath, records) {
  await fsp.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fsp.writeFile(tempPath, JSON.stringify(records, null, 2), "utf8");
  await fsp.rename(tempPath, filePath);
}

/**
 * Creates the Express application with configurable paths for testing and production.
 */
export function createApp(options = {}) {
  const leadPath = options.leadPath || DEFAULT_LEAD_PATH;
  const preloadedLead = options.preloadedLead || null;
  const inquiriesPath = options.inquiriesPath || DEFAULT_INQUIRIES_PATH;
  const distDir = options.distDir || DEFAULT_DIST_DIR;

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "64kb" }));

  // Serialize file writes so concurrent inquiry submissions never overwrite one another.
  let writeChain = Promise.resolve();

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "prathana-farm-api",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/farm", async (_req, res, next) => {
    try {
      let lead = preloadedLead;
      try {
        const rawLead = await fsp.readFile(leadPath, "utf8");
        lead = JSON.parse(rawLead);
      } catch (readErr) {
        if (!lead) throw readErr;
      }
      res.json(buildFarmProfile(lead));
    } catch (err) {
      next(err);
    }
  });

  app.post("/api/inquiries", async (req, res, next) => {
    const validation = validateInquiryPayload(req.body);
    if (validation.error) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const { name, email, phone, subject, eventType, guests, rooms, checkin, checkout, message } =
      validation.data;
    const now = new Date();
    const dateSlug = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = crypto.randomInt(1000, 9999);
    const reference = `PF-${dateSlug}-${randomSuffix}`;
    const stayDates =
      checkin || checkout
        ? `${checkin || "Flexible"} to ${checkout || "Flexible"}`
        : "Flexible / To be confirmed";

    const record = {
      reference,
      status: "received",
      createdAt: now.toISOString(),
      name,
      email,
      phone,
      subject,
      eventType,
      guests,
      rooms,
      checkin: checkin || null,
      checkout: checkout || null,
      stayDates,
      message
    };

    try {
      const writeTask = writeChain.then(async () => {
        const existing = await readInquiries(inquiriesPath);
        existing.push(record);
        await writeInquiriesAtomic(inquiriesPath, existing);
      });
      writeChain = writeTask.catch(() => {});
      await writeTask;

      const summaryText = [
        `Prathana Farm Vadodara — Event / Stay Inquiry (${reference})`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Occasion: ${eventType}`,
        guests ? `Estimated Guests: ${guests}` : null,
        rooms !== null ? `Requested Rooms (of 7): ${rooms}` : null,
        `Subject: ${subject}`,
        `Preferred Dates: ${stayDates}`,
        `Requirements: ${message}`
      ]
        .filter(Boolean)
        .join("\n");

      const mailtoHref =
        `mailto:prathanafarm@gmail.com?subject=${encodeURIComponent(`[${reference}] ${subject}`)}` +
        `&body=${encodeURIComponent(summaryText)}`;

      res.status(201).json({
        reference,
        status: record.status,
        createdAt: record.createdAt,
        summaryText,
        mailtoHref,
        inquiry: {
          name,
          email,
          phone,
          subject,
          eventType,
          guests,
          rooms,
          stayDates,
          message
        }
      });
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/inquiries/:reference", async (req, res, next) => {
    try {
      const targetRef = String(req.params.reference || "").trim().toUpperCase();
      const existing = await readInquiries(inquiriesPath);
      const match = existing.find((item) => String(item.reference).toUpperCase() === targetRef);

      if (!match) {
        res.status(404).json({ error: "Inquiry reference not found." });
        return;
      }

      // Return non-PII status metadata publicly.
      res.json({
        reference: match.reference,
        status: match.status,
        subject: match.subject,
        eventType: match.eventType,
        stayDates: match.stayDates,
        createdAt: match.createdAt
      });
    } catch (err) {
      next(err);
    }
  });

  app.use("/api/*", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.use((err, _req, res, _next) => {
    console.error("[prathana-farm-api]", err);
    res.status(500).json({ error: "Unable to process request right now." });
  });

  return app;
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainModule) {
  const port = Number(process.env.PORT || 5000);
  const app = createApp();
  app.listen(port, () => {
    console.log(`Prathana Farm API listening on http://localhost:${port}`);
  });
}
