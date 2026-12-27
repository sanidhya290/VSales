import './CategoryPage.css';
import { notFound } from 'next/navigation';
import CatalogueGroup from '../../../../components/CatalogueGroup/CatalogueGroup';
import { business, quotePath } from '../../../../lib/business';
import { categoryPath, groups } from '../../../../lib/catalog';
import { familyDetails } from '../../../../lib/product-media';
import { breadcrumbData, pageMetadata, structuredData } from '../../../../lib/seo';

type CategoryProps = { params: Promise<{ range: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return groups.map(group => ({ range: group.id }));
}

export async function generateMetadata({ params }: CategoryProps) {
  const { range } = await params;
  const group = groups.find(item => item.id === range);
  if (!group) notFound();
  const examples = group.items.slice(0, 4).map(item => item.name.toLowerCase()).join(', ');
  return pageMetadata(group.title + ' in ' + business.city,
    'Browse ' + examples + ' from Vinayak Sales in Indore. Check product details and ask for a quote.',
    categoryPath(group.id));
}

export default async function CategoryPage({ params }: CategoryProps) {
  const { range } = await params;
  const group = groups.find(item => item.id === range);
  if (!group) notFound();

  const crumbs = breadcrumbData([
    { name: 'Home', path: '/' },
    { name: 'Product catalogue', path: '/products/' },
    { name: group.title, path: categoryPath(group.id) },
  ]);

  return (
    <article>
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(crumbs) }} />}
      <header className="category-mast">
        <div className="wrap category-mast-grid">
          <div>
            <nav aria-label="Breadcrumb"><a href="/products/">Product catalogue</a></nav>
            <h1>{group.title} in {business.city}</h1>
            <p>{familyDetails[group.id].clue}. {group.guide}</p>
            <a className="button button-dark" href={quotePath(group.title)}>Request a quote ↗</a>
          </div>
          <img src={'/images/' + group.id + '.jpg'} alt={familyDetails[group.id].imageAlt} width={525} height={525} />
        </div>
      </header>
      <section className="wrap section category-list" aria-labelledby="category-products">
        <h2 id="category-products">Browse {group.title.toLowerCase()}</h2>
        <CatalogueGroup group={group} collapsed={false} showHeading={false} describe />
        <a className="text-link" href="/products/">Back to all categories ↗</a>
      </section>
    </article>
  );
}
