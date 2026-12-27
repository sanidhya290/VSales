import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { groups, products, searchProducts } from '../lib/catalog.ts';
import { identification, recognitionSearches, relatedProducts } from '../lib/product-guide.ts';
import { productMedia } from '../lib/product-media.ts';

test('all product pages have identification clues, uses and an available illustration', async () => {
  const productSlugs = new Set(products.map(item => item.slug));
  for (const group of groups) {
    for (const product of group.items) {
      const guide = identification(product);
      assert.ok(guide.appearance && guide.application, product.slug);
      assert.equal(guide.checklist.length, 3);
      assert.ok(relatedProducts(product, group).every(item => productSlugs.has(item.slug) && item.slug !== product.slug));
      for (const image of productMedia(product, group)) {
        await access(new URL('../public/images/' + image.file + '.jpg', import.meta.url));
      }
    }
  }
});

test('appearance clues find the expected product even without its name', () => {
  const expected = ['v-belts', 'caster-wheels', 'allen-bolts', 'o-rings'];
  recognitionSearches.forEach(({ query }, index) => {
    const results = searchProducts(query).flatMap(group => group.items);
    assert.ok(results.some(item => item.slug === expected[index]), query);
  });
  assert.ok(searchProducts('v-belts').flatMap(group => group.items).some(item => item.slug === 'v-belts'));
});

test('V-belts have three views and distinct close alternatives', () => {
  const group = groups.find(entry => entry.id === 'belts');
  assert.ok(group);
  const belt = group.items.find(item => item.slug === 'v-belts');
  assert.ok(belt);
  assert.equal(productMedia(belt, group).length, 3);
  assert.deepEqual(relatedProducts(belt, group).map(item => item.slug),
    ['timing-belts', 'cogged-belts', 'variable-speed-belts']);
});
