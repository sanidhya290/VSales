import './RangeLinks.css';
import { groups } from '../../lib/catalog';
import { mainRanges, rangePath } from '../../lib/featured-ranges';

export default function RangeLinks() {
  return (
    <nav className="wrap range-links" aria-label="Browse the main product ranges">
      {mainRanges.map(range => (
        <a key={range.id} href={rangePath(range.id)}>
          <img src={'/images/' + range.id + '.jpg'} alt="" width="525" height="525" />
          <span className="range-link-copy">
            <strong>{range.label}</strong>
            <span>{range.examples}</span>
            <small>{groups.find(group => group.id === range.id)?.items.length ?? 0} products</small>
          </span>
          <span className="range-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}
