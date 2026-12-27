'use client';

import './QuoteForm.css';
import { useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';
import QuoteFields from './QuoteFields';
import { enquiryPayload, initialQuoteValues, prefillPart, quoteValidation, type QuoteValues } from './quote-validation';

export default function QuoteForm() {
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const submission = useRef<{ fingerprint: string; id: string } | null>(null);
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const lastInvalidSubmission = useRef(0);
  const alert = useRef<HTMLParagraphElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const returnToForm = useRef(false);

  const form = useFormik({ initialValues: initialQuoteValues, validationSchema: quoteValidation, onSubmit: submit });
  const { errors, isSubmitting, isValidating, resetForm, setValues, submitCount } = form;

  useEffect(() => {
    const part = new URLSearchParams(window.location.search).get('part');
    if (part) void setValues(values => ({ ...values, ...prefillPart(part) }), false);
  }, [setValues]);
  useEffect(() => {
    if (message) alert.current?.focus();
    if (reference) confirmation.current?.focus();
    if (!reference && returnToForm.current) {
      returnToForm.current = false;
      nameField.current?.focus();
    }
  }, [message, reference]);
  useEffect(() => {
    if (isSubmitting || isValidating || submitCount <= lastInvalidSubmission.current || !Object.keys(errors).length) return;
    lastInvalidSubmission.current = submitCount;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors, isSubmitting, isValidating, submitCount]);

  async function submit(formValues: QuoteValues) {
    if (submitting.current) return;
    const values = enquiryPayload(formValues);
    const fingerprint = JSON.stringify(values);
    if (submission.current?.fingerprint !== fingerprint) {
      submission.current = { fingerprint, id: crypto.randomUUID() };
    }
    submitting.current = true;
    setMessage('');
    try {
      const response = await fetch('/api/enquiries/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, requestId: submission.current.id }),
      });
      const result: { message?: unknown; id?: unknown } = await response.json();
      if (!response.ok || typeof result.id !== 'string') {
        setMessage(typeof result.message === 'string' && result.message
          ? result.message : 'We couldn’t save your enquiry. Please try again.');
        return;
      }
      setReference(result.id);
    } catch {
      setMessage('We couldn’t confirm your submission. Try again or call us directly.');
    } finally {
      submitting.current = false;
    }
  }

  if (reference) {
    return (
      <div className="quote-confirmation" role="status" ref={confirmation} tabIndex={-1}>
        <h3>Enquiry received</h3>
        <p>Thank you. We’ve saved your details and can reply using the contact information you provided.</p>
        <p className="reference">Reference <strong>{reference}</strong></p>
        <button type="button" className="button button-dark" onClick={() => {
          submission.current = null;
          lastInvalidSubmission.current = 0;
          returnToForm.current = true;
          resetForm();
          setReference('');
        }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="quote-form" ref={formRef} onSubmit={form.handleSubmit} noValidate
      aria-labelledby="enquiry-form-title" aria-busy={isSubmitting}>
      <h3 id="enquiry-form-title" className="wide">Request a quote</h3>
      <p className="form-hint wide" id="contact-hint">Name and part are required. Provide an email or phone number.</p>
      <QuoteFields form={form} nameField={nameField} />
      {message && <p className="form-error wide" role="alert" tabIndex={-1} ref={alert}>{message}</p>}
      <div className="wide">
        <button className="button button-dark" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Sending…' : 'Send enquiry ↗'}
        </button>
      </div>
    </form>
  );
}
