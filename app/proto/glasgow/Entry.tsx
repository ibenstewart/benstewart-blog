import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { protoEntry, type ProtoEntry } from '../data';
import { ProseBody } from '../Prose';
import { GBanner } from './GBanner';

/** The shared shape of a Glasgow prototype entry; each theme supplies its own mark and classes. */
export async function GEntry({ id, slug, mark }: { id: string; slug: string; mark?: (e: ProtoEntry) => ReactNode }) {
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, newer, older } = found;
  const base = `/proto/glasgow/${id}`;
  return (
    <main className="g-main">
      <article className="g-entry">
        <header className="g-head">
          {mark?.(e)}
          <p className="g-kick"><Link href={`${base}#${e.chapter.id}`}>{e.chapter.name}</Link></p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="g-sub">{e.subtitle}</p>}
          <p className="g-meta">{e.when} · {e.readingMinutes} min</p>
        </header>
        <ProseBody slug={slug} base={base} />
      </article>
      <nav className="g-pn" aria-label="Newer and older">
        {older ? <Link href={`${base}/${older.slug}`}><span>Older</span>{older.title}</Link> : <span />}
        {newer ? <Link href={`${base}/${newer.slug}`}><span>Newer</span>{newer.title}</Link> : <span />}
      </nav>
      <GBanner current={id} path={`/${slug}`} />
    </main>
  );
}
