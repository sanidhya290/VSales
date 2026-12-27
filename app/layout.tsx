import './base.css';
import './ui.css';
import './accessibility.css';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '../lib/seo';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import QuotePrompt from '../components/QuotePrompt/QuotePrompt';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: 'Vinayak Sales | Industrial Supplies in Indore', template: '%s | Vinayak Sales' },
  description: 'Fasteners, trolley wheels, pipes, hoses and industrial spares from Vinayak Sales in Indore.',
  robots: { index: Boolean(siteUrl), follow: true },
  verification: { google: 'FmqieuKE50pgIYK-Gtn9XPxf08I-a2lKhB-ZUkwp4JQ' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <QuotePrompt />
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
