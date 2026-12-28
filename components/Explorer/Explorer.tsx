'use client';

import './Explorer.css';
import './explorer-tabs.css';
import { useEffect, useRef, useState, type KeyboardEvent, type Touch, type TouchEvent } from 'react';
import { featuredRanges as featured } from '../../lib/featured-ranges';
import FeaturedPanel from '../FeaturedPanel/FeaturedPanel';

export default function Explorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<Touch | null>(null);
  const selected = featured[active];

  useEffect(() => {
    function selectHash() {
      const index = featured.findIndex(range => '#' + range.id === window.location.hash);
      if (index >= 0) setActive(index);
    }
    selectHash();
    window.addEventListener('hashchange', selectHash);
    return () => {
      window.removeEventListener('hashchange', selectHash);
    };
  }, []);

  function select(index: number, focus = false) {
    const next = (index + featured.length) % featured.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const choices: Record<string, number> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: featured.length - 1 };
    if (!Object.hasOwn(choices, event.key)) return;
    event.preventDefault();
    select(choices[event.key], true);
  }

  function endSwipe(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const last = event.changedTouches[0];
    if (!start || !last) return;
    const horizontal = last.clientX - start.clientX;
    const vertical = last.clientY - start.clientY;
    if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > 1.25 * Math.abs(vertical)) {
      select(active + (horizontal < 0 ? 1 : -1));
    }
  }

  return (
    <section className="explorer section" id="explore" aria-labelledby="explore-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="explore-title">Browse by product family</h2>
          <a className="text-link" href="/products/">See all products <span aria-hidden="true">→</span></a>
        </div>
        {featured.map(range => <span className="jump-anchor" id={range.id} key={range.id} />)}
        <div className="tabs range-tabs" role="tablist" aria-label="Featured products" onKeyDown={onKey}>
          {featured.map((range, index) => (
            <button type="button" role="tab" id={'tab-' + range.id} key={range.id}
                    ref={element => { tabs.current[index] = element; }}
                    aria-controls={'panel-' + range.id} aria-selected={active === index}
                    tabIndex={active === index ? 0 : -1} onClick={() => select(index)}>
              {range.label}
            </button>
          ))}
        </div>
        <div className="deck">
          <figure className="stage" onTouchStart={event => { touchStart.current = event.touches[0]; }}
                  onTouchEnd={endSwipe} onTouchCancel={() => { touchStart.current = null; }}>
            <img key={selected.id} src={'/images/' + selected.id + '.jpg'} alt={selected.title}
                 width="525" height="525" loading="lazy" />
            <figcaption>Product illustration</figcaption>
          </figure>
          <div className="deck-copy">
            {featured.map((range, index) => <FeaturedPanel range={range} hidden={active !== index} key={range.id} />)}
            <div className="tabs stepper" aria-label="Change product family" role="group">
              <button type="button" onClick={() => select(active - 1)} aria-label="Previous product range">←</button>
              <span aria-live="polite">{selected.label} · {active + 1} of {featured.length}</span>
              <button type="button" onClick={() => select(active + 1)} aria-label="Next product range">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
