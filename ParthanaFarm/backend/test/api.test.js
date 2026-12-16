import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createApp } from "../server.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LEAD_PATH = path.resolve(__dirname, "..", "..", "lead.json");

let server;
let baseUrl;
let tempDir;
let inquiriesPath;

before(async () => {
  tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "prathana-farm-test-"));
  inquiriesPath = path.join(tempDir, "inquiries.json");
  const app = createApp({
    leadPath: LEAD_PATH,
    inquiriesPath,
    distDir: path.join(tempDir, "no-dist")
  });
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (tempDir) {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
});

test("GET /api/health returns healthy service status", async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, "ok");
  assert.equal(data.service, "prathana-farm-api");
});

test("GET /api/farm loads verified ground-truth profile from lead.json", async () => {
  const res = await fetch(`${baseUrl}/api/farm`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.name, "Prathana Farm");
  assert.equal(data.coordinates.lat, 22.461037);
  assert.equal(data.coordinates.lon, 73.18919);
  assert.equal(data.contact.email, "prathanafarm@gmail.com");
  assert.equal(data.contact.mobilePrimary, "+91 92270 05500");
  assert.equal(data.metrics[0].value, 100000);
  assert.equal(data.metrics[1].value, 7);
});

test("POST /api/inquiries validates payload and rejects invalid dates", async () => {
  const res = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Aarav Patel",
      email: "aarav@example.com",
      phone: "+91 9825012345",
      subject: "Birthday Celebration",
      checkin: "2026-12-20",
      checkout: "2026-12-18",
      message: "Checking dates"
    })
  });
  assert.equal(res.status, 400);
  const data = await res.json();
  assert.match(data.error, /Departure date cannot be earlier/);
});

test("POST /api/inquiries persists record and GET /api/inquiries/:reference returns non-PII status", async () => {
  const createRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Meera Shah",
      email: "meera@example.com",
      phone: "+91 9825099887",
      subject: "Signature Full Estate Buyout",
      eventType: "Wedding Anniversary",
      guests: 120,
      rooms: 7,
      checkin: "2026-12-24",
      checkout: "2026-12-26",
      message: "Looking for garden lawn and all 7 rooms for family anniversary celebration."
    })
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.match(created.reference, /^PF-\d{8}-\d{4}$/);
  assert.equal(created.status, "received");

  const trackRes = await fetch(`${baseUrl}/api/inquiries/${created.reference}`);
  assert.equal(trackRes.status, 200);
  const tracked = await trackRes.json();
  assert.equal(tracked.reference, created.reference);
  assert.equal(tracked.status, "received");
  assert.equal(tracked.eventType, "Wedding Anniversary");
  assert.equal(tracked.email, undefined);
  assert.equal(tracked.phone, undefined);
});

test("GET /api/inquiries/:reference returns 404 for unknown reference", async () => {
  const res = await fetch(`${baseUrl}/api/inquiries/PF-20260101-0000`);
  assert.equal(res.status, 404);
});
