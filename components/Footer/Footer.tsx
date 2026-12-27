import './Footer.css';
import { business } from '../../lib/business';
import ContactIcon from '../ContactDetails/ContactIcon';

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
          <a href={'tel:' + business.phone}><ContactIcon type="phone" size={17} />{business.displayPhone}</a>
          <a href={'mailto:' + business.email}><ContactIcon type="mail" size={17} />{business.email}</a>
          <span><ContactIcon type="location" size={17} />7/1 Maharani Road, Indore {business.postcode}</span>
        </address>
      </div>
    </footer>
  );
}
