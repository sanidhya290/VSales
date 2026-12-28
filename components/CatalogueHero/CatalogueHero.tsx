import './CatalogueHero.css';
import type { ReactNode } from 'react';

export default function CatalogueHero({ children }: { children: ReactNode }) {
  return (
    <section className="catalogue-mast" aria-labelledby="catalogue-title">
      <div className="wrap catalogue-mast-grid">
        <div className="catalogue-intro">
          <h1 id="catalogue-title">Product catalogue</h1>
          <p>Search by part name, shape or marking. Each listing includes clues to help you match the part in your hand.</p>
          {children}
        </div>
        <figure className="catalogue-photo">
          <img src="/images/pipes.jpg" width="525" height="525" alt="" fetchPriority="high" />
          <figcaption>Pipes and hoses · Product illustration</figcaption>
        </figure>
      </div>
    </section>
  );
}
