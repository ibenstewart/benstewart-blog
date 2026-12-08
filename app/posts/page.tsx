import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { formatUkDate, getAllPosts, groupPostsByYear } from '@/lib/posts';
import { chapterOf } from '@/lib/manual';

const postsDescription = "Every entry in Ben Stewart's field reports on leading engineering teams through AI, newest first.";

export const metadata: Metadata = pageMetadata({
  title: 'Every entry on engineering leadership and AI',
  description: postsDescription,
  path: '/posts',
});

/** Every published entry, newest first, grouped by year. The Substack imports share one date, so they get their own group. */
export default async function PostsPage() {
  const posts = await getAllPosts();
  const groups = [
    ...groupPostsByYear(posts.filter((p) => !p.importDate)),
    { year: 'From the Substack archive', posts: posts.filter((p) => p.importDate) },
  ].filter((g) => g.posts.length > 0);

  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">Entries</p>
          <h1 className="display">Every entry, by date.</h1>
          <p className="intro">
            All {posts.length}, newest first. The <Link href="/#chapters" className="text-link">home page</Link> has the same entries by chapter.
          </p>
        </header>
        <div className="by-date max-w-[880px]">
          {groups.map((g) => (
            <section key={g.year} aria-labelledby={`y-${g.year}`}>
              <h2 id={`y-${g.year}`} className="display section-title">{g.year}</h2>
              <ol role="list">
                {g.posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/posts/${p.slug}`}>
                      <span className="t">{p.title}</span>
                      {p.subtitle && <span className="s">{p.subtitle}</span>}
                      <span className="c">
                        {chapterOf(p).name}
                        {!p.importDate && p.date && <>, {formatUkDate(p.date)?.replace(/ \d{4}$/, '')}</>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
