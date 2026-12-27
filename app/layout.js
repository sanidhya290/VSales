import { siteUrl } from '../lib/seo';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/base.css';
import '../styles/ui.css';
import '../styles/footer.css';
import '../styles/home.css';
import '../styles/explorer.css';
import '../styles/stock.css';
import '../styles/brand-tiles.css';
import '../styles/quote.css';
import '../styles/catalogue.css';
import '../styles/catalogue-results.css';
import '../styles/catalogue-states.css';
import '../styles/catalogue-mobile.css';
import '../styles/product-page.css';
import '../styles/product-gallery.css';
import '../styles/product-comparison.css';
import '../styles/catalogue-recognition.css';
import '../styles/mobile-header.css';
import '../styles/accessibility.css';
import '../styles/range-links.css';
import '../styles/contact-details.css';
import '../styles/catalogue-product-links.css';
import '../styles/explorer-tabs.css';

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: 'Vinayak Sales | Industrial Supplies in Indore', template: '%s | Vinayak Sales' },
  description: 'Fasteners, trolley wheels, pipes, hoses and industrial spares from Vinayak Sales in Indore.',
  robots: { index: Boolean(siteUrl), follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
