import Link from 'next/link';
import { notFound } from 'next/navigation';
import { protoEntry, slugParams } from '../../data';
import { ProseBody } from '../../Prose';
import { Banner } from '../../Banner';

export const generateStaticParams = slugParams;

export default async function FolioEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, all } = found;
  const sameChapter = all.filter((p) => p.chapter.id === e.chapter.id);
  const next = sameChapter[sameChapter.findIndex((p) => p.slug === slug) + 1] ?? null;
  return (
    <main className="fo-wrap">
      <article className="fo-entry">
        <header>
          <p className="fo-sc"><Link href={`/proto/folio/chapter/${e.chapter.id}`}>{e.chapter.name}</Link></p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="fo-sub">{e.subtitle}</p>}
          <p className="fo-sc fo-when">{e.when} · {e.readingMinutes} min</p>
        </header>
        <ProseBody slug={slug} base="/proto/folio" />
        <footer className="fo-end">
          <p className="fo-orn" aria-hidden="true">⁂</p>
          {next ? (
            <p>Next in <Link href={`/proto/folio/chapter/${e.chapter.id}`}>{e.chapter.name}</Link>: <Link href={`/proto/folio/${next.slug}`}>{next.title}</Link></p>
          ) : (
            <p>That&apos;s the last entry in <Link href={`/proto/folio/chapter/${e.chapter.id}`}>{e.chapter.name}</Link>. <Link href="/proto/folio#contents">Back to the contents</Link>.</p>
          )}
        </footer>
      </article>
      <Banner current="folio" path={`/${slug}`} />
    </main>
  );
}
