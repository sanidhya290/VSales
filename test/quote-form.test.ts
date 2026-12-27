import assert from 'node:assert/strict';
import test from 'node:test';
import {
  customPartChoice, enquiryPayload, initialQuoteValues, prefillPart, quoteValidation,
} from '../components/QuoteForm/quote-validation.ts';
import { validateEnquiry } from '../lib/enquiry.ts';
import { submitQuote } from '../components/QuoteForm/submit-quote.ts';

test('quote links prefill catalogue entries and keep custom part descriptions', () => {
  assert.deepEqual(prefillPart('V-belts'), { partChoice: 'V-belts', customPart: '' });
  assert.deepEqual(prefillPart('Fasteners & clips'), { partChoice: 'Fasteners & clips', customPart: '' });
  assert.deepEqual(prefillPart('Help identifying a part'), {
    partChoice: customPartChoice, customPart: 'Help identifying a part',
  });
});

test('a valid custom part passes Yup and the enquiry API validator', async () => {
  const values = {
    ...initialQuoteValues, ...prefillPart('Odd-size clip'), name: 'Test Buyer', phone: '+91 98765 43210', quantity: '25',
  };
  await quoteValidation.validate(values);
  const payload = enquiryPayload(values);
  assert.equal(payload.part, 'Odd-size clip');
  assert.equal('customPart' in payload, false);
  assert.ok(validateEnquiry({ ...payload, requestId: '11111111-1111-4111-8111-111111111111' }).enquiry);
});

test('Yup asks for a contact and a description when Other is selected', async () => {
  const values = { ...initialQuoteValues, name: 'Test Buyer', partChoice: customPartChoice };
  await assert.rejects(quoteValidation.validateAt('customPart', values), /Enter a part name or description/);
  await assert.rejects(quoteValidation.validate({ ...values, customPart: 'Swivel bracket' }), /either an email address or a phone number/);
});

test('browser Formspree delivery sends the validated enquiry and its confirmation reference', async context => {
  const values = { ...initialQuoteValues, ...prefillPart('Hex bolts'), name: 'Sample Buyer', phone: '+91 98260 66251' };
  const requestId = '11111111-1111-4111-8111-111111111111';
  const send = context.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
    assert.equal(url, 'https://formspree.io/f/exampleid');
    assert.ok(options.body instanceof FormData);
    assert.equal(options.body.get('reference'), requestId);
    assert.equal(options.body.get('part'), 'Hex bolts');
    assert.equal(options.body.has('email'), false);
    return new Response(null, { status: 200 });
  });
  assert.deepEqual(await submitQuote({ ...enquiryPayload(values), requestId }, 'exampleid'), { id: requestId });
  assert.equal(send.mock.callCount(), 1);
});
