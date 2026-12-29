import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { chapters } from '@/lib/manual';
import { formatNoteDate, getNotes, noteUrl } from '@/lib/notes';
import { SITE_DESCRIPTION } from '@/lib/site';
import { ConeA } from './components/cone/Cone';
import { NoteText } from './notes/NoteText';

/** Each chapter's drawing in public/images/home/, with its size in pixels. */
const DRAWINGS: Record<string, [width: number, height: number]> = {
  people: [548, 600],
  words: [600, 560],
  breaks: [510, 600],
  ai: [444, 600],
  self: [560, 600],
};

/**
 * The home page: the name with the cone as its A, the line about what the
 * site is, a Glasgow street with the coned Duke of Wellington, the newest
 * entry, then every entry by chapter, each with its drawing. Notes from X show
 * underneath once the archive has been imported. No client script.
 */
export default async function HomePage() {
  const posts = await getAllPosts();
  const [latest] = posts;
  const notes = getNotes().slice(0, 3);

  return (
    <div className="col-full">
      <section className="home-head">
        <div className="wrap">
          <h1 className="display" aria-label="Ben Stewart">
            <span aria-hidden="true">
              Ben Stew<ConeA />rt
            </span>
          </h1>
          <p className="line">{SITE_DESCRIPTION}</p>
          <p className="why">
            <Link href="/bio#cone" className="text-link">Why the cone?</Link>
          </p>
        </div>
        <Image
          className="street"
          src="/images/home/street.jpg"
          alt="A rainy Glasgow street. The Duke of Wellington statue sits outside the Gallery of Modern Art with a traffic cone on its head."
          width={3088}
          height={810}
          sizes="(max-width: 960px) 960px, 100vw"
          priority
        />
      </section>

      <div className="wrap">
        {latest && (
          <Link href={`/posts/${latest.slug}`} className="latest">
            <span className="label">Latest</span>
            <span className="t display">{latest.title}</span>
            {latest.subtitle && <span className="s">{latest.subtitle}</span>}
          </Link>
        )}

        <div className="chapter-grid" id="chapters">
          {chapters(posts).map(({ theme, entries }) =>
            entries.length === 0 ? null : (
              <section key={theme.id} id={theme.id} className="scroll-mt-6" aria-labelledby={`ch-${theme.id}`}>
                <div className="chapter-head">
                  <h2 id={`ch-${theme.id}`} className="display">{theme.name}</h2>
                  {DRAWINGS[theme.id] && (
                    <Image
                      src={`/images/home/chapter-${theme.id}.png`}
                      alt=""
                      width={DRAWINGS[theme.id][0]}
                      height={DRAWINGS[theme.id][1]}
                      sizes="140px"
                    />
                  )}
                </div>
                <ol role="list" className="entry-list">
                  {[...entries].reverse().map(({ post }) => (
                    <li key={post.slug}>
                      <Link href={`/posts/${post.slug}`}>{post.title}</Link>
                    </li>
                  ))}
                </ol>
              </section>
            )
          )}
        </div>

        <p className="mt-10">
          <Link href="/posts" className="text-link font-semibold">
            Every entry, by date <span aria-hidden className="nudge">→</span>
          </Link>
        </p>

        {notes.length > 0 && (
          <section aria-labelledby="notes-title" className="mt-24">
            <h2 id="notes-title" className="display section-title">Notes</h2>
            <ol role="list" className="note-list max-w-[var(--measure)]">
              {notes.map((n) => (
                <li key={n.id}>
                  <NoteText text={n.text} />
                  <a href={noteUrl(n.id)} className="when" rel="noopener noreferrer" target="_blank">
                    {formatNoteDate(n.date)} on X
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <Link href="/notes" className="text-link font-semibold">
                All notes <span aria-hidden className="nudge">→</span>
              </Link>
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
