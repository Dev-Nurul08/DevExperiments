import path from "node:path";
import { fileURLToPath } from "node:url";
import { createApp } from "../backend/server.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

const app = createApp({
  leadPath: path.join(ROOT_DIR, "lead.json"),
  catalogPath: path.join(ROOT_DIR, "backend", "data", "hospital_catalog.json"),
  inquiriesPath: "/tmp/rane-hospital-inquiries.json",
  distDir: path.join(ROOT_DIR, "__vercel_cdn_serves_dist__")
});

export default app;
