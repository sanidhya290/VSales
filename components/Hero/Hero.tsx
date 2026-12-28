import './Hero.css';
import RangeLinks from '../RangeLinks/RangeLinks';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-content">
          <p className="eyebrow">Maharani Road, Indore</p>
          <h1 id="hero-title">
            Industrial<br />supplies<br /><span>in Indore.</span>
          </h1>
          <p>From an odd-size fastener to a replacement trolley wheel. Browse the catalogue or send us the measurements of the part you need.</p>
          <div className="actions">
            <a className="button button-dark" href="/products/">Browse catalogue <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#quote">Request a quote</a>
          </div>
        </div>
        <figure className="hero-image">
          <img src="/images/home-hero.jpg" alt="Steel trolley castor, fasteners and pipe sections on a pale green work surface"
            width="1280" height="960" fetchPriority="high" />
          <figcaption>Product illustration</figcaption>
        </figure>
      </div>
      <RangeLinks />
    </section>
  );
}
