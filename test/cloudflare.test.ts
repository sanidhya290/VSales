import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../cloudflare/worker.ts';

const env = {
  ASSETS: { fetch: async () => new Response('Static asset') },
  FORMSPREE_FORM_ID: 'exampleid',
};

const sample = {
  requestId: '11111111-1111-4111-8111-111111111111',
  name: 'Sample Buyer',
  email: 'buyer@example.com',
  phone: '+91 98765 43210',
  part: 'V-belts',
  quantity: '2',
};

test('Cloudflare serves static assets and forwards only accepted enquiries', async context => {
  const submit = context.mock.method(globalThis, 'fetch', async (endpoint: string, request: RequestInit) => {
    assert.equal(endpoint, 'https://formspree.io/f/exampleid');
    assert.equal(new Headers(request.headers).get('Referer'), 'https://example.com/');
    const enquiry = JSON.parse(String(request.body));
    assert.equal(enquiry.reference, sample.requestId);
    assert.equal(enquiry.part, sample.part);
    return new Response(null, { status: 200 });
  });

  const asset = await worker.fetch(new Request('https://example.com/products/'), env);
  assert.equal(await asset.text(), 'Static asset');

  const request = (origin: string) => new Request('https://example.com/api/enquiries/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin },
    body: JSON.stringify(sample),
  });
  assert.equal((await worker.fetch(request('https://another.example'), env)).status, 403);
  const response = await worker.fetch(request('https://example.com'), env);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: sample.requestId });
  assert.equal(submit.mock.callCount(), 1);
});
