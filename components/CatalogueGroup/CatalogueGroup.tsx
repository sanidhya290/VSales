import './CatalogueGroup.css';
import './catalogue-product-links.css';
import { categoryPath, productPath, type Product, type ProductGroup } from '../../lib/catalog';
import { identification } from '../../lib/product-guide';
import { familyDetails } from '../../lib/product-media';

function ProductLinks({ products, describe }: { products: Product[]; describe: boolean }) {
  return (
    <ul className="product-links">
      {products.map(item => (
        <li key={item.slug}>
          <a href={productPath(item.slug)}>
            <span><strong>{item.name}</strong>{describe && <small>{identification(item).appearance}</small>}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

type CatalogueGroupProps = { group: ProductGroup; collapsed: boolean; showHeading: boolean; describe: boolean };

export default function CatalogueGroup({ group, collapsed, showHeading, describe }: CatalogueGroupProps) {
  const shown = collapsed ? group.items.slice(0, 5) : group.items;
  const remainder = collapsed ? group.items.slice(5) : [];
  return (
    <section className="catalogue-card" id={group.id} aria-labelledby={showHeading ? 'heading-' + group.id : undefined}>
      <header className="catalogue-group-header">
        <img src={'/images/' + group.id + '.jpg'} alt="" width="525" height="525" loading="lazy" />
        <div>
          {showHeading && <h3 id={'heading-' + group.id}><a href={categoryPath(group.id)}>{group.title}</a></h3>}
          <p>{familyDetails[group.id].clue}</p>
          {showHeading && <span>{group.items.length} {group.items.length === 1 ? 'item' : 'items'}</span>}
        </div>
      </header>
      <ProductLinks products={shown} describe={describe} />
      {remainder.length > 0 && (
        <details>
          <summary>Show {remainder.length} more <span className="sr-only">in {group.title}</span></summary>
          <ProductLinks products={remainder} describe={describe} />
        </details>
      )}
    </section>
  );
}
