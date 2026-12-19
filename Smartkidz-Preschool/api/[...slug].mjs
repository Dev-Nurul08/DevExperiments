import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../dist-server/index.js';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const preloadedLead = require('../lead.json');

const app = createApp({
  rootDir: ROOT_DIR,
  preloadedLead,
  inquiriesPath: '/tmp/smartkidz-preschool-inquiries.json',
  serveStatic: false,
});

export default app;
