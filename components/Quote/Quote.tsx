import './Quote.css';
import ContactDetails from '../ContactDetails/ContactDetails';
import QuoteForm from '../QuoteForm/QuoteForm';

export default function Quote() {
  return (
    <section className="quote section" id="quote" aria-labelledby="quote-title">
      <div className="wrap quote-grid">
        <div className="quote-intro" id="contact">
          <p className="eyebrow">Quotes and product enquiries</p>
          <h2 id="quote-title">What part do you need?</h2>
          <p>Tell us the part, size and quantity you need. We’ll use your contact details to reply about this enquiry.</p>
          <ContactDetails />
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
