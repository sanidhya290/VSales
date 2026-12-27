import { object, string } from 'yup';
import { enquiryEmailPattern, enquiryLimits, enquiryQuantityPattern, isEnquiryPhone } from '../../lib/enquiry.ts';
import { groups } from '../../lib/catalog.ts';

export const customPartChoice = '__custom__';

export const initialQuoteValues = {
  name: '', email: '', phone: '', partChoice: '', customPart: '',
  size: '', quantity: '', notes: '', website: '',
};

export type QuoteValues = typeof initialQuoteValues;

const choices = new Map<string, string>();
for (const group of groups) {
  choices.set(group.title.toLowerCase(), group.title);
  for (const product of group.items) choices.set(product.name.toLowerCase(), product.name);
}

export function prefillPart(part: string) {
  const value = part.trim().slice(0, enquiryLimits.part);
  if (!value) return { partChoice: '', customPart: '' };
  const choice = choices.get(value.toLowerCase());
  return choice ? { partChoice: choice, customPart: '' } : { partChoice: customPartChoice, customPart: value };
}

export function enquiryPayload({ partChoice, customPart, ...details }: QuoteValues) {
  return { ...details, part: partChoice === customPartChoice ? customPart.trim() : partChoice };
}

function limited(label: string, maximum: number) {
  return string().trim().max(maximum, `${label} must be ${maximum} characters or fewer.`);
}

export const quoteValidation = object({
  name: limited('Name', enquiryLimits.name).required('Enter your name.'),
  email: limited('Email', enquiryLimits.email)
    .matches(enquiryEmailPattern, { message: 'Enter a valid email address.', excludeEmptyString: true }),
  phone: limited('Phone', enquiryLimits.phone)
    .test('phone', 'Enter a phone number with 7 to 15 digits.', value => !value || isEnquiryPhone(value)),
  partChoice: string().required('Select a category or part.'),
  customPart: string().when('partChoice', {
    is: customPartChoice,
    then: () => limited('Part name or description', enquiryLimits.part).required('Enter a part name or description.'),
  }),
  size: limited('Size or specification', enquiryLimits.size),
  quantity: string().trim()
    .matches(enquiryQuantityPattern, { message: 'Enter a whole quantity between 1 and 9,999,999.', excludeEmptyString: true }),
  notes: limited('Additional details', enquiryLimits.notes),
}).test('contact', 'Enter either an email address or a phone number.', function (values) {
  return Boolean(values?.email?.trim() || values?.phone?.trim()) || this.createError({ path: 'email' });
});
