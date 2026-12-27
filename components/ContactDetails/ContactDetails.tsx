import './ContactDetails.css';
import { business } from '../../lib/business';

function ContactIcon({ type }: { type: 'phone' | 'mail' | 'location' }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" focusable="false"
         fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {type === 'phone' && <path d="M7 3h3l1.5 5-2.2 1.8a12 12 0 0 0 4.9 4.9l1.8-2.2 5 1.5v3a3 3 0 0 1-3.3 3 17 17 0 0 1-14.7-14.7A3 3 0 0 1 7 3Z" />}
      {type === 'mail' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
      {type === 'location' && <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    </svg>
  );
}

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
