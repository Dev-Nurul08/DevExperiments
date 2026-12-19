import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getVerifiedSchoolProfile, type RawLeadJson } from './schoolData.js';
import {
  createInquiry,
  lookupInquiryStatus,
  validateInquiryPayload,
} from './inquiryStore.js';

export interface CreateAppOptions {
  leadPath?: string;
  preloadedLead?: RawLeadJson;
  inquiriesPath?: string;
  distDir?: string;
}

export function createApp(options: CreateAppOptions = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  const schoolDataOpts = {
    leadPath: options.leadPath,
    preloadedLead: options.preloadedLead,
  };

  app.get('/api/health', (_req, res) => {
    const profile = getVerifiedSchoolProfile(schoolDataOpts);
    res.json({
      ok: true,
      service: 'shivaay-international-school-api',
      school: profile.name,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/school', (_req, res) => {
    res.json(getVerifiedSchoolProfile(schoolDataOpts));
  });

  app.post('/api/inquiries', (req, res) => {
    const validation = validateInquiryPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({
        ok: false,
        error: 'Validation failed',
        errors: validation.errors,
      });
      return;
    }

    const receipt = createInquiry(validation.data, options.inquiriesPath);
    res.status(201).json({
      ok: true,
      receipt,
    });
  });

  app.get('/api/inquiries/:referenceId', (req, res) => {
    const receipt = lookupInquiryStatus(req.params.referenceId, options.inquiriesPath);
    if (!receipt) {
      res.status(404).json({
        ok: false,
        error: 'No enquiry found matching that Reference ID.',
      });
      return;
    }

    res.json({
      ok: true,
      receipt,
    });
  });

  const distDir = options.distDir ?? path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        index: 'index.html',
        maxAge: '1h',
      })
    );

    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return app;
}

const isMain =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const port = Number(process.env.PORT ?? 3000);
  const app = createApp();
  app.listen(port, '0.0.0.0', () => {
    console.log(`Shivaay International School server running on http://127.0.0.1:${port}`);
  });
}
