import type { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/posts';
import { getNotes } from '../lib/notes';
import { SITE_URL } from '../lib/site';

type Hint = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'>;

const ROUTE_HINTS: Record<string, Hint> = {
  '': { changeFrequency: 'weekly', priority: 1.0 },
  '/posts': { changeFrequency: 'weekly', priority: 0.8 },
  '/bio': { changeFrequency: 'yearly', priority: 0.5 },
  '/speaking': { changeFrequency: 'monthly', priority: 0.5 },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();
  const posts = (await getAllPosts()).map((post) => {
    const freshness = post.lastModified ?? post.date;
    return {
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: freshness ? new Date(freshness).toISOString() : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    };
  });

  // Notes only go in once the X archive has been imported (see lib/notes.ts).
  const hints = Object.entries(ROUTE_HINTS);
  if (getNotes().length) hints.push(['/notes', { changeFrequency: 'weekly', priority: 0.5 }]);
  const routes = hints.map(([route, hint]) => ({ url: `${SITE_URL}${route}`, lastModified: now, ...hint }));

  return [...routes, ...posts];
}
