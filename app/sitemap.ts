import type { MetadataRoute } from 'next';

const BASE = 'https://lasource-ia.fr';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { url: '/talents', priority: 0.9, changeFrequency: 'daily' as const },
    { url: '/candidat', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/recruteur', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/annonce', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/formation', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/contact', priority: 0.6, changeFrequency: 'monthly' as const },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${BASE}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
