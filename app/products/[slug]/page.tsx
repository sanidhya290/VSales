import './ProductPage.css';
import { notFound } from 'next/navigation';
import { groups, products, productPath } from '../../../lib/catalog';
import { business, quotePath } from '../../../lib/business';
import { rangePath } from '../../../lib/featured-ranges';
import { identification, relatedProducts } from '../../../lib/product-guide';
import { productMedia } from '../../../lib/product-media';
import { breadcrumbData, pageMetadata, structuredData } from '../../../lib/seo';
import ProductGallery from '../../../components/ProductGallery/ProductGallery';
import ProductGuide from '../../../components/ProductGuide/ProductGuide';
import ProductComparison from '../../../components/ProductComparison/ProductComparison';

export const dynamicParams = false;
type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = products.find(product => product.slug === slug);
  if (!item) return {};
  const alias = item.alias ? ' Also known as ' + item.alias + '.' : '';
  return pageMetadata(item.name + ' in Indore',
    identification(item).appearance + alias + ' Request a quote from Vinayak Sales in Indore.',
    productPath(slug));
}

export default async function Product({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = products.find(product => product.slug === slug);
  if (!item) notFound();
  const group = groups.find(range => range.id === item.groupId);
  if (!group) notFound();
  const guide = identification(item);
  const rangeLink = rangePath(group.id);
  const views = productMedia(item, group);
  const crumbs = breadcrumbData([
    { name: 'Home', path: '/' }, { name: 'Product catalogue', path: '/products/' },
    { name: group.title, path: rangeLink }, { name: item.name, path: productPath(item.slug) },
  ]);

  return (
    <article className="product-page">
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(crumbs) }} />}
      <div className="product-mast">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <a href="/products/">Catalogue</a>
            <span aria-hidden="true"> / </span>
            <a href={rangeLink}>{group.title}</a>
          </nav>
          <div className="product-mast-grid">
            <div className="product-intro">
              <p className="eyebrow">Industrial supplies · Indore</p>
              <h1>{item.name} in {business.city}</h1>
              <p>{guide.application}</p>
              {item.alias && <p className="product-alias">Also known as {item.alias}.</p>}
              <div className="actions">
                <a className="button button-dark" href={quotePath(item.name)}>Request a quote ↗</a>
                <a className="button product-identify" href="#identify">
                  How to identify it <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <ProductGallery views={views} name={item.name} />
          </div>
        </div>
      </div>
      <div className="wrap product-sections">
        <ProductGuide item={item} guide={guide} />
        <ProductComparison related={relatedProducts(item, group)} rangeLink={rangeLink} group={group} />
      </div>
    </article>
  );
}
