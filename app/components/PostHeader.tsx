import Link from 'next/link';
import { formatUkDate, getAllPosts } from '@/lib/posts';
import { chapterOf } from '@/lib/manual';

type PostHeaderProps = {
  title: string;
  slug: string;
};

/**
 * Opens an entry: its chapter (a link back to that chapter on the home page),
 * the display title, the subtitle as a standfirst, and one meta line. Only
 * `title` and `slug` are passed; the rest comes from the post index by slug.
 */
export async function PostHeader({ title, slug }: PostHeaderProps) {
  const posts = await getAllPosts(undefined, { includeDrafts: true });
  const post = posts.find((p) => p.slug === slug);
  const chapter = post ? chapterOf(post) : null;
  const filed = post?.importDate ? 'From the Substack archive' : formatUkDate(post?.date ?? null);

  return (
    <header className="entry-head">
      {chapter && (
        <p className="label">
          <Link href={`/#${chapter.id}`} className="quiet-link">{chapter.name}</Link>
        </p>
      )}
      <h1 className="display">{title}</h1>
      {post?.subtitle && <p className="standfirst">{post.subtitle}</p>}
      <p className="meta">
        {post?.draft && <span className="draft">Draft, not published</span>}
        {filed && <span>{filed}</span>}
        {post && <span>{post.readingMinutes} min read</span>}
      </p>
    </header>
  );
}
