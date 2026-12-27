import './ProductComparison.css';
import { productPath, type Product } from '../../lib/catalog';
import { identification } from '../../lib/product-guide';
import { beltMedia } from '../../lib/product-media';

export default function ProductComparison({ related, rangeLink }: { related: Product[]; rangeLink: string }) {
  return (
    <section className="compare-products" aria-labelledby="related-products">
      <div className="section-heading">
        <h2 id="related-products">Compare similar parts</h2>
        <a className="text-link" href={rangeLink}>See this range ↗</a>
      </div>
      <ul className="compare-grid">
        {related.map(product => {
          const photo = beltMedia[product.slug]?.[0];
          return (
            <li key={product.slug}>
              <a href={productPath(product.slug)}>
                {photo && <img src={'/images/' + photo.file + '.jpg'} alt="" width="525" height="525" loading="lazy" />}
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
