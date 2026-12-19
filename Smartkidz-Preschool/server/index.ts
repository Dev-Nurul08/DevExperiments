import express, { type Request, type Response, type NextFunction } from 'express';
import { promises as fs, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createInquiry,
  findPublicInquiry,
  initInquiryStore,
  validateInquiryPayload,
} from './store.js';

export interface PublicSchoolProfile {
  name: string;
  shortName: string;
  emblemTitle: string;
  categoryLabel: string;
  addressLine: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  fullAddress: string;
  lat: number;
  lon: number;
  mapLink: string;
  mapConfidencePercent: number;
  mobileRaw: string;
  mobileDisplay: string;
  emails: string[];
  facebookUrl: string;
  domainLabel: string;
  logoUrl: string;
  timingsDisclosure: string;
}

export interface RawLeadJson {
  name?: string;
  category?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  lat?: number;
  lon?: number;
  map_link?: string;
  mobile?: string;
  emails?: string[];
  socials?: { facebook?: string };
  website?: { checked?: string; listed?: string };
  map_confidence?: number;
}

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function formatIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw;
}

function cleanDomainHost(url?: string): string {
  if (!url) return 'smartkidzpune.com';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'smartkidzpune.com';
  }
}

export async function loadVerifiedProfile(
  rootDir = ROOT_DIR,
  preloadedLead?: RawLeadJson
): Promise<PublicSchoolProfile> {
  let lead: RawLeadJson;
  if (preloadedLead) {
    lead = preloadedLead;
  } else {
    const leadPath = path.join(rootDir, 'lead.json');
    const rawContent = await fs.readFile(leadPath, 'utf8');
    lead = JSON.parse(rawContent) as RawLeadJson;
  }

  const addressLine = (lead.address ?? '111/9 Moshi Road').trim();
  const city = (lead.city ?? 'Pimpri-Chinchwad').trim();
  const state = (lead.state ?? 'Maharashtra').trim();
  const pincode = (lead.pincode ?? '412105').trim();
  const mobileRaw = (lead.mobile ?? '+917385309930').trim();
  const lat = typeof lead.lat === 'number' ? lead.lat : 18.668434;
  const lon = typeof lead.lon === 'number' ? lead.lon : 73.833515;
  const rawName = (lead.name ?? 'Smartkidz Preschool , Borhadewadi, Moshi').replace(/\s+,/g, ',').trim();

  return {
    name: rawName,
    shortName: 'Smartkidz Preschool',
    emblemTitle: 'Vision Smart Kidz Pre-School',
    categoryLabel: 'Preschool & Day Care',
    addressLine,
    locality: 'Borhadewadi, Moshi',
    city,
    state,
    pincode,
    fullAddress: `${addressLine}, Borhadewadi, Moshi, ${city}, ${state} ${pincode}`,
    lat,
    lon,
    mapLink: lead.map_link ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
    mapConfidencePercent: Math.round((lead.map_confidence ?? 0.971) * 1000) / 10,
    mobileRaw,
    mobileDisplay: formatIndianPhone(mobileRaw),
    emails: Array.isArray(lead.emails) ? lead.emails : ['esmartkidzpune@gmail.com'],
    facebookUrl: lead.socials?.facebook ?? 'https://www.facebook.com/104838935639766',
    domainLabel: cleanDomainHost(lead.website?.checked ?? lead.website?.listed),
    logoUrl: '/media/smartkidz-logo.jpg',
    timingsDisclosure:
      'Batch timings, age cutoffs, and fee details are shared directly by the campus office upon enquiry or visit.',
  };
}

export interface CreateAppOptions {
  rootDir?: string;
  dataDir?: string;
  inquiriesPath?: string;
  preloadedLead?: RawLeadJson;
  serveStatic?: boolean;
}

export function createApp(options?: CreateAppOptions) {
  const rootDir = options?.rootDir ?? ROOT_DIR;
  const storeTarget = options?.inquiriesPath ?? options?.dataDir ?? path.join(rootDir, 'data');
  const distDir = path.join(rootDir, 'dist');
  const logoFile = path.join(rootDir, '01_facebook_profile.jpg');
  const shouldServeStatic = options?.serveStatic !== false;

  const app = express();
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/media/smartkidz-logo.jpg', (_req: Request, res: Response) => {
    if (!existsSync(logoFile)) {
      res.status(404).json({ ok: false, error: 'Logo asset not found' });
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.sendFile(logoFile);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'smartkidz-preschool-api',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/profile', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const profile = await loadVerifiedProfile(rootDir, options?.preloadedLead);
      res.json({ ok: true, profile });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/inquiries', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = validateInquiryPayload(req.body);
      if (!validated.ok) {
        res.status(400).json({
          ok: false,
          error: validated.errors[0]?.message ?? 'Please review the form details.',
          errors: validated.errors,
        });
        return;
      }

      const inquiry = await createInquiry(validated.data, storeTarget);
      res.status(201).json({
        ok: true,
        inquiry,
        message: 'Admission & campus visit enquiry registered. Keep your Reference ID handy.',
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/inquiries/:refId', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refIdParam = Array.isArray(req.params.refId) ? req.params.refId[0] : req.params.refId;
      const summary = await findPublicInquiry(refIdParam ?? '', storeTarget);
      if (!summary) {
        res.status(404).json({
          ok: false,
          error: 'No enquiry matched that Reference ID. Please verify the code (e.g., SKZ-2026-XXXXX).',
        });
        return;
      }
      res.json({ ok: true, inquiry: summary });
    } catch (err) {
      next(err);
    }
  });

  if (shouldServeStatic && existsSync(distDir)) {
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.use('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API route not found' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[server error]', err);
    res.status(500).json({ ok: false, error: 'Internal server error' });
  });

  return app;
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntrypoint) {
  const port = Number(process.env.PORT ?? 3000);
  const dataDir = path.join(ROOT_DIR, 'data');
  initInquiryStore(dataDir)
    .then(() => {
      const app = createApp({ rootDir: ROOT_DIR, dataDir });
      app.listen(port, '127.0.0.1', () => {
        console.log(`Smartkidz Preschool server listening on http://127.0.0.1:${port}`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize server:', err);
      process.exit(1);
    });
}
