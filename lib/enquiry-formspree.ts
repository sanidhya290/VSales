import type { StoredEnquiry } from './enquiry.ts';

export async function sendToFormspree(formId: string, enquiry: StoredEnquiry, siteUrl?: string) {
  if (!/^[a-z0-9]+$/i.test(formId)) throw new Error('Invalid Formspree form ID.');

  const headers: Record<string, string> = { Accept: 'application/json', 'Content-Type': 'application/json' };
  if (siteUrl) headers.Referer = new URL('/', siteUrl).href;

  const { id, email, ...details } = enquiry;
  const response = await fetch('https://formspree.io/f/' + formId, {
    method: 'POST',
    headers,
    body: JSON.stringify({ reference: id, ...details, ...(email && { email }) }),
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('Formspree did not accept the enquiry.');
}
