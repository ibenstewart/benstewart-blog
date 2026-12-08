import Link from 'next/link';
import { notFound } from 'next/navigation';
import { protoEntry, slugParams } from '../../data';
import { ProseBody } from '../../Prose';
import { Banner } from '../../Banner';

export const generateStaticParams = slugParams;

export default async function PlainEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, newer, older } = found;
  return (
    <main className="pl-wrap">
      <article className="pl-entry">
        <header>
          <p className="pl-meta">
            <Link href="/proto/plain">Writing</Link> <span aria-hidden="true">/</span> {e.chapter.name}
          </p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="pl-sub">{e.subtitle}</p>}
          <p className="pl-meta">{e.when} · {e.readingMinutes} min read</p>
        </header>
        <ProseBody slug={slug} base="/proto/plain" />
        <nav className="pl-next" aria-label="More writing">
          {older && (
            <Link href={`/proto/plain/${older.slug}`}>
              <span>Older</span>
              {older.title}
            </Link>
          )}
          {newer && (
            <Link href={`/proto/plain/${newer.slug}`}>
              <span>Newer</span>
              {newer.title}
            </Link>
          )}
        </nav>
      </article>
      <Banner current="plain" path={`/${slug}`} />
    </main>
  );
}
