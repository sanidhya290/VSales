export default function NotFound() {
  return (
    <section className="wrap section missing-page">
      <p className="eyebrow">Page unavailable</p>
      <h1>Find your next part.</h1>
      <p>The page you were looking for may have moved. You can browse the catalogue or send us your part details.</p>
      <div className="actions">
        <a className="button button-dark" href="/products/">Browse catalogue ↗</a>
        <a className="button button-outline" href="/#quote">Request a quote</a>
      </div>
    </section>
  );
}
