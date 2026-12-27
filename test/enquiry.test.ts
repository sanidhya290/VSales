import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { validateEnquiry } from '../lib/enquiry.ts';
import { saveLocalEnquiry } from '../lib/enquiry-local.ts';

const input = {
  requestId: '11111111-1111-4111-8111-111111111111',
  name: 'Test Customer',
  email: 'test@example.com',
  phone: '+91 98765 43210',
  part: 'M8 Allen bolts',
  quantity: '12',
};

test('an accepted enquiry includes both contact fields and a reference', () => {
  const { enquiry } = validateEnquiry(input);
  assert.ok(enquiry);
  assert.equal(enquiry.id, input.requestId);
  assert.equal(enquiry.email, input.email);
  assert.equal(enquiry.phone, input.phone);
  for (const field of ['email', 'phone']) {
    assert.match(validateEnquiry({ ...input, [field]: ' ' }).error ?? '', /both your email address and phone number/);
  }
  assert.ok(validateEnquiry({ ...input, quantity: '2.5' }).error);
  assert.ok(validateEnquiry({ ...input, website: 'spam' }).error);
});

test('retries retain the original stored record', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'vinayak-test-'));
  try {
    const { enquiry } = validateEnquiry(input);
    assert.ok(enquiry);
    assert.equal(await saveLocalEnquiry(directory, enquiry), true);
    assert.equal(await saveLocalEnquiry(directory, { ...enquiry, part: 'changed' }), false);
    const saved = JSON.parse(await readFile(join(directory, enquiry.id + '.json'), 'utf8'));
    assert.equal(saved.part, input.part);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
