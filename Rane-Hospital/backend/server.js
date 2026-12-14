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
const DEFAULT_CATALOG_PATH = path.join(__dirname, "data", "hospital_catalog.json");
const DEFAULT_INQUIRIES_PATH = path.join(__dirname, "data", "inquiries.json");
const DEFAULT_DIST_DIR = path.join(ROOT_DIR, "frontend", "dist");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Formats lead.json verified records into the structured hospital profile served to the React client.
 */
export function buildHospitalProfile(lead) {
  const rawMobile = lead?.mobile || "+919324730004";
  const mobileFormatted = rawMobile === "+919324730004" ? "+91 93247 30004" : rawMobile;
  const email = lead?.emails?.[0] || "sandiprane1@gmail.com";
  const lat = Number(lead?.lat ?? 19.069721);
  const lon = Number(lead?.lon ?? 72.903713);
  const pincode = lead?.pincode || "400089";
  const city = lead?.city || "Mumbai";
  const state = lead?.state || "Maharashtra";
  const roadNum = lead?.address || "2";
  const mapConfidencePct = Math.round(Number(lead?.map_confidence ?? 0.995) * 1000) / 10;

  return {
    name: lead?.name || "Rane Hospital Multispeciality",
    shortName: "Rane Hospital",
    categoryLabel: "Multispeciality Hospital",
    regionLabel: `Pestom Sagar · Chembur West · ${city} ${pincode}`,
    mapConfidencePct,
    address: {
      full: `Road No. ${roadNum}, Pestom Sagar Colony, Chembur West, ${city}, ${state} - ${pincode}, India`,
      short: `Pestom Sagar Rd No. ${roadNum}, Chembur, ${city} ${pincode}`,
      street: `Pestom Sagar Road No. ${roadNum}`,
      locality: `Pestom Sagar Colony · Chembur West, ${city}`,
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
      googleEmbed: "https://maps.google.com/maps?q=Rane%20Hospital%20%26%20Mumbai%20Heart%20Clinic&t=m&z=13&output=embed&iwloc=near"
    },
    contact: {
      mobile: mobileFormatted,
      mobileHref: `tel:${rawMobile}`,
      appointmentPhone: "+91 85919 95446",
      appointmentHref: "tel:+918591995446",
      landline: "022-35130080 / 81 / 82 / 83",
      landlineHref: "tel:02235130080",
      whatsappHref: "https://api.whatsapp.com/send?phone=918591995446",
      email,
      emailHref: `mailto:${email}`,
      infoEmail: "info@ranehospital.com",
      infoEmailHref: "mailto:info@ranehospital.com",
      responsePromise: "24×7 Emergency & Direct Reception · Mumbai"
    },
    socials: {
      facebook: "https://www.facebook.com/people/Rane-Hospital-Multispeciality/100076122800279/?mibextid=ZbWKwL",
      facebookPage: lead?.socials?.facebook || "https://www.facebook.com/103609368851205",
      linkedin: "https://www.linkedin.com/company/rane-multi-speciality-hospital",
      instagram: "https://www.instagram.com/ranehospitalpvtltd/",
      youtube: "https://www.youtube.com/@kardiac2474"
    },
    portals: {
      driefcaseUrl: "https://appointments.driefcase.com/1c102",
      officialWebsite: "https://ranehospital.com/"
    },
    assets: {
      logo: "/01_facebook_profile.jpg"
    },
    carePathways: [
      {
        id: "opd-consultation",
        code: "PATHWAY 01",
        audience: "Outpatient Consultation & Review",
        title: "General & Specialist OPD Desk",
        description:
          "Schedule outpatient visits, share prior prescription summaries, or confirm doctor consultation slots directly with our reception desk.",
        presetSubject: "OPD Consultation Appointment Request",
        visitType: "OPD Consultation",
        ctaLabel: "Select & Enquire",
        featured: false
      },
      {
        id: "multispeciality-priority",
        code: "PATHWAY 02",
        audience: "Multispeciality & Coordinated Care",
        title: "Priority Multispeciality & Follow-Up",
        description:
          "Our dedicated coordination desk for comprehensive multispeciality care, specialist second opinions, and direct admission guidance in Chembur.",
        presetSubject: "Multispeciality Care & Priority Desk Inquiry",
        visitType: "Multispeciality Priority",
        ctaLabel: "Priority Callback",
        featured: true
      },
      {
        id: "family-diagnostics",
        code: "PATHWAY 03",
        audience: "Family Visits & Diagnostic Coordination",
        title: "Diagnostics & Patient Support Desk",
        description:
          "Reach our Chembur West reception before travelling for check-up coordination, visiting guidance, or family care queries.",
        presetSubject: "Diagnostic & Patient Support Inquiry",
        visitType: "Diagnostics & Support",
        ctaLabel: "Select & Enquire",
        featured: false
      }
    ],
    highlights: [
      {
        id: "pestom-sagar",
        title: "Pestom Sagar Rd No. 2 Access",
        description:
          "Situated inside Pestom Sagar Colony (Chembur West, Mumbai 400089), convenient for local residents and eastern suburb families."
      },
      {
        id: "direct-line",
        title: "Single-Tap Mobile Helpline",
        description:
          `Connect immediately with the hospital reception desk on ${mobileFormatted} without navigating automated call mazes.`
      },
      {
        id: "email-desk",
        title: "Direct Email Coordination",
        description:
          `Send clinical reports, referrals, or visit queries directly to ${email} with structured reference tracking.`
      },
      {
        id: "gps-pin",
        title: `${mapConfidencePct}% Verified GPS Accuracy`,
        description:
          `Exact geolocation (${lat.toFixed(6)}, ${lon.toFixed(6)}) ensures cabs, ambulances, and visiting relatives reach the right lane.`
      },
      {
        id: "transit-links",
        title: "Chembur & Tilak Nagar Reach",
        description:
          "Accessible from Tilak Nagar station, Chembur railway corridor, and the Eastern Express Highway via Amar Mahal."
      },
      {
        id: "trackable-id",
        title: "Trackable Reference Receipts",
        description:
          "Every inquiry submitted on this portal receives a unique RH reference code for transparent reception follow-up."
      }
    ],
    arrivalGuides: [
      {
        id: "rail",
        label: "Local Rail",
        corridor: "Harbour Line · Tilak Nagar & Chembur",
        summary:
          "Located in Pestom Sagar Colony near Tilak Nagar and Chembur Harbour Line stations, making short auto-rickshaw transfers straightforward.",
        landmarkTip: "Ask for Pestom Sagar Road No. 2, Chembur West (PIN 400089)."
      },
      {
        id: "highway",
        label: "Express Highway",
        corridor: "Eastern Express Highway · Amar Mahal",
        summary:
          "Direct turn-off from the Eastern Express Highway near Amar Mahal / Chheda Nagar into Pestom Sagar residential lanes.",
        landmarkTip: `Share GPS coordinates ${lat}, ${lon} with your cab driver.`
      },
      {
        id: "local",
        label: "Local Landmarks",
        corridor: "Pestom Sagar Colony · Chheda Nagar",
        summary:
          "Calm residential hospital street on Road No. 2 within Pestom Sagar Colony, M/W Ward, Chembur West, Mumbai.",
        landmarkTip: "Keep the Driver Direction Slip handy for exact lane guidance."
      }
    ],
    faqs: [
      {
        id: "appointment",
        question: "How can I request an outpatient appointment or consultation?",
        answer:
          `Choose a care pathway above to prefill the Direct Patient Desk form, or call ${mobileFormatted} directly to speak with our reception team.`
      },
      {
        id: "location",
        question: "What landmark should I share with a cab or ambulance driver?",
        answer:
          "Share 'Rane Hospital Multispeciality, Road No. 2, Pestom Sagar Colony, Chembur West, Mumbai 400089' or open the high-contrast Driver Direction Slip in the Location section."
      },
      {
        id: "records",
        question: "Can I send referral notes or prior reports by email?",
        answer:
          `Yes. Submit an inquiry below to receive a Reference ID, then use the 'Send via Email App' button to attach summaries for ${email}.`
      },
      {
        id: "tracking",
        question: "How do I check the status of a patient inquiry I submitted?",
        answer:
          "Every inquiry receives an instant Reference ID (e.g., RH-20261213-1234). Switch to the 'Track Reference' tab in the Contact section anytime."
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
  const department = String(body.department || "").trim().slice(0, 120);
  const doctorName = String(body.doctorName || "").trim().slice(0, 120);
  const preferredDate = String(body.preferredDate || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > 120) {
    return { error: "Please enter the patient or visitor full name (up to 120 characters)." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { error: "Please provide a valid email address so our reception desk can respond." };
  }
  if (!phone || phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
    return { error: "Please provide a valid contact phone number." };
  }
  if (!subject || subject.length > 160) {
    return { error: "Please specify a consultation subject or query." };
  }
  if (preferredDate && !DATE_PATTERN.test(preferredDate)) {
    return { error: "Preferred visit date must be formatted as YYYY-MM-DD." };
  }
  if (message.length < 3 || message.length > 2000) {
    return { error: "Please describe your visit requirement or question (3 to 2000 characters)." };
  }

  return {
    data: { name, email, phone, subject, visitType, department, doctorName, preferredDate, message }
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
  const catalogPath = options.catalogPath || DEFAULT_CATALOG_PATH;
  const preloadedLead = options.preloadedLead || null;
  const preloadedCatalog = options.preloadedCatalog || null;
  const inquiriesPath = options.inquiriesPath || DEFAULT_INQUIRIES_PATH;
  const distDir = options.distDir || DEFAULT_DIST_DIR;

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "64kb" }));

  // Serialize file writes so concurrent inquiry submissions never clobber one another.
  let writeChain = Promise.resolve();

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "rane-hospital-api",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/hospital", async (_req, res, next) => {
    try {
      let lead = preloadedLead;
      try {
        const rawLead = await fsp.readFile(leadPath, "utf8");
        lead = JSON.parse(rawLead);
      } catch (readErr) {
        if (!lead) throw readErr;
      }
      res.json(buildHospitalProfile(lead));
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/catalog", async (_req, res, next) => {
    try {
      let catalog = preloadedCatalog;
      try {
        const rawCatalog = await fsp.readFile(catalogPath, "utf8");
        catalog = JSON.parse(rawCatalog);
      } catch (readErr) {
        if (!catalog) throw readErr;
      }
      res.json(catalog);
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

    const {
      name,
      email,
      phone,
      subject,
      visitType,
      department,
      doctorName,
      preferredDate,
      message
    } = validation.data;
    const now = new Date();
    const dateSlug = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = crypto.randomInt(1000, 9999);
    const reference = `RH-${dateSlug}-${randomSuffix}`;
    const visitDateLabel = preferredDate || "Flexible / Earliest Slot";

    const record = {
      reference,
      status: "received",
      createdAt: now.toISOString(),
      name,
      email,
      phone,
      subject,
      visitType,
      department: department || null,
      doctorName: doctorName || null,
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

      const summaryLines = [
        `Rane Hospital Pvt. Ltd. — Patient Inquiry (${reference})`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Pathway: ${visitType}`,
        department ? `Department: ${department}` : null,
        doctorName ? `Preferred Doctor: ${doctorName}` : null,
        `Subject: ${subject}`,
        `Preferred Date: ${visitDateLabel}`,
        `Notes: ${message}`
      ].filter(Boolean);
      const summaryText = summaryLines.join("\n");

      const mailtoHref =
        `mailto:info@ranehospital.com,sandiprane1@gmail.com?subject=${encodeURIComponent(`[${reference}] ${subject}`)}` +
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
          department: department || undefined,
          doctorName: doctorName || undefined,
          preferredDate: visitDateLabel,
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
        department: match.department || undefined,
        doctorName: match.doctorName || undefined,
        preferredDate: match.visitDateLabel,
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
    console.error("[rane-hospital-api]", err);
    res.status(500).json({ error: "Unable to process request right now." });
  });

  return app;
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainModule) {
  const port = Number(process.env.PORT || 5050);
  const app = createApp();
  app.listen(port, () => {
    console.log(`Rane Hospital API listening on http://localhost:${port}`);
  });
}
