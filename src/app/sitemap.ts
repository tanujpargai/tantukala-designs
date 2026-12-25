import type { MetadataRoute } from 'next';
import {
  initialProducts,
  initialJournalPosts,
} from '@/lib/data/initialData';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    priority: number;
  }> = [
    { path: '', changeFrequency: 'daily', priority: 1.0 },
    { path: '/shop', changeFrequency: 'daily', priority: 0.95 },
    { path: '/journal', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/story', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/bespoke', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/connect', changeFrequency: 'monthly', priority: 0.8 },
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productPages: MetadataRoute.Sitemap = initialProducts
    .filter((p) => p.isPublished)
    .map((p) => ({
      url: `${SITE_URL}/product/${p.slug}`,
      lastModified: p.createdAt ? new Date(p.createdAt) : now,
      changeFrequency: 'weekly',
      priority: p.isFeatured ? 0.95 : 0.9,
    }));

  const journalPages: MetadataRoute.Sitemap = initialJournalPosts
    .filter((j) => j.isPublished)
    .map((j) => ({
      url: `${SITE_URL}/journal/${j.slug}`,
      lastModified: j.publishedAt ? new Date(j.publishedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.75,
    }));

  return [...staticPages, ...productPages, ...journalPages];
}
