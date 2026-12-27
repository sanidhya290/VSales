export const maxEnquiryBytes = 8192;

export const enquiryLimits = {
  name: 100, email: 254, phone: 32, part: 160, size: 160,
  quantity: 7, notes: 900, website: 200, requestId: 36,
};

export const enquiryEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const enquiryQuantityPattern = /^[1-9]\d{0,6}$/;

export function isEnquiryPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return /^[+\d ().-]+$/.test(phone) && digits.length >= 7 && digits.length <= 15;
}

type EnquiryFields = Record<keyof typeof enquiryLimits, string>;
export type Enquiry = Omit<EnquiryFields, 'website' | 'requestId'> & { id: string };
export type StoredEnquiry = Enquiry & { receivedAt: string };
type Validation = { error: string; enquiry?: never } | { enquiry: Enquiry; error?: never };

export function validateEnquiry(input: unknown): Validation {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Enter your enquiry details and try again.' };
  }

  const values = input as Record<string, unknown>;
  const fields = { name: '', email: '', phone: '', part: '', size: '', quantity: '', notes: '', website: '', requestId: '' };
  for (const name of Object.keys(enquiryLimits) as (keyof EnquiryFields)[]) {
    const value = values[name] ?? '';
    if (typeof value !== 'string' || value.length > enquiryLimits[name]) {
      return { error: 'A field contains an invalid value or is too long.' };
    }
    fields[name] = value.trim();
  }

  if (fields.website) return { error: 'The enquiry could not be accepted.' };
  if (!fields.name || !fields.part) return { error: 'Enter your name and the part you need.' };
  if (!fields.email && !fields.phone) return { error: 'Enter an email address or phone number so we can reply.' };
  if (fields.email && !enquiryEmailPattern.test(fields.email)) {
    return { error: 'Check your email address and try again.' };
  }
  if (fields.phone && !isEnquiryPhone(fields.phone)) {
    return { error: 'Enter a phone number with 7 to 15 digits.' };
  }
  if (fields.quantity && !enquiryQuantityPattern.test(fields.quantity)) {
    return { error: 'Enter a whole quantity greater than zero.' };
  }
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(fields.requestId)) {
    return { error: 'Refresh the page and resubmit your enquiry.' };
  }
  const { website, requestId, ...enquiry } = fields;
  return { enquiry: { id: requestId.toLowerCase(), ...enquiry } };
}
