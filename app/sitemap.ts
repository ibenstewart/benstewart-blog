import { promises as fs } from 'fs';
import path from 'path';
import { isDraft } from '../lib/mdx-parsing.mjs';
import { getNotes } from '../lib/notes';

const SITE_URL = 'https://www.benstewart.ai';

type PostInfo = {
  slug: string;
  draft: boolean;
  date: string | null;
  lastModified: string | null;
};

export async function getPostsWithDates(dir: string): Promise<PostInfo[]> {
  const entries = await fs.readdir(dir, {
    recursive: true,
    withFileTypes: true
  });

  const posts = entries
    .filter((entry) => entry.isFile() && entry.name === 'page.mdx')
    .map((entry) => {
      const relativePath = path.relative(
        dir,
        path.join(entry.parentPath, entry.name)
      );
      return {
        slug: path.dirname(relativePath).replace(/\\/g, '/'),
        filePath: path.join(entry.parentPath, entry.name)
      };
    })
    .filter((post) => post.slug !== '.');

  const postsWithDates: PostInfo[] = await Promise.all(
    posts.map(async (post) => {
      try {
        const content = await fs.readFile(post.filePath, 'utf-8');
        const dateMatch = content.match(/date:\s*["'](\d{4}-\d{2}-\d{2})["']/);
        const lastModifiedMatch = content.match(/lastModified:\s*["'](\d{4}-\d{2}-\d{2})["']/);
        return {
          slug: post.slug,
          draft: isDraft(content),
          date: dateMatch ? dateMatch[1] : null,
          lastModified: lastModifiedMatch ? lastModifiedMatch[1] : null
        };
      } catch {
        return { slug: post.slug, draft: false, date: null, lastModified: null };
      }
    })
  );

  return postsWithDates;
}

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

const ROUTE_HINTS: Record<string, { changeFrequency: ChangeFrequency; priority: number }> = {
  '': { changeFrequency: 'weekly', priority: 1.0 },
  '/posts': { changeFrequency: 'weekly', priority: 0.8 },
  '/bio': { changeFrequency: 'yearly', priority: 0.5 },
  '/speaking': { changeFrequency: 'monthly', priority: 0.5 },
};

export default async function sitemap() {
  const postsDirectory = path.join(process.cwd(), 'app', 'posts');
  const postsWithDates = await getPostsWithDates(postsDirectory);

  const posts = postsWithDates.filter((post) => !post.draft).map((post) => {
    const freshness = post.lastModified ?? post.date;
    return {
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: freshness ? new Date(freshness).toISOString() : new Date().toISOString(),
      changeFrequency: 'monthly' as ChangeFrequency,
      priority: 0.7,
    };
  });

  // Notes only go in once the X archive has been imported (see lib/notes.ts).
  const hints: [string, (typeof ROUTE_HINTS)[string]][] = [
    ...Object.entries(ROUTE_HINTS),
    ...(getNotes().length ? [['/notes', { changeFrequency: 'weekly' as ChangeFrequency, priority: 0.5 }] as [string, (typeof ROUTE_HINTS)[string]]] : []),
  ];
  const routes = hints.map(([route, hints]) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: hints.changeFrequency,
    priority: hints.priority,
  }));

  return [...routes, ...posts];
}
