import { MetadataRoute } from 'next';

// =======================================================
// Auto-served at /robots.txt by Next.js App Router
// =======================================================

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tryst-agency.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
