import './Hero.css';
import RangeLinks from '../RangeLinks/RangeLinks';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-content">
          <p className="eyebrow">Vinayak Sales · Indore</p>
          <h1 id="hero-title">
            <span>Industrial parts.</span>{' '}
            <em>In Indore.</em>
          </h1>
          <p>Fasteners, trolley wheels, pipes and odd-size spares. Find your part or send us your specification for a quote.</p>
          <div className="actions">
            <a className="button button-dark" href="/products/">Browse catalogue <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#quote">Request a quote</a>
          </div>
        </div>
        <figure className="hero-image">
          <img src="/images/home-hero.jpg" alt="Steel trolley castor, fasteners and pipe sections on a pale green work surface"
            width="1280" height="960" fetchPriority="high" />
        </figure>
      </div>
      <RangeLinks />
    </section>
  );
}
