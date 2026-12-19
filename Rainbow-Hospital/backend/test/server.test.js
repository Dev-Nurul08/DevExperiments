import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { createApp } from "../server.js";

describe("Rainbow Hospital Backend API", () => {
  let server;
  let baseUrl;
  let tempDir;

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "rainbow-hospital-test-"));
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
    assert.equal(body.service, "rainbow-hospital-api");
  });

  test("GET /api/hospital loads verified lead.json details for Nanded", async () => {
    const res = await fetch(`${baseUrl}/api/hospital`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.name, "Rainbow Hospital");
    assert.equal(body.address.city, "Nanded");
    assert.equal(body.address.state, "Maharashtra");
    assert.equal(body.address.pincode, "431602");
    assert.equal(body.address.street, "Anna Bhau Sathe Chowk, Samratnagar");
    assert.equal(body.contact.mobile, "+91 73877 89060");
    assert.equal(body.contact.email, "rainbowhospitalnanded@gmail.com");
    assert.equal(body.coordinates.lat, 19.162406);
    assert.equal(body.coordinates.lon, 77.318367);
    assert.equal(body.mapConfidencePct, 95.4);
    assert.equal(body.website.domainDisplay, "rainbowhospitalnanded.in");
  });

  test("POST /api/inquiries validates required fields cleanly", async () => {
    const res = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "invalid-email", phone: "123", message: "ok" })
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(body.error);
  });

  test("POST /api/inquiries persists record and GET /api/inquiries/:reference omits PII", async () => {
    const createRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Sneha Deshmukh",
        email: "sneha.deshmukh@example.com",
        phone: "+91 98230 44556",
        subject: "Family & Mother-Child Care Desk Inquiry",
        visitType: "Family Care Desk",
        preferredWindow: "Morning Session",
        callerRole: "Parent / Guardian",
        preferredDate: "2026-12-22",
        message: "Requesting confirmation of consultation timings at Samratnagar desk."
      })
    });

    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.match(created.reference, /^RBH-\d{8}-\d{4}$/);
    assert.equal(created.status, "received");
    assert.equal(created.inquiry.visitType, "Family Care Desk");
    assert.equal(created.inquiry.preferredWindow, "Morning Session");

    const lookupRes = await fetch(`${baseUrl}/api/inquiries/${created.reference}`);
    assert.equal(lookupRes.status, 200);
    const lookedUp = await lookupRes.json();
    assert.equal(lookedUp.reference, created.reference);
    assert.equal(lookedUp.status, "received");
    assert.equal(lookedUp.visitType, "Family Care Desk");
    assert.equal(lookedUp.preferredWindow, "Morning Session");
    assert.equal(lookedUp.email, undefined);
    assert.equal(lookedUp.phone, undefined);
    assert.equal(lookedUp.name, undefined);
  });
});
