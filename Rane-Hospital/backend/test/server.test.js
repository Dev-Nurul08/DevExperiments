import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { createApp } from "../server.js";

describe("Rane Hospital Multispeciality Backend API", () => {
  let server;
  let baseUrl;
  let tempDir;

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "rane-hospital-test-"));
    const inquiriesPath = path.join(tempDir, "inquiries.json");
    const app = createApp({ inquiriesPath });

    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  test("GET /api/health responds with ok status", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(body.service, "rane-hospital-api");
  });

  test("GET /api/hospital loads verified lead.json details", async () => {
    const res = await fetch(`${baseUrl}/api/hospital`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.name, "Rane Hospital Multispeciality");
    assert.equal(body.address.pincode, "400089");
    assert.equal(body.contact.mobile, "+91 93247 30004");
    assert.equal(body.contact.email, "sandiprane1@gmail.com");
    assert.equal(body.coordinates.lat, 19.069721);
    assert.equal(body.coordinates.lon, 72.903713);
    assert.equal(body.mapConfidencePct, 99.5);
  });

  test("POST /api/inquiries validates required fields", async () => {
    const res = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad-email", phone: "12", message: "hi" })
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(body.error);
  });

  test("POST /api/inquiries persists record and GET /api/inquiries/:reference returns non-PII status", async () => {
    const createRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Aarav Kulkarni",
        email: "aarav@example.com",
        phone: "+91 98201 11223",
        subject: "OPD Consultation Appointment Request",
        visitType: "OPD Consultation",
        preferredDate: "2026-12-20",
        message: "Requesting morning outpatient consultation slot."
      })
    });

    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.match(created.reference, /^RH-\d{8}-\d{4}$/);
    assert.equal(created.status, "received");

    const lookupRes = await fetch(`${baseUrl}/api/inquiries/${created.reference}`);
    assert.equal(lookupRes.status, 200);
    const lookedUp = await lookupRes.json();
    assert.equal(lookedUp.reference, created.reference);
    assert.equal(lookedUp.status, "received");
    assert.equal(lookedUp.visitType, "OPD Consultation");
    // Must not leak PII in public lookup
    assert.equal(lookedUp.email, undefined);
    assert.equal(lookedUp.phone, undefined);
    assert.equal(lookedUp.name, undefined);
  });
});
