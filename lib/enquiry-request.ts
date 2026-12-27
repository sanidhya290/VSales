import { maxEnquiryBytes, validateEnquiry, type Enquiry } from './enquiry.ts';

function reply(body: { message: string } | { id: string }, status: number) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function parseBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let content = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxEnquiryBytes) {
        await reader.cancel();
        return null;
      }
      content += decoder.decode(value, { stream: true });
    }
    return JSON.parse(content + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function handleEnquiry(
  request: Request,
  store: (enquiry: Enquiry) => Promise<void>,
  additionalOrigins: string[] = [],
) {
  if (request.method !== 'POST') {
    return Response.json({ message: 'Use the enquiry form.' }, {
      status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
    });
  }

  const origin = request.headers.get('origin');
  const isExternal = request.headers.get('sec-fetch-site') === 'cross-site';
  if (isExternal || (origin && ![new URL(request.url).origin, ...additionalOrigins].includes(origin))) {
    return reply({ message: 'Submit the enquiry from the Vinayak Sales website.' }, 403);
  }

  const contentType = request.headers.get('content-type')?.split(';')[0].trim();
  if (contentType !== 'application/json') return reply({ message: 'Submit the enquiry from the form.' }, 415);

  const { enquiry, error } = validateEnquiry(await parseBody(request));
  if (error !== undefined) return reply({ message: error }, 400);

  try {
    await store(enquiry);
  } catch {
    console.error('Vinayak Sales enquiry storage was unavailable.');
    return reply({ message: 'We couldn’t save your enquiry. Try again or call +91 98260 66251.' }, 503);
  }
  return reply({ id: enquiry.id }, 201);
}
