import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { createApp } from './index.js';
import { initInquiryStore } from './store.js';

async function runTests() {
  const tempDataDir = await fs.mkdtemp(path.join(os.tmpdir(), 'smartkidz-api-test-'));
  await initInquiryStore(tempDataDir);

  const app = createApp({
    rootDir: process.cwd(),
    dataDir: tempDataDir,
  });

  const server = await new Promise<ReturnType<typeof app.listen>>((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  try {
    const { port } = server.address() as AddressInfo;
    const base = `http://127.0.0.1:${port}`;

    // 1. Health check
    const healthRes = await fetch(`${base}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthBody = (await healthRes.json()) as { ok: boolean; service: string };
    assert.equal(healthBody.ok, true);
    assert.equal(healthBody.service, 'smartkidz-preschool-api');

    // 2. Verified Profile check (and confirm internal lead-scoring fields are NOT exposed)
    const profileRes = await fetch(`${base}/api/profile`);
    assert.equal(profileRes.status, 200);
    const profileJson = (await profileRes.json()) as { ok: boolean; profile: Record<string, unknown> };
    assert.equal(profileJson.ok, true);
    assert.equal(profileJson.profile.mobileRaw, '+917385309930');
    assert.equal(profileJson.profile.pincode, '412105');
    assert.equal('hot_rank' in profileJson.profile, false);
    assert.equal('hot_score' in profileJson.profile, false);

    // 3. Logo media check
    const logoRes = await fetch(`${base}/media/smartkidz-logo.jpg`);
    assert.equal(logoRes.status, 200);
    assert.match(logoRes.headers.get('content-type') ?? '', /image\/jpeg/);

    // 4. Inquiry validation failure check
    const badRes = await fetch(`${base}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ parentName: 'A', phone: '123' }),
    });
    assert.equal(badRes.status, 400);

    // 5. Valid Inquiry creation
    const createRes = await fetch(`${base}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        parentName: 'Sneha Kulkarni',
        phone: '9876543210',
        email: 'sneha@example.com',
        childAgeGroup: '2.5 - 3.5 yrs',
        programTrack: 'Nursery',
        carePreference: 'Preschool + Day Care',
        contactMode: 'In-Person Campus Tour',
        message: 'Looking for morning batch and afternoon day care details.',
      }),
    });
    assert.equal(createRes.status, 201);
    const created = (await createRes.json()) as {
      ok: boolean;
      inquiry: { refId: string; status: string; programTrack: string };
    };
    assert.equal(created.ok, true);
    assert.match(created.inquiry.refId, /^SKZ-\d{4}-[A-Z0-9]{5}$/);

    // 6. Non-PII public lookup check
    const lookupRes = await fetch(`${base}/api/inquiries/${created.inquiry.refId}`);
    assert.equal(lookupRes.status, 200);
    const lookedUp = (await lookupRes.json()) as {
      ok: boolean;
      inquiry: Record<string, unknown>;
    };
    assert.equal(lookedUp.ok, true);
    assert.equal(lookedUp.inquiry.refId, created.inquiry.refId);
    assert.equal(lookedUp.inquiry.programTrack, 'Nursery');
    assert.equal('phone' in lookedUp.inquiry, false);
    assert.equal('email' in lookedUp.inquiry, false);
    assert.equal('parentName' in lookedUp.inquiry, false);

    // 7. Unknown Ref ID check
    const missingRes = await fetch(`${base}/api/inquiries/SKZ-2026-ZZZZZ`);
    assert.equal(missingRes.status, 404);

    console.log('ALL API TESTS PASSED:', {
      profileName: profileJson.profile.name,
      createdRef: created.inquiry.refId,
    });
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await fs.rm(tempDataDir, { recursive: true, force: true });
  }
}

runTests().catch((err) => {
  console.error('API TEST FAILED:', err);
  process.exit(1);
});
