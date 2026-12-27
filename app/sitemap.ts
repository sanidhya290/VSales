import { categoryPath, groups, products, productPath } from '../lib/catalog';
import { siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap() {
  const origin = siteUrl;
  if (!origin) return [];
  return ['/', '/products/', ...groups.map(group => categoryPath(group.id)), ...products.map(product => productPath(product.slug))]
    .map(path => ({ url: new URL(path, origin).href }));
}
