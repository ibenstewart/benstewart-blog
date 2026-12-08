import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { chapters } from '@/lib/manual';

export const metadata: Metadata = {
  title: 'Copy review',
  robots: { index: false, follow: false },
};

/**
 * The copy to sign off on one page: chapters and the pull quote of every
 * entry (shown on its share card). Not linked from anywhere, not in the
 * sitemap and noindex. Drafts are shown and marked.
 */
export default async function CopyReviewPage() {
  const posts = await getAllPosts(undefined, { includeDrafts: true });
  const chs = chapters(posts);
  const draft = <span className="ml-2 bg-cone px-1.5 text-[0.8125rem] font-bold">Draft</span>;

  return (
    <div className="col-full">
      <div className="wrap">
        <header className="page-head">
          <p className="label">For Ben</p>
          <h1 className="display">Every line to sign off.</h1>
          <p className="intro">
            Chapters and pull quotes, each with the entry it belongs to. A post&apos;s first theme is its chapter; its quote should be its own words, word for word. This page isn&apos;t linked from anywhere and search engines are told to skip it.
          </p>
        </header>

        <div className="chapter-grid">
          {chs.map(({ theme, entries }) => (
            <section key={theme.id} aria-labelledby={`t-${theme.id}`}>
              <h2 id={`t-${theme.id}`} className="display">{theme.name}</h2>
              <ol role="list" className="entry-list">
                {entries.map((e) => (
                  <li key={e.post.slug}>
                    <Link href={`/posts/${e.post.slug}`}>{e.post.title}{e.post.draft && draft}</Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section aria-labelledby="quotes" className="mt-20">
          <h2 id="quotes" className="display section-title">Pull quotes</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="!table w-full min-w-[640px] border-collapse !whitespace-normal">
              <thead>
                <tr className="border-b-4 border-ink">
                  <th scope="col" className="label w-[30%] py-3 pr-4">Entry</th>
                  <th scope="col" className="label py-3 pr-4">Quote</th>
                  <th scope="col" className="label w-[28%] py-3">Subtitle</th>
                </tr>
              </thead>
              <tbody>
                {chs.flatMap((c) => c.entries).map((e) => (
                  <tr key={e.post.slug} className="border-b border-rule align-top">
                    <td className="py-3 pr-4 font-semibold">
                      <Link href={`/posts/${e.post.slug}`} className="text-link">{e.post.title}</Link>
                      {e.post.draft && draft}
                    </td>
                    <td className="py-3 pr-4">{e.post.quote ?? <strong>No quote</strong>}</td>
                    <td className="py-3 text-grey">{e.post.subtitle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
