import Link from 'next/link';
import { notFound } from 'next/navigation';
import { protoEntry, slugParams } from '../../data';
import { ProseBody } from '../../Prose';
import { Banner } from '../../Banner';

export const generateStaticParams = slugParams;

export default async function NightEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, newer, older } = found;
  return (
    <main className="ni-wrap">
      <article className="ni-entry">
        <header>
          <p className="ni-mono"><Link href={`/proto/night?c=${e.chapter.id}#index`}>{e.chapter.name}</Link> · {e.when} · {e.readingMinutes} min</p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="ni-sub">{e.subtitle}</p>}
        </header>
        <ProseBody slug={slug} base="/proto/night" />
      </article>
      <nav className="ni-pn" aria-label="Newer and older">
        {older ? <Link href={`/proto/night/${older.slug}`}><span className="ni-mono">← Older</span>{older.title}</Link> : <span />}
        {newer ? <Link href={`/proto/night/${newer.slug}`}><span className="ni-mono">Newer →</span>{newer.title}</Link> : <span />}
      </nav>
      <Banner current="night" path={`/${slug}`} />
    </main>
  );
}
