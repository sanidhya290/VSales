import { validateEnquiry } from '../../lib/enquiry.ts';
import type { enquiryPayload } from './quote-validation.ts';

type QuoteRequest = ReturnType<typeof enquiryPayload> & { requestId: string };
type QuoteResult = { id: string; message?: never } | { message: string; id?: never };

const defaultError = 'We couldn’t save your enquiry. Please try again.';

export async function submitQuote(payload: QuoteRequest, formId?: string): Promise<QuoteResult> {
  if (formId) {
    if (!/^[a-z0-9]+$/i.test(formId)) return { message: defaultError };
    const { enquiry, error } = validateEnquiry(payload);
    if (error !== undefined) return { message: error };

    const { id, ...fields } = enquiry;
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) {
      if (value) body.set(key, value);
    }
    body.set('reference', id);
    body.set('_gotcha', payload.website);

    const response = await fetch('https://formspree.io/f/' + formId, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      redirect: 'error',
      referrerPolicy: 'strict-origin-when-cross-origin',
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 429) return { message: 'The form is busy. Try again later or call us directly.' };
    return response.ok ? { id } : { message: defaultError };
  }

  const response = await fetch('/api/enquiries/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result: { message?: unknown; id?: unknown } = await response.json();
  return response.ok && typeof result.id === 'string'
    ? { id: result.id }
    : { message: typeof result.message === 'string' && result.message ? result.message : defaultError };
}
