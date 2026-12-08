import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Not found',
};

/** A missing page: say so, then offer the newest entries and the two ways into the rest. */
export default async function NotFound() {
  const latest = (await getAllPosts()).slice(0, 5);
  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">Not found</p>
          <h1 className="display">Nothing here. Not even a cone.</h1>
          <p className="intro">The link might be old or mistyped. Every entry is still here, by chapter or by date.</p>
          <p className="mt-8 flex flex-wrap gap-2.5">
            <Link href="/" className="btn btn-ink">Home, by chapter</Link>
            <Link href="/posts" className="btn">Every entry, by date</Link>
          </p>
        </header>
        {latest.length > 0 && (
          <section aria-labelledby="newest" className="mt-20 max-w-[var(--measure)]">
            <h2 id="newest" className="display section-title">Newest</h2>
            <ol role="list" className="entry-list">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/posts/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
