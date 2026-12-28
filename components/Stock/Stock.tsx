import './Stock.css';
import { quotePath } from '../../lib/business';
import { catalogueBrands, featuredBrands } from '../../lib/stock-brands';
import BrandTile from '../BrandTile/BrandTile';

export default function Stock() {
  return (
    <section className="section stock-section" id="stock" aria-labelledby="stock-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="stock-title">Brands we stock</h2>
          <a className="text-link" href="/products/">View all products <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="stock-grid" role="list">
          {featuredBrands.map(brand => <BrandTile key={brand.name} brand={brand} />)}
        </ul>
        <details className="brand-list">
          <summary>
            <span>See {catalogueBrands.length} more brands</span>
            <span className="brand-toggle" aria-hidden="true" />
          </summary>
          <ul className="brand-grid" role="list">
            {catalogueBrands.map(brand => <BrandTile key={brand.name} brand={brand} />)}
          </ul>
        </details>
        <div className="odd-size">
          <div>
            <h3>Need an odd-size part?</h3>
            <p>Send the dimensions, markings or part number so we can check what fits.</p>
          </div>
          <a href={quotePath('Help identifying a part')} className="button button-dark">Ask about a part <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
