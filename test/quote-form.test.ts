import assert from 'node:assert/strict';
import test from 'node:test';
import {
  customPartChoice, enquiryPayload, initialQuoteValues, prefillPart, quoteValidation,
} from '../components/QuoteForm/quote-validation.ts';
import { validateEnquiry } from '../lib/enquiry.ts';

test('quote links prefill catalogue entries and keep custom part descriptions', () => {
  assert.deepEqual(prefillPart('V-belts'), { partChoice: 'V-belts', customPart: '' });
  assert.deepEqual(prefillPart('Fasteners & clips'), { partChoice: 'Fasteners & clips', customPart: '' });
  assert.deepEqual(prefillPart('Help identifying a part'), {
    partChoice: customPartChoice, customPart: 'Help identifying a part',
  });
});

test('a valid custom part passes Yup and the enquiry API validator', async () => {
  const values = {
    ...initialQuoteValues, ...prefillPart('Odd-size clip'), name: 'Test Buyer',
    email: 'buyer@example.com', phone: '+91 98765 43210', quantity: '25',
  };
  await quoteValidation.validate(values);
  const payload = enquiryPayload(values);
  assert.equal(payload.part, 'Odd-size clip');
  assert.equal('customPart' in payload, false);
  assert.ok(validateEnquiry({ ...payload, requestId: '11111111-1111-4111-8111-111111111111' }).enquiry);
});

test('Yup requires both contact fields and a description when Other is selected', async () => {
  const values = { ...initialQuoteValues, name: 'Test Buyer', partChoice: customPartChoice };
  await assert.rejects(quoteValidation.validateAt('customPart', values), /Enter a part name or description/);
  await assert.rejects(quoteValidation.validateAt('email', { ...values, phone: '+91 98765 43210' }), /Enter your email address/);
  await assert.rejects(quoteValidation.validateAt('phone', { ...values, email: 'buyer@example.com' }), /Enter your phone number/);
});
