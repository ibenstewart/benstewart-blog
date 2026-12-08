import notes from '@/data/notes.json';

/**
 * Notes are Ben's own posts on X, imported from his X archive by
 * `npm run import-x` into data/notes.json. Nothing is fetched from X at
 * build or run time, and nothing is written here by hand. Until the archive
 * has been imported the list is empty: the Notes link stays out of the nav
 * and the page says it's coming.
 */
export type Note = { id: string; date: string; text: string };

export const HANDLE = 'benstewart__';

export function getNotes(): Note[] {
  return notes as Note[];
}

export const noteUrl = (id: string) => `https://x.com/${HANDLE}/status/${id}`;

export function formatNoteDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
}
