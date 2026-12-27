import assert from 'node:assert/strict';
import test from 'node:test';
import { sendToFormspree } from '../lib/enquiry-formspree.ts';

const enquiry = {
  id: '11111111-1111-4111-8111-111111111111',
  name: 'Test customer', email: 'customer@example.com', phone: '+91 98765 43210',
  part: 'Allen bolts', size: 'M8', quantity: '12', notes: 'Test only', receivedAt: '2026-12-27T00:00:00Z',
};

test('Formspree receives the validated quote fields and the website reference', async context => {
  const send = context.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
    assert.equal(url, 'https://formspree.io/f/exampleid');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    assert.equal(new Headers(options.headers).get('referer'), 'https://example.com/');
    const { id, ...details } = enquiry;
    assert.deepEqual(JSON.parse(String(options.body)), { reference: id, ...details });
    return new Response(null, { status: 200 });
  });

  await sendToFormspree('exampleid', enquiry, 'https://example.com');
  assert.equal(send.mock.callCount(), 1);
});

test('Formspree rejection surfaces as failure and invalid IDs are never fetched', async context => {
  const send = context.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 429 }));
  await assert.rejects(sendToFormspree('exampleid', enquiry), /did not accept/);
  await assert.rejects(sendToFormspree('../exampleid', enquiry), /Invalid Formspree/);
  assert.equal(send.mock.callCount(), 1);
});
