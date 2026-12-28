import './ProductComparison.css';
import { productPath, type Product, type ProductGroup } from '../../lib/catalog';
import { identification } from '../../lib/product-guide';
import { productMedia } from '../../lib/product-media';

export default function ProductComparison({ related, rangeLink, group }: {
  related: Product[]; rangeLink: string; group: ProductGroup;
}) {
  return (
    <section className="compare-products" aria-labelledby="related-products">
      <div className="section-heading">
        <h2 id="related-products">Compare similar parts</h2>
        <a className="text-link" href={rangeLink}>See this range ↗</a>
      </div>
      <ul className="compare-grid">
        {related.map(product => {
          const [photo] = productMedia(product, group);
          return (
            <li key={product.slug}>
              <a href={productPath(product.slug)}>
                <div className="compare-image">
                  <img src={'/images/' + photo.file + '.jpg'} alt={photo.family ? '' : photo.alt}
                    width="525" height="525" loading="lazy" decoding="async" />
                  {photo.family && <small>Range illustration</small>}
                </div>
                <div className="compare-copy">
                  <h3>{product.name}</h3>
                  <p>{identification(product).appearance}</p>
                  <span aria-hidden="true">View details ↗</span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
