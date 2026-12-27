import type { Metadata } from 'next';

const domain = process.env.SITE_URL?.trim();
export const siteUrl = domain ? new URL(domain).origin : null;

export function structuredData(value: object) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function breadcrumbData(crumbs: { name: string; path: string }[]) {
  if (!siteUrl) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: siteUrl + path,
    })),
  };
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      url: siteUrl ? path : undefined,
      images: siteUrl ? ['/images/home-hero.jpg'] : undefined,
    },
  };
}
