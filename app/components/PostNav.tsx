import Link from 'next/link';
import { getAllPosts, pickPosts } from '@/lib/posts';

type PostNavProps = {
  slug: string;
  related?: string[];
};

/**
 * The end of every entry, kept short: the hand-picked related entries if
 * there are any, newer and older by date, and two lines from the author.
 */
export async function PostNav({ slug, related = [] }: PostNavProps) {
  const published = await getAllPosts();
  const index = published.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? published[index - 1] : null;
  const older = index !== -1 && index < published.length - 1 ? published[index + 1] : null;
  const relatedPosts = pickPosts(published, related);

  return (
    <section aria-label="What next" className="entry-end mt-20 grid gap-12">
      {relatedPosts.length > 0 && (
        <div>
          <h2 className="label">Also worth a read</h2>
          <ul role="list" className="entry-list mt-2">
            {relatedPosts.map((p) => (
              <li key={p.slug}>
                <Link href={`/posts/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(newer || older) && (
        <nav aria-label="By date" className="grid grid-cols-2 gap-7 mob:grid-cols-1">
          {newer && (
            <Link href={`/posts/${newer.slug}`} className="group col-start-1 grid gap-1 border-t-4 border-ink pt-3.5">
              <span className="label"><span aria-hidden className="nudge nudge-back">←</span> Newer</span>
              <span className="text-[1.1875rem] leading-[1.25] font-bold transition-colors group-hover:text-cone-deep">{newer.title}</span>
            </Link>
          )}
          {older && (
            <Link href={`/posts/${older.slug}`} className="group col-start-2 grid gap-1 border-t-4 border-ink pt-3.5 text-right mob:col-start-1 mob:text-left">
              <span className="label">Older <span aria-hidden className="nudge">→</span></span>
              <span className="text-[1.1875rem] leading-[1.25] font-bold transition-colors group-hover:text-cone-deep">{older.title}</span>
            </Link>
          )}
        </nav>
      )}

      <aside aria-label="About the author">
        <p className="text-base leading-[1.6] text-grey">
          {"I'm Ben Stewart, VP of Engineering at Skyscanner. If this doesn't match what you've seen, tell me at "}
          <a href="mailto:ben@benstewart.ai" className="text-link">ben@benstewart.ai</a>
          {' or on '}
          <a href="https://www.linkedin.com/in/ben-stewart-90944595/" target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
          {'. The '}
          <a href="/feed.xml" className="text-link">RSS feed</a>
          {' gets everything new.'}
        </p>
      </aside>
    </section>
  );
}
