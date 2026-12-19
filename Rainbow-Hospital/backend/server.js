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
 * Formats an Indian mobile number cleanly for display while preserving the raw tel: href.
 */
function formatMobileDisplay(rawMobile) {
  const digits = String(rawMobile || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return rawMobile || "+91 73877 89060";
}

/**
 * Normalizes comma spacing from raw directory address strings cleanly.
 */
function cleanAddressLine(rawAddress) {
  return String(rawAddress || "Anna Bhau Sathe Chowk, Samratnagar")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Formats verified lead.json records into the structured hospital profile served to the React client.
 */
export function buildHospitalProfile(lead) {
  const rawMobile = lead?.mobile || "+917387789060";
  const mobileDisplay = formatMobileDisplay(rawMobile);
  const email = lead?.emails?.[0] || "rainbowhospitalnanded@gmail.com";
  const city = lead?.city || "Nanded";
  const state = lead?.state || "Maharashtra";
  const pincode = lead?.pincode || "431602";
  const cleanStreet = cleanAddressLine(lead?.address);
  const lat = Number(lead?.lat ?? 19.162406);
  const lon = Number(lead?.lon ?? 77.318367);
  const mapConfidencePct = Math.round(Number(lead?.map_confidence ?? 0.954) * 1000) / 10;
  const listedWebsite = lead?.website?.listed || "https://www.rainbowhospitalnanded.in/";
  const domainDisplay = listedWebsite.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

  return {
    name: lead?.name || "Rainbow Hospital",
    shortName: lead?.name || "Rainbow Hospital",
    categoryLabel: "Hospital · Samratnagar, Nanded",
    regionLabel: `${cleanStreet} · ${city} ${pincode}`,
    mapConfidencePct,
    address: {
      full: `${cleanStreet}, ${city}, ${state} - ${pincode}, India`,
      short: `${cleanStreet}, ${city} ${pincode}`,
      street: cleanStreet,
      locality: `Samratnagar, ${city}`,
      city,
      state,
      pincode
    },
    coordinates: {
      lat,
      lon
    },
    mapLinks: {
      googleSearch:
        lead?.map_link || `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
      osmEmbed: `https://www.openstreetmap.org/export/embed.html?bbox=${(lon - 0.0045).toFixed(4)}%2C${(lat - 0.0035).toFixed(4)}%2C${(lon + 0.0045).toFixed(4)}%2C${(lat + 0.0035).toFixed(4)}&layer=mapnik&marker=${lat}%2C${lon}`,
      googleEmbed: `https://maps.google.com/maps?q=Rainbow+Hospital,+Anna+Bhau+Sathe+Chowk,+Samratnagar,+Nanded+${pincode}&ll=${lat},${lon}&z=16&output=embed`
    },
    contact: {
      mobile: mobileDisplay,
      mobileRaw: rawMobile,
      mobileHref: `tel:${rawMobile}`,
      email,
      emailHref: `mailto:${email}`,
      responsePromise: "Direct Reception Desk · Samratnagar, Nanded"
    },
    socials: {
      facebook: lead?.socials?.facebook || "https://www.facebook.com/112778814735146"
    },
    website: {
      listed: listedWebsite,
      domainDisplay
    },
    assets: {
      logo: "/01_facebook_profile.jpg"
    },
    carePathways: [
      {
        id: "consultation-timings",
        code: "PATHWAY 01",
        audience: "Outpatient Visit & Timings Check",
        title: "Consultation & Timings Desk",
        description:
          "Confirm current OPD consultation slots, visiting hours, and walk-in desk guidance directly with our Samratnagar reception before travelling.",
        presetSubject: "Consultation & OPD Timings Inquiry",
        visitType: "Consultation & Timings",
        ctaLabel: "Select & Enquire",
        featured: false
      },
      {
        id: "family-care-desk",
        code: "PATHWAY 02",
        audience: "Mother, Child & Family Care Support",
        title: "Family, Mother & Child Care Desk",
        description:
          "Rooted in Rainbow Hospital's mother-and-child care emblem — connect directly with our Nanded reception team for family visit guidance and priority callback.",
        presetSubject: "Family & Mother-Child Care Desk Inquiry",
        visitType: "Family Care Desk",
        ctaLabel: "Request Priority Callback",
        featured: true
      },
      {
        id: "patient-assistance",
        code: "PATHWAY 03",
        audience: "Direct Reception & Route Support",
        title: "Patient Assistance & Arrival Desk",
        description:
          "Need immediate helpline contact, route clarity near Anna Bhau Sathe Chowk, or follow-up on a submitted inquiry? Reach our reception desk directly.",
        presetSubject: "Patient Assistance & Arrival Inquiry",
        visitType: "Patient Assistance",
        ctaLabel: "Select & Enquire",
        featured: false
      }
    ],
    highlights: [
      {
        id: "address",
        title: "Anna Bhau Sathe Chowk Address",
        description:
          "Centrally positioned at Anna Bhau Sathe Chowk, Samratnagar, Nanded (431602) for clear local access."
      },
      {
        id: "helpline",
        title: "Direct Mobile Reception",
        description: `Call ${mobileDisplay} directly to speak with Rainbow Hospital reception without intermediary call routing.`
      },
      {
        id: "email",
        title: "Official Email Correspondence",
        description: `Share written visit requests or questions directly with ${email} and receive a tracked Reference ID.`
      },
      {
        id: "gps",
        title: `${mapConfidencePct}% Verified GPS Pin`,
        description: `High-confidence coordinates (${lat}, ${lon}) ensure auto-rickshaws, cabs, and family vehicles reach the entrance smoothly.`
      },
      {
        id: "crest",
        title: "Mother & Child Care Crest",
        description:
          "Our verified emblem of protective hands cradling mother and child reflects attentive, family-first hospital care."
      },
      {
        id: "tracking",
        title: "Trackable RBH Reference Desk",
        description:
          "Every inquiry submitted through the reception form issues a unique RBH-YYYYMMDD-XXXX code for instant status checks."
      }
    ],
    arrivalGuides: [
      {
        id: "auto-cab",
        label: "Auto & Cab",
        corridor: "Samratnagar Central Corridor",
        summary:
          "Share 'Rainbow Hospital, Anna Bhau Sathe Chowk, Samratnagar' with any local Nanded auto-rickshaw or cab driver for direct drop-off.",
        landmarkTip: "Right at Anna Bhau Sathe Chowk in Samratnagar, Nanded 431602."
      },
      {
        id: "rail-bus",
        label: "Rail & Bus",
        corridor: "Nanded City Transit Approach",
        summary:
          "Conveniently reachable from Nanded railway and state transport bus hubs by heading toward Samratnagar via verified GPS navigation.",
        landmarkTip: `Set navigation pin to ${lat}, ${lon} or open Google Maps directly below.`
      },
      {
        id: "landmark",
        label: "Local Landmark",
        corridor: "Anna Bhau Sathe Chowk · 431602",
        summary:
          "Located in the well-known Samratnagar residential and civic zone of Nanded. Open the Driver Direction Card anytime for full-screen bold print.",
        landmarkTip: "Tap 'Driver Direction Card' above to show bold address text to your driver."
      }
    ],
    faqs: [
      {
        id: "timings",
        question: "How can I confirm current consultation hours before visiting?",
        answer: `Because OPD and doctor schedules can change, we never publish unverified timings. Please call ${mobileDisplay} or submit a quick inquiry below so our reception desk confirms today's live hours directly.`
      },
      {
        id: "directions",
        question: "What landmark should I tell my auto or taxi driver in Nanded?",
        answer:
          "Ask for Rainbow Hospital at Anna Bhau Sathe Chowk, Samratnagar, Nanded 431602. You can also copy the verified GPS coordinates (19.162406, 77.318367) or open the Driver Direction Card."
      },
      {
        id: "contact",
        question: "How do I reach Rainbow Hospital by phone, email, or Facebook?",
        answer: `Call ${mobileDisplay} for direct reception support, email ${email}, or visit our verified Facebook profile linked in the footer.`
      },
      {
        id: "tracking",
        question: "How can I track an inquiry I submitted on this website?",
        answer:
          "Every submitted form generates a unique Reference ID (e.g., RBH-20261218-1234). Switch to the 'Track Reference' tab in the Contact section anytime to check its status."
      }
    ]
  };
}

/**
 * Validates and normalizes patient inquiry payloads uniformly.
 */
export function validateInquiryPayload(rawBody) {
  const body = rawBody && typeof rawBody === "object" ? rawBody : {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const subject = String(body.subject || "").trim();
  const visitType = String(body.visitType || "General Inquiry").trim();
  const preferredWindow = String(body.preferredWindow || "Confirm Available Hours").trim();
  const callerRole = String(body.callerRole || "Patient / Family").trim();
  const preferredDate = String(body.preferredDate || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > 120) {
    return { error: "Please enter the patient or caller full name (up to 120 characters)." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { error: "Please provide a valid email address so reception can reply." };
  }
  if (!phone || phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
    return { error: "Please provide a valid 10-digit or international contact number." };
  }
  if (!subject || subject.length > 160) {
    return { error: "Please specify a subject for your hospital inquiry." };
  }
  if (preferredDate && !DATE_PATTERN.test(preferredDate)) {
    return { error: "Preferred visit date must be formatted as YYYY-MM-DD." };
  }
  if (message.length < 3 || message.length > 2000) {
    return { error: "Please describe your visit question or requirement (3 to 2000 characters)." };
  }

  return {
    data: {
      name,
      email,
      phone,
      subject,
      visitType: visitType.slice(0, 80),
      preferredWindow: preferredWindow.slice(0, 80),
      callerRole: callerRole.slice(0, 80),
      preferredDate,
      message
    }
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
 * Creates the Express application with configurable paths for testing, local dev, and production.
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

  async function loadLead() {
    if (preloadedLead) return preloadedLead;
    const rawLead = await fsp.readFile(leadPath, "utf8");
    return JSON.parse(rawLead);
  }

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "rainbow-hospital-api",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/hospital", async (_req, res, next) => {
    try {
      const lead = await loadLead();
      res.json(buildHospitalProfile(lead));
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

    const { name, email, phone, subject, visitType, preferredWindow, callerRole, preferredDate, message } =
      validation.data;
    const now = new Date();
    const dateSlug = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = crypto.randomInt(1000, 9999);
    const reference = `RBH-${dateSlug}-${randomSuffix}`;
    const visitDateLabel = preferredDate || "Flexible / Confirm Hours";

    const record = {
      reference,
      status: "received",
      createdAt: now.toISOString(),
      name,
      email,
      phone,
      subject,
      visitType,
      preferredWindow,
      callerRole,
      preferredDate: preferredDate || null,
      visitDateLabel,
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

      const lead = await loadLead().catch(() => null);
      const targetEmail = lead?.emails?.[0] || "rainbowhospitalnanded@gmail.com";

      const summaryText = [
        `Rainbow Hospital, Samratnagar, Nanded — Patient Desk Inquiry (${reference})`,
        `Name: ${name}`,
        `Caller Role: ${callerRole}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Care Pathway: ${visitType}`,
        `Subject: ${subject}`,
        `Preferred Window: ${preferredWindow}`,
        `Preferred Date: ${visitDateLabel}`,
        `Details: ${message}`
      ].join("\n");

      const mailtoHref =
        `mailto:${targetEmail}?subject=${encodeURIComponent(`[${reference}] ${subject}`)}` +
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
          visitType,
          preferredWindow,
          callerRole,
          visitDateLabel,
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

      // Return status metadata without exposing private patient contact details publicly.
      res.json({
        reference: match.reference,
        status: match.status,
        subject: match.subject,
        visitType: match.visitType,
        preferredWindow: match.preferredWindow,
        visitDateLabel: match.visitDateLabel,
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
    console.error("[rainbow-hospital-api]", err);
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
    console.log(`Rainbow Hospital API listening on http://localhost:${port}`);
  });
}
