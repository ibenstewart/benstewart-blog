import type { Post } from './posts';

/** A Post for unit tests: every field filled with a harmless default. */
export const makePost = (slug: string, extra: Partial<Post> = {}): Post => ({
  slug,
  title: slug,
  metaTitle: slug,
  subtitle: null,
  description: null,
  date: '2024-01-01',
  lastModified: null,
  readingMinutes: 1,
  draft: false,
  words: 600,
  themes: [],
  quote: null,
  importDate: false,
  ...extra,
});
