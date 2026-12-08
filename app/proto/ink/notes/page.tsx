import Link from 'next/link';
import { loadNotes } from '../../notes';
import { formatUkDate, SUBSTACK_IMPORT_DATE } from '@/lib/posts';
import { Banner } from '../../Banner';

/** Short notes: Ben's posts from X, kept here as a plain, fast list. */
export default async function InkNotes() {
  const { notes, standIn } = await loadNotes();
  return (
    <main className="fo-wrap">
      <section className="fo-title">
        <p className="fo-sc">Short notes</p>
        <h1>Notes</h1>
        <p>Shorter things, first posted on X. No embeds and nothing loaded from X, so the page stays fast.</p>
        {standIn && (
          <p className="in-standin">Stand-ins: these are the pull quotes from your entries, shown until your X archive is added.</p>
        )}
      </section>
      <ol role="list" className="in-notes">
        {notes.map((n) => (
          <li key={n.id}>
            <p className="in-date fo-sc">
              {n.date === SUBSTACK_IMPORT_DATE ? 'From the archive' : formatUkDate(n.date)}
            </p>
            <div>
              <p className="in-text">{n.text}</p>
              {n.from && <p className="in-from">From <Link href={`/proto/ink/${n.from.slug}`}>{n.from.title}</Link></p>}
              {n.url && <p className="in-from"><a href={n.url}>On X</a></p>}
            </div>
          </li>
        ))}
      </ol>
      <Banner current="ink" path="/notes" />
    </main>
  );
}
