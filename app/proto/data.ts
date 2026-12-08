import { getAllPosts, formatUkDate, SUBSTACK_IMPORT_DATE, type Post } from '@/lib/posts';
import { THEMES, chapterOf, type Theme } from '@/lib/manual';

/** Shared data for the design prototypes under /proto. Published entries only. */
export type ProtoEntry = Post & { chapter: Theme; when: string; year: string };

export async function protoEntries(): Promise<ProtoEntry[]> {
  const posts = await getAllPosts();
  return posts.map((p) => ({
    ...p,
    chapter: chapterOf(p),
    when: p.date === SUBSTACK_IMPORT_DATE ? 'From the Substack archive' : (formatUkDate(p.date) ?? ''),
    year: p.date === SUBSTACK_IMPORT_DATE ? 'Substack archive' : (p.date ?? '').slice(0, 4),
  }));
}

export async function protoEntry(slug: string) {
  const all = await protoEntries();
  const i = all.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  return { entry: all[i], newer: all[i - 1] ?? null, older: all[i + 1] ?? null, all };
}

/** Groups entries by year label, newest first, keeping the Substack archive last. */
export function byYear(entries: ProtoEntry[]) {
  const groups = new Map<string, ProtoEntry[]>();
  for (const e of entries) groups.set(e.year, [...(groups.get(e.year) ?? []), e]);
  return [...groups.entries()];
}

export function byChapter(entries: ProtoEntry[]) {
  return THEMES.map((theme) => ({ theme, entries: entries.filter((e) => e.chapter.id === theme.id) }));
}

export { THEMES };
export const slugParams = async () => (await protoEntries()).map((p) => ({ slug: p.slug }));
