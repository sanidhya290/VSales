import './CatalogueFilters.css';
import { groups, products } from '../../lib/catalog';

type CatalogueFiltersProps = { category: string; change: (category: string) => void };

export default function CatalogueFilters({ category, change }: CatalogueFiltersProps) {
  return (
    <div className="catalogue-filter">
      <label className="catalogue-select">Product category
        <select value={category} onChange={event => change(event.target.value)}>
          <option value="">All products</option>
          {groups.map(group => <option key={group.id} value={group.id}>{group.title}</option>)}
        </select>
      </label>
      <aside aria-labelledby="categories-label">
        <h2 id="categories-label">Categories</h2>
        <ul>
          <li><button type="button" aria-pressed={!category} onClick={() => change('')}>
            All products <span>{products.length}</span>
          </button></li>
          {groups.map(group => (
            <li key={group.id}>
              <button type="button" aria-pressed={category === group.id} onClick={() => change(group.id)}>
                {group.title} <span>{group.items.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
