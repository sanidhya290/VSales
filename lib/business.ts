export const business = {
  name: 'Vinayak Sales',
  email: 'rupesh.neema@gmail.com',
  phone: '+919826066251',
  displayPhone: '+91 98260 66251',
  street: 'S-2, Baba Deep Complex, 7/1 Maharani Road',
  city: 'Indore',
  state: 'Madhya Pradesh',
  postcode: '452007',
};

export function quotePath(part = '') {
  return part ? '/?part=' + encodeURIComponent(part) + '#quote' : '/#quote';
}

type QuoteDetails = { part: string; size?: string; quantity?: string; notes?: string };

export function quoteEmail({ part, size = '', quantity = '', notes = '' }: QuoteDetails) {
  const body = [
    'Part: ' + part.trim(),
    'Size or specification: ' + size.trim(),
    'Quantity: ' + quantity,
    'Additional details: ' + notes.trim(),
  ].join('\r\n');
  return 'mailto:' + business.email + '?subject=Vinayak%20Sales%20quote%20request&body=' + encodeURIComponent(body);
}
