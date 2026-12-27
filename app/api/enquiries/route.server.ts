import { handleEnquiry } from '../../../lib/enquiry-request.ts';
import { storeEnquiry } from '../../../lib/enquiry-storage.ts';

export const runtime = 'nodejs';

export function POST(request: Request) {
  const host = request.headers.get('host');
  const origins = [];
  if (process.env.SITE_URL) origins.push(new URL(process.env.SITE_URL).origin);
  if (process.env.NODE_ENV !== 'production' && host) origins.push('http://' + host);
  return handleEnquiry(request, storeEnquiry, origins);
}
