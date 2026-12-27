import './BrandTile.css';
import type { Brand } from '../../lib/stock-brands';

export default function BrandTile({ brand }: { brand: Brand }) {
  const { name, logo, badge, darkArt } = brand;

  return (
    <li className={logo ? 'brand-tile' : 'brand-tile brand-tile-text'}>
      {logo && (
        <div className={darkArt ? 'brand-art brand-art-dark' : 'brand-art'}>
          <img
            src={`/brands/${logo}`}
            alt=""
            width={48}
            height={32}
            loading="lazy"
            decoding="async"
            className={badge ? 'brand-badge' : undefined}
          />
        </div>
      )}
      <span className="brand-name">{name}</span>
    </li>
  );
}
