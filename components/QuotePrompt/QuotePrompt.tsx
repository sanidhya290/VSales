'use client';

import './QuotePrompt.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import { business, quotePath } from '../../lib/business';

const interval = 210_000;
const firstDelay = 6500;
const storageKey = 'vs-quote-prompt-at';

function readPromptTime() {
  try {
    return Number(sessionStorage.getItem(storageKey)) || 0;
  } catch {
    return 0;
  }
}

function savePromptTime(time: number) {
  try {
    sessionStorage.setItem(storageKey, String(time));
  } catch {
    // The prompt can still run on this page when storage is unavailable.
  }
}

function shouldDefer() {
  if (document.hidden || document.querySelector('dialog[open]')) return true;
  if (document.activeElement?.closest('input, textarea, select, [contenteditable="true"]')) return true;
  const quote = document.getElementById('quote')?.getBoundingClientRect();
  return Boolean(quote && quote.top < innerHeight && quote.bottom > 0);
}

export default function QuotePrompt() {
  const [open, setOpen] = useState(false);
  const showing = useRef(false);
  const due = useRef(0);

  const dismiss = useCallback(() => {
    const now = Date.now();
    due.current = now + interval;
    savePromptTime(now);
    showing.current = false;
    setOpen(false);
  }, []);

  useEffect(() => {
    due.current = Math.max(Date.now() + firstDelay, readPromptTime() + interval);
    let timer: number;
    function schedule() {
      const remaining = due.current - Date.now();
      if (remaining > 0) {
        timer = window.setTimeout(schedule, remaining);
        return;
      }
      if (showing.current || shouldDefer()) {
        timer = window.setTimeout(schedule, 10_000);
        return;
      }
      const now = Date.now();
      showing.current = true;
      due.current = now + interval;
      savePromptTime(now);
      setOpen(true);
      timer = window.setTimeout(schedule, interval);
    }
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const keepOutOfTheWay = () => { if (shouldDefer()) dismiss(); };
    const quote = document.getElementById('quote');
    const observer = new IntersectionObserver(keepOutOfTheWay);
    if (quote) observer.observe(quote);
    document.addEventListener('focusin', keepOutOfTheWay);
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', keepOutOfTheWay);
    };
  }, [dismiss, open]);

  if (!open) return null;

  return (
    <aside className="quote-prompt" role="dialog" aria-labelledby="quote-prompt-title"
      onKeyDown={event => { if (event.key === 'Escape') dismiss(); }}>
      <button className="quote-prompt-close" type="button" aria-label="Dismiss quote reminder" onClick={dismiss}>×</button>
      <h2 id="quote-prompt-title">Need help finding a part?</h2>
      <div className="quote-prompt-actions">
        <a className="button button-dark" href={quotePath()} onClick={dismiss}>Request a quote</a>
        <a className="text-link" href={'tel:' + business.phone} onClick={dismiss}>Call us</a>
      </div>
    </aside>
  );
}
