'use client';

import './Header.css';
import './mobile-header.css';
import { usePathname } from 'next/navigation';

export default function Header() {
  const catalogue = usePathname()?.startsWith('/products');
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="/" aria-label="Vinayak Sales home">
          <span aria-hidden="true">VS</span>Vinayak Sales
        </a>
        <nav aria-label="Main navigation">
          <a href="/products/" aria-current={catalogue ? 'true' : undefined}>Catalogue</a>
          <a href="/#stock">Brands</a>
          <a href="/#quote">Contact</a>
        </nav>
        <a className="button button-dark" href="/#quote">Get a quote <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}
