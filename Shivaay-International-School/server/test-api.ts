import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from './index.js';
import { deleteInquiryForTest } from './inquiryStore.js';

async function requestJson(
  baseUrl: string,
  method: string,
  path: string,
  body?: unknown
): Promise<{ status: number; json: Record<string, unknown> }> {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = (await res.json()) as Record<string, unknown>;
  return { status: res.status, json };
}

async function runTests() {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('Failed to bind test server');
  }
  const baseUrl = `http://127.0.0.1:${address.port}`;

  let createdRefId = '';
  try {
    const health = await requestJson(baseUrl, 'GET', '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.ok, true);
    assert.equal(health.json.school, 'Shivaay International School');

    const school = await requestJson(baseUrl, 'GET', '/api/school');
    assert.equal(school.status, 200);
    assert.equal(school.json.name, 'Shivaay International School');
    assert.equal((school.json as Record<string, unknown>).hot_score, undefined);
    assert.equal((school.json as Record<string, unknown>).hot_rank, undefined);

    const invalid = await requestJson(baseUrl, 'POST', '/api/inquiries', {
      parentName: 'A',
      phone: '1234',
      program: '',
    });
    assert.equal(invalid.status, 400);
    assert.equal(invalid.json.ok, false);

    const created = await requestJson(baseUrl, 'POST', '/api/inquiries', {
      parentName: 'Test Guardian',
      studentName: 'Aarav Test',
      phone: '9876543210',
      email: 'guardian@example.com',
      program: 'Math Classes',
      supportMode: 'Day Scholar (08:00 AM - 02:00 PM)',
      inquiryType: 'New Admission Enquiry',
      gradeLevel: 'Class 4',
      message: 'Checking admission timings.',
    });
    assert.equal(created.status, 201);
    assert.equal(created.json.ok, true);
    const receipt = created.json.receipt as Record<string, unknown>;
    createdRefId = String(receipt.referenceId);
    assert.match(createdRefId, /^SIS-\d{4}-[A-F0-9]{6}$/);

    const lookup = await requestJson(baseUrl, 'GET', `/api/inquiries/${createdRefId}`);
    assert.equal(lookup.status, 200);
    const lookedUpReceipt = lookup.json.receipt as Record<string, unknown>;
    assert.equal(lookedUpReceipt.referenceId, createdRefId);
    assert.equal(lookedUpReceipt.parentName, undefined);
    assert.equal(lookedUpReceipt.phone, undefined);
    assert.equal(lookedUpReceipt.email, undefined);

    const missing = await requestJson(baseUrl, 'GET', '/api/inquiries/SIS-2026-000000');
    assert.equal(missing.status, 404);

    console.log('ALL API TESTS PASSED:', createdRefId);
  } finally {
    if (createdRefId) {
      deleteInquiryForTest(createdRefId);
    }
    server.close();
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
