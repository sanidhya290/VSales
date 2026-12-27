'use client';

import './Catalogue.css';
import './catalogue-results.css';
import './catalogue-states.css';
import './catalogue-mobile.css';
import './catalogue-recognition.css';
import { useEffect, useRef, useState } from 'react';
import { groups, searchProducts } from '../../lib/catalog';
import CatalogueHero from '../CatalogueHero/CatalogueHero';
import CatalogueFilters from '../CatalogueFilters/CatalogueFilters';
import CatalogueGroup from '../CatalogueGroup/CatalogueGroup';
import { mainRanges } from '../../lib/featured-ranges';
import { recognitionSearches } from '../../lib/product-guide';
import { quotePath } from '../../lib/business';

export default function Catalogue() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const resultsTitle = useRef<HTMLHeadingElement>(null);
  const results = searchProducts(query).filter(group => !category || group.id === category);
  const count = results.reduce((sum, group) => sum + group.items.length, 0);
  const title = groups.find(group => group.id === category)?.title || 'All products';

  useEffect(() => {
    function readCategory() {
      const id = new URLSearchParams(window.location.search).get('range') || window.location.hash.slice(1);
      if (groups.some(group => group.id === id)) setCategory(id);
    }
    readCategory();
    window.addEventListener('hashchange', readCategory);
    return () => window.removeEventListener('hashchange', readCategory);
  }, []);

  function reset() {
    setCategory('');
    setQuery('');
    search.current?.focus();
  }

  function selectFeatured(id: string) {
    setCategory(id);
    setQuery('');
    resultsTitle.current?.focus();
  }

  function searchByClue(value: string) {
    setCategory('');
    setQuery(value);
    resultsTitle.current?.focus();
  }

  return (
    <>
      <CatalogueHero>

        <label className="catalogue-search">Search products
          <span>
            <input ref={search} type="search" value={query} placeholder="Try wedge belt or hex socket"
              onChange={event => {
                setQuery(event.target.value);
                setCategory('');
              }} />
          </span>
        </label>
        <div className="clue-search" aria-label="Search by appearance">
          <p>Don't know the name? Try a clue.</p>
          <div>{recognitionSearches.map(item => (
            <button type="button" key={item.query} onClick={() => searchByClue(item.query)}>
              {item.label}
            </button>
          ))}</div>
        </div>
      </CatalogueHero>
      <div className="wrap catalogue-content">
        <nav className="catalogue-featured" aria-label="Featured product ranges">
          {mainRanges.map(item => (
            <button type="button" key={item.id} aria-pressed={category === item.id}
              onClick={() => selectFeatured(item.id)}>
              <img src={'/images/' + item.id + '.jpg'} width="525" height="525" alt="" />
              <span><strong>{item.label}</strong><small>{item.examples}</small></span>
              <span aria-hidden="true">↘</span>
            </button>
          ))}
        </nav>
        <div className="catalogue-layout">
          <CatalogueFilters category={category} change={setCategory} />
          <section className="catalogue-results" id="catalogue-results" aria-labelledby="results-title">
            <header className="results-header">
              <h2 id="results-title" tabIndex={-1} ref={resultsTitle}>{query.trim() ? 'Search results' : title}</h2>
              <p role="status" aria-atomic="true">{count} {count === 1 ? 'product' : 'products'}</p>
            </header>
            {count > 0 ? (
              <div className="catalogue-grid">
                {results.map(group => (
                  <CatalogueGroup key={group.id} group={group} collapsed={!category && !query.trim()} showHeading={!category || Boolean(query.trim())} describe={Boolean(category || query.trim())} />
                ))}
              </div>
            ) : (
              <div className="catalogue-empty">
                <h3>No matching products</h3>
                <p>Try another part name or clear your filters to browse the catalogue.</p>
                <button className="button button-dark" type="button" onClick={reset}>Clear search and filters</button>
              </div>
            )}
          </section>
        </div>
        <aside className="catalogue-help">
          <div><h2>Not sure what part you have?</h2><p>Share its shape, markings or where it fits and ask us to help identify it.</p></div>
          <a className="button button-dark" href={quotePath('Help identifying a part')}>Ask us to identify a part ↗</a>
        </aside>
      </div>
    </>
  );
}
