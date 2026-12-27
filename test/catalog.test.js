import test from 'node:test';
import assert from 'node:assert/strict';
import { groups, products, productPath, searchProducts } from '../lib/catalog.js';
import { quoteEmail } from '../lib/business.js';

test('the catalogue exposes 92 unique product routes', () => {
  assert.equal(groups.length, 9);
  assert.equal(products.length, 92);
  assert.equal(new Set(products.map(product => product.slug)).size, 92);
  assert.equal(productPath('trolley-wheels'), '/products/trolley-wheels/');
});

test('catalogue search covers multiple terms and product aliases', () => {
  assert.equal(searchProducts('Teflon tape')[0].items[0].slug, 'ptfe-tape');
  assert.equal(searchProducts('nylon wheels')[0].items[0].slug, 'nylon-wheels');
  assert.deepEqual(searchProducts('zznonexistent'), []);
});

test('quote drafts preserve punctuation in parts and notes', () => {
  const draft = new URL(quoteEmail({ part: 'Wheels & nuts #6', notes: 'Size + material?' }));
  assert.equal(draft.pathname, 'rupesh.neema@gmail.com');
  assert.match(draft.searchParams.get('body'), /Wheels & nuts #6/);
  assert.match(draft.searchParams.get('body'), /Size \+ material\?/);
});
