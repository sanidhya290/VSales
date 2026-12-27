import Catalogue from '../../components/Catalogue/Catalogue';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('Industrial Products Catalogue in Indore',
  'Search fasteners, castors, PVC pipes, hoses, bearings, seals, tools and odd-size spares from Vinayak Sales.', '/products/');

export default function Products() {
  return <Catalogue />;
}
