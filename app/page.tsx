import Hero from '../components/Hero/Hero';
import Explorer from '../components/Explorer/Explorer';
import Stock from '../components/Stock/Stock';
import Quote from '../components/Quote/Quote';
import { business } from '../lib/business';
import { pageMetadata, siteUrl } from '../lib/seo';

export const metadata = pageMetadata('Industrial Fasteners, Wheels & Pipes in Indore',
  'Browse fasteners, caster wheels, pipes, hoses, tools and industrial spares from Vinayak Sales in Indore.', '/');

const company = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  url: siteUrl || undefined,
  telephone: business.phone,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    addressLocality: business.city,
    addressRegion: business.state,
    postalCode: business.postcode,
    addressCountry: 'IN',
  },
};

export default function Home() {
  const json = JSON.stringify(company).replace(/</g, '\\u003c');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <Hero />
      <Explorer />
      <Stock />
      <Quote />
    </>
  );
}
