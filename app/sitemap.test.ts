import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sitemap from './sitemap';
import { SITE_URL } from '../lib/site';

async function writePost(postsDir: string, slug: string, metadata: string) {
  const dir = join(postsDir, slug);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'page.mdx'), `export const metadata = { title: "${slug}", ${metadata} };\n`, 'utf-8');
}

describe('sitemap', () => {
  let postsDir: string;
  let root: string;

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'sitemap-test-'));
    postsDir = join(root, 'app', 'posts');
    await mkdir(postsDir, { recursive: true });
    vi.spyOn(process, 'cwd').mockReturnValue(root);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await rm(root, { recursive: true, force: true });
  });

  it('always includes the static top-level routes', async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toEqual(expect.arrayContaining([SITE_URL, `${SITE_URL}/posts`, `${SITE_URL}/bio`, `${SITE_URL}/speaking`]));
  });

  it('lists each published post under /posts/<slug> and leaves drafts out', async () => {
    await writePost(postsDir, 'one', 'date: "2024-01-01"');
    await writePost(postsDir, 'two', 'date: "2024-02-02"');
    await writePost(postsDir, 'wip', 'date: "2024-03-03", draft: true');

    const postUrls = (await sitemap()).map((e) => e.url).filter((u) => u.startsWith(`${SITE_URL}/posts/`));
    expect(postUrls.sort()).toEqual([`${SITE_URL}/posts/one`, `${SITE_URL}/posts/two`]);
  });

  it('dates a post by lastModified, then date, then now', async () => {
    await writePost(postsDir, 'updated', 'date: "2024-01-01", lastModified: "2024-09-09"');
    await writePost(postsDir, 'classic', 'date: "2024-04-04"');
    await writePost(postsDir, 'undated', 'subtitle: "no date"');

    const entries = await sitemap();
    const at = (slug: string) => entries.find((e) => e.url === `${SITE_URL}/posts/${slug}`)?.lastModified;
    expect(at('updated')).toBe(new Date('2024-09-09').toISOString());
    expect(at('classic')).toBe(new Date('2024-04-04').toISOString());
    expect(Number.isNaN(new Date(at('undated') as string).getTime())).toBe(false);
  });
});
