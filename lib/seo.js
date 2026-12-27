const domain = process.env.SITE_URL?.trim();
export const siteUrl = domain ? new URL(domain).origin : null;

export function pageMetadata(title, description, path) {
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
