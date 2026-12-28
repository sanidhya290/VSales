'use client';

import './Header.css';
import './mobile-header.css';
import { useRef, type KeyboardEvent } from 'react';
import { usePathname } from 'next/navigation';
import { business, quotePath } from '../../lib/business';
import ContactIcon from '../ContactDetails/ContactIcon';

const navigation = [
  { label: 'Catalogue', href: '/products/' },
  { label: 'Brands', href: '/#stock' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const pathname = usePathname()?.replace(/\/$/, '');
  const inCatalogue = pathname === '/products' || pathname?.startsWith('/products/');
  const menu = useRef<HTMLDetailsElement>(null);
  const menuToggle = useRef<HTMLElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function handleMenuKey(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== 'Escape' || !menu.current?.open) return;
    event.preventDefault();
    closeMenu();
    menuToggle.current?.focus();
  }

  const links = navigation.map(({ label, href }) => (
    <a key={href} href={href} onClick={closeMenu}
      data-active={href === '/products/' && inCatalogue ? 'true' : undefined}
      aria-current={href === '/products/' && pathname === '/products' ? 'page' : undefined}>{label}</a>
  ));

  const phone = <a className="header-phone" href={'tel:' + business.phone} onClick={closeMenu}>
    <ContactIcon type="phone" size={17} /> Call us
  </a>;

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="/" onClick={closeMenu} aria-label="Vinayak Sales home">
          <span aria-hidden="true">VS</span>Vinayak Sales
        </a>
        <nav className="header-nav" aria-label="Main navigation">{links}</nav>
        <div className="header-actions">
          {phone}
          <a className="button header-quote" href={quotePath()} onClick={closeMenu}>
            Get a quote <span aria-hidden="true">↗</span>
          </a>
          <details className="header-menu" ref={menu} onKeyDown={handleMenuKey}>
            <summary ref={menuToggle} aria-label="Navigation menu">
              <span className="header-menu-icon" aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile navigation" className="header-mobile-nav">
              {links}
              {phone}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
