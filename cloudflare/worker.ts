import { sendToFormspree } from '../lib/enquiry-formspree.ts';
import { handleEnquiry } from '../lib/enquiry-request.ts';

type Env = {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  FORMSPREE_FORM_ID?: string;
};

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/enquiries/' && url.pathname !== '/api/enquiries') {
      return env.ASSETS.fetch(request);
    }

    return handleEnquiry(request, async enquiry => {
      const formId = env.FORMSPREE_FORM_ID?.trim();
      if (!formId) throw new Error('Formspree is not configured.');
      await sendToFormspree(formId, { ...enquiry, receivedAt: new Date().toISOString() }, url.origin);
    });
  },
};
