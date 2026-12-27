import type { ComponentPropsWithoutRef, Ref } from 'react';
import type { FormikProps } from 'formik';
import { enquiryLimits } from '../../lib/enquiry';
import { customPartChoice, type QuoteValues } from './quote-validation';
import QuotePartPicker from './QuotePartPicker/QuotePartPicker';

type QuoteField = keyof QuoteValues;
type Form = FormikProps<QuoteValues>;
type FieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'name' | 'form'> & {
  form: Form;
  name: QuoteField;
  label: string;
  wide?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  hint?: string;
};

function fieldState(form: Form, name: QuoteField, hint?: string) {
  const error = form.touched[name] ? form.errors[name] : undefined;
  const id = 'quote-' + name;
  const describedBy = [hint, error && id + '-error'].filter(Boolean).join(' ');
  return { id, error, attributes: { id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy || undefined } };
}

function QuoteInput({ form, name, label, wide, inputRef, hint, ...input }: FieldProps) {
  const { error, id, attributes } = fieldState(form, name, hint);
  return (
    <div className={wide ? 'quote-field wide' : 'quote-field'}>
      <label htmlFor={id}>{label}</label>
      <input {...form.getFieldProps(name)} {...input} {...attributes} ref={inputRef} />
      {error && <p className="quote-field-error" id={id + '-error'}>{error}</p>}
    </div>
  );
}

function PartPicker({ form }: { form: Form }) {
  return (
    <>
      <QuotePartPicker value={form.values.partChoice}
        error={form.touched.partChoice ? form.errors.partChoice : undefined}
        onChange={value => { void form.setFieldValue('partChoice', value); }}
        onBlur={() => { void form.setFieldTouched('partChoice', true); }} />
      {form.values.partChoice === customPartChoice && (
        <QuoteInput form={form} name="customPart" label="Part name or description" wide
          placeholder="e.g. A black wheel with a swivel bracket" maxLength={enquiryLimits.part} required />
      )}
    </>
  );
}

export default function QuoteFields({ form, nameField }: { form: Form; nameField: Ref<HTMLInputElement> }) {
  const notes = fieldState(form, 'notes');
  return (
    <>
      <QuoteInput form={form} name="name" label="Your name" wide inputRef={nameField} required
        autoComplete="name" maxLength={enquiryLimits.name} placeholder="e.g. Priya Sharma" />
      <QuoteInput form={form} name="email" label="Email" type="email" autoComplete="email" hint="contact-hint"
        maxLength={enquiryLimits.email} placeholder="e.g. priya@example.com" />
      <QuoteInput form={form} name="phone" label="Phone" type="tel" autoComplete="tel" hint="contact-hint"
        maxLength={enquiryLimits.phone} placeholder="e.g. +91 98765 43210" />
      <PartPicker form={form} />
      <QuoteInput form={form} name="size" label="Size or specification" maxLength={enquiryLimits.size}
        placeholder="e.g. M8 × 30 mm" />
      <QuoteInput form={form} name="quantity" label="Quantity" inputMode="numeric" maxLength={enquiryLimits.quantity}
        placeholder="e.g. 25" />
      <div className="quote-field wide">
        <label htmlFor={notes.id}>Additional details</label>
        <textarea {...form.getFieldProps('notes')} {...notes.attributes} rows={3} maxLength={enquiryLimits.notes}
          placeholder="e.g. Preferred brand, material, or where the part fits" />
        {notes.error && <p className="quote-field-error" id={notes.id + '-error'}>{notes.error}</p>}
      </div>
      <div hidden><label>Website <input {...form.getFieldProps('website')} tabIndex={-1} autoComplete="off" /></label></div>
    </>
  );
}
