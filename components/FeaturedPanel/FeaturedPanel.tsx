import './FeaturedPanel.css';
import { productPath } from '../../lib/catalog';
import { quotePath } from '../../lib/business';
import { rangePath, type FeaturedRange } from '../../lib/featured-ranges';

export default function FeaturedPanel({ range, hidden }: { range: FeaturedRange; hidden: boolean }) {
  return (
    <div className="featured-panel" role="tabpanel" id={'panel-' + range.id}
         aria-labelledby={'tab-' + range.id} hidden={hidden}>
      <h3>{range.title}</h3>
      <p>{range.guide}</p>
      <ul className="featured-products">{range.items.slice(0, 3).map(item => (
        <li key={item.slug}><a href={productPath(item.slug)}>{item.name}<span aria-hidden="true">→</span></a></li>
      ))}</ul>
      <div className="actions">
        <a className="button button-dark" href={rangePath(range.id)}>Browse this range <span aria-hidden="true">→</span></a>
        <a className="text-link" href={quotePath(range.title)}>Get a quote</a>
      </div>
    </div>
  );
}
