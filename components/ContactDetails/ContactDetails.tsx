import './ContactDetails.css';
import { business } from '../../lib/business';
import ContactIcon from './ContactIcon';

export default function ContactDetails() {
  return (
    <address className="contact-details">
      <div><span className="contact-icon"><ContactIcon type="phone" /></span>
        <span><small>Call us</small><a href={'tel:' + business.phone}>{business.displayPhone}</a></span>
      </div>
      <div><span className="contact-icon"><ContactIcon type="mail" /></span>
        <span><small>Email</small><a href={'mailto:' + business.email}>{business.email}</a></span>
      </div>
      <div><span className="contact-icon"><ContactIcon type="location" /></span>
        <span><small>Visit us</small><span>{business.street}, {business.city} {business.postcode}</span></span>
      </div>
    </address>
  );
}
