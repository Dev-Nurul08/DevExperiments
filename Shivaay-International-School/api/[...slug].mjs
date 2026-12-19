import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../dist-server/server/index.js';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const preloadedLead = require('../lead.json');

const app = createApp({
  leadPath: path.join(ROOT_DIR, 'lead.json'),
  preloadedLead,
  inquiriesPath: '/tmp/shivaay-international-school-inquiries.json',
  distDir: path.join(ROOT_DIR, '__vercel_cdn_serves_dist__'),
});

export default app;
