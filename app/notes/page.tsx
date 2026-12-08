import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { formatNoteDate, getNotes, HANDLE, noteUrl } from '@/lib/notes';
import { NoteText } from './NoteText';

const notesDescription = "Ben Stewart's shorter thoughts from X on engineering leadership and AI, newest first.";

const notes = getNotes();

export const metadata: Metadata = notes.length
  ? pageMetadata({ title: 'Notes', description: notesDescription, path: '/notes' })
  : { title: 'Notes', robots: { index: false, follow: false } };

/**
 * Ben's own posts from X, imported from his X archive (`npm run import-x`).
 * Nothing is fetched from X: the page is plain HTML from data/notes.json.
 * Until the archive is imported it says so, stays out of the nav and the
 * sitemap, and tells search engines to skip it.
 */
export default function NotesPage() {
  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">Notes</p>
          <h1 className="display">Shorter thoughts.</h1>
          <p className="intro">
            What I&apos;ve posted on X, newest first. Follow along at{' '}
            <a href={`https://x.com/${HANDLE}`} className="text-link" rel="me noopener noreferrer" target="_blank">@{HANDLE}</a>.
          </p>
        </header>
        <div className="mt-14 max-w-[var(--measure)]">
          {notes.length === 0 ? (
            <p className="border-l-[10px] border-cone bg-pale px-7 py-6 text-[1.1875rem] leading-[1.55]">
              Nothing here yet. The notes arrive once my X archive is imported.
            </p>
          ) : (
            <ol role="list" className="note-list border-t-4 border-ink">
              {notes.map((n) => (
                <li key={n.id} id={`n-${n.id}`}>
                  <NoteText text={n.text} />
                  <a href={noteUrl(n.id)} className="when" rel="noopener noreferrer" target="_blank">
                    <time dateTime={n.date}>{formatNoteDate(n.date)}</time> on X
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
