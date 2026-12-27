import './Footer.css';
import { business } from '../../lib/business';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-content">
        <div>
          <a className="brand" href="/"><span aria-hidden="true">VS</span>{business.name}</a>
          <p>Industrial supplies in Indore.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="/products/">Product catalogue</a>
          <a href="/#stock">Brands we stock</a>
          <a href="/#quote">Request a quote</a>
        </nav>
        <address>
          <a href={'tel:' + business.phone}>{business.displayPhone}</a>
          <a href={'mailto:' + business.email}>{business.email}</a>
          <span>7/1 Maharani Road, Indore {business.postcode}</span>
        </address>
      </div>
    </footer>
  );
}
