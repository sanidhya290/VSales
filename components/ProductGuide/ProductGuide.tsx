import './ProductGuide.css';
import { business, quotePath } from '../../lib/business';
import type { Product } from '../../lib/catalog';
import type { ProductIdentification } from '../../lib/product-guide';

export default function ProductGuide({ item, guide }: { item: Product; guide: ProductIdentification }) {
  const subject = encodeURIComponent('Help identifying a part – ' + item.name);
  return (
    <section className="product-guide" id="identify" aria-labelledby="identify-title">
      <div className="guide-use">
        <h2 id="identify-title">Recognise the part</h2>
        <div className="guide-feature"><h3>What to look for</h3><p>{guide.appearance}</p></div>
        <div className="guide-feature"><h3>Common use</h3><p>{guide.application}</p></div>
      </div>
      <div className="guide-check">
        <h3>Before requesting a quote</h3>
        <p>Share any details you have. A photo is useful if the markings are worn off.</p>
        <ul>{guide.checklist.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <div className="actions">
          <a className="button button-dark" href={quotePath(item.name)}>Send part details ↗</a>
          <a className="text-link" href={'mailto:' + business.email + '?subject=' + subject}>Email a photo ↗</a>
        </div>
      </div>
    </section>
  );
}
