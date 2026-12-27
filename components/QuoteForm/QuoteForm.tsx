'use client';

import './QuoteForm.css';
import { useEffect, useRef, useState, type FormEvent } from 'react';

export default function QuoteForm() {
  const [part, setPart] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const submission = useRef<{ fingerprint: string; id: string } | null>(null);
  const submitting = useRef(false);
  const alert = useRef<HTMLParagraphElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const returnToForm = useRef(false);

  useEffect(() => {
    setPart((new URLSearchParams(window.location.search).get('part') || '').slice(0, 160));
  }, []);
  useEffect(() => {
    if (message) alert.current?.focus();
    if (reference) confirmation.current?.focus();
    if (!reference && returnToForm.current) {
      returnToForm.current = false;
      nameField.current?.focus();
    }
  }, [message, reference]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (!String(values.email ?? '').trim() && !String(values.phone ?? '').trim()) {
      setMessage('Enter either an email address or a phone number.');
      return;
    }

    const fingerprint = JSON.stringify(values);
    if (submission.current?.fingerprint !== fingerprint) {
      submission.current = { fingerprint, id: crypto.randomUUID() };
    }
    submitting.current = true;
    setPending(true);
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
      setPending(false);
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
          returnToForm.current = true;
          setPart('');
          setReference('');
        }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit} aria-labelledby="enquiry-form-title" aria-busy={pending}>
      <h3 id="enquiry-form-title" className="wide">Request a quote</h3>
      <p className="form-hint wide" id="contact-hint">Name and part are required. Provide an email or phone number.</p>
      <label className="wide">Your name <input ref={nameField} name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email <input name="email" type="email" autoComplete="email" maxLength={254} aria-describedby="contact-hint" /></label>
      <label>Phone <input name="phone" type="tel" autoComplete="tel" maxLength={32} aria-describedby="contact-hint" /></label>
      <label className="wide">Part or category <input name="part" value={part} onChange={event => setPart(event.target.value)}
        required maxLength={160} placeholder="e.g. 100 mm swivel trolley wheel" /></label>
      <label>Size or specification <input name="size" maxLength={160} /></label>
      <label>Quantity <input name="quantity" type="number" min="1" max="9999999" step="1" /></label>
      <label className="wide">Additional details <textarea name="notes" rows={3} maxLength={900} /></label>
      <div hidden><label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {message && <p className="form-error wide" role="alert" tabIndex={-1} ref={alert}>{message}</p>}
      <div className="wide">
        <button className="button button-dark" disabled={pending} type="submit">
          {pending ? 'Sending…' : 'Send enquiry ↗'}
        </button>
      </div>
    </form>
  );
}
