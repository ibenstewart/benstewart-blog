import Link from 'next/link';
import { notFound } from 'next/navigation';
import { protoEntry, slugParams } from '../../data';
import { ProseBody } from '../../Prose';
import { Banner } from '../../Banner';
import { FIELD } from '../palette';

export const generateStaticParams = slugParams;

export default async function ColourEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, all } = found;
  const f = FIELD[e.chapter.id];
  const siblings = all.filter((p) => p.chapter.id === e.chapter.id && p.slug !== slug).slice(0, 3);
  const vars = { '--c': f.bg, '--cf': f.fg, '--ct': f.tint } as React.CSSProperties;
  return (
    <main style={vars}>
      <header className="co-head">
        <div className="co-inner">
          <p className="co-kick"><Link href={`/proto/colour#ch-${e.chapter.id}`}>{e.chapter.name}</Link></p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="co-sub">{e.subtitle}</p>}
          <p className="co-meta">{e.when} · {e.readingMinutes} min</p>
        </div>
      </header>
      <article className="co-entry">
        <ProseBody slug={slug} base="/proto/colour" />
      </article>
      {siblings.length > 0 && (
        <nav className="co-more" aria-label={`More in ${e.chapter.name}`}>
          <div className="co-inner">
            <h2>More in {e.chapter.name}</h2>
            <ul role="list">
              {siblings.map((s) => (
                <li key={s.slug}><Link href={`/proto/colour/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
      )}
      <Banner current="colour" path={`/${slug}`} />
    </main>
  );
}
