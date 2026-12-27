import type { Metadata } from 'next';

const domain = process.env.SITE_URL?.trim();
export const siteUrl = domain ? new URL(domain).origin : null;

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
