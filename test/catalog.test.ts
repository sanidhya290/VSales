import test from 'node:test';
import assert from 'node:assert/strict';
import { categoryPath, groups, products, productPath, searchProducts } from '../lib/catalog.ts';
import { quoteEmail } from '../lib/business.ts';

test('the catalogue exposes 92 unique product routes', () => {
  assert.equal(groups.length, 9);
  assert.equal(products.length, 92);
  assert.equal(new Set(products.map(product => product.slug)).size, 92);
  assert.equal(productPath('trolley-wheels'), '/products/trolley-wheels/');
  assert.equal(new Set(groups.map(group => categoryPath(group.id))).size, 9);
});

test('catalogue search covers multiple terms and product aliases', () => {
  assert.equal(searchProducts('Teflon tape')[0].items[0].slug, 'ptfe-tape');
  assert.equal(searchProducts('nylon wheels')[0].items[0].slug, 'nylon-wheels');
  assert.deepEqual(searchProducts('zznonexistent'), []);
});

test('quote drafts preserve punctuation in parts and notes', () => {
  const draft = new URL(quoteEmail({ part: 'Wheels & nuts #6', notes: 'Size + material?' }));
  assert.equal(draft.pathname, 'rupesh.neema@gmail.com');
  const body = draft.searchParams.get('body');
  assert.ok(body);
  assert.match(body, /Wheels & nuts #6/);
  assert.match(body, /Size \+ material\?/);
});
