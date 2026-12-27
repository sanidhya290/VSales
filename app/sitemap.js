import { products, productPath } from '../lib/catalog';
import { siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap() {
  if (!siteUrl) return [];
  return ['/', '/products/', ...products.map(product => productPath(product.slug))]
    .map(path => ({ url: new URL(path, siteUrl).href }));
}
