import { promises as fs } from 'fs';
import path from 'path';
import { protoEntries } from './data';

/**
 * Short notes (posts from X) for the prototype. Reads Ben's X archive if
 * `data/x-archive/tweets.js` exists (the file from Settings > Your account >
 * Download an archive), keeping his own posts and threads and dropping
 * replies to others and reposts. Until that file is there, it shows stand-ins:
 * the verbatim pull quotes from his entries, clearly labelled as such.
 */
export type Note = { id: string; text: string; date: string; url: string | null; from?: { slug: string; title: string } };

type ArchiveTweet = {
  tweet: { id_str: string; full_text: string; created_at: string; in_reply_to_screen_name?: string; entities?: { urls?: { url: string; expanded_url: string }[] } };
};

const HANDLE = 'benstewart__';

export async function loadNotes(): Promise<{ notes: Note[]; standIn: boolean }> {
  const file = path.join(process.cwd(), 'data', 'x-archive', 'tweets.js');
  try {
    const raw = await fs.readFile(file, 'utf8');
    const list: ArchiveTweet[] = JSON.parse(raw.slice(raw.indexOf('[')));
    const notes = list
      .map((t) => t.tweet)
      .filter((t) => !t.full_text.startsWith('RT @') && (!t.in_reply_to_screen_name || t.in_reply_to_screen_name === HANDLE))
      .map((t) => {
        let text = t.full_text;
        for (const u of t.entities?.urls ?? []) text = text.replace(u.url, u.expanded_url);
        text = text.replace(/\s*https:\/\/t\.co\/\w+$/, '');
        return { id: t.id_str, text, date: new Date(t.created_at).toISOString().slice(0, 10), url: `https://x.com/${HANDLE}/status/${t.id_str}` };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
    return { notes, standIn: false };
  } catch {
    const entries = await protoEntries();
    const notes = entries
      .filter((e) => e.quote)
      .map((e) => ({ id: e.slug, text: e.quote!, date: e.date ?? '', url: null, from: { slug: e.slug, title: e.title } }));
    return { notes, standIn: true };
  }
}
