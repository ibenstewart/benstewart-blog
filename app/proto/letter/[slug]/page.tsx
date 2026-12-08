import Link from 'next/link';
import { notFound } from 'next/navigation';
import { protoEntry, slugParams } from '../../data';
import { ProseBody } from '../../Prose';
import { Banner } from '../../Banner';

export const generateStaticParams = slugParams;

export default async function LetterEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await protoEntry(slug);
  if (!found) notFound();
  const { entry: e, all } = found;
  const next = all.filter((p) => p.slug !== slug).slice(0, 2);
  return (
    <main className="le-wrap">
      <article className="le-entry">
        <header>
          <p className="le-kick">{e.chapter.name}</p>
          <h1>{e.title}</h1>
          {e.subtitle && <p className="le-sub">{e.subtitle}</p>}
          <p className="le-by">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/ben-stewart.jpg" alt="" width={40} height={40} />
            <span><strong>Ben Stewart</strong><br />{e.when} · {e.readingMinutes} min read</span>
          </p>
        </header>
        <ProseBody slug={slug} base="/proto/letter" />
      </article>
      <aside className="le-after" aria-label="Read next">
        <p className="le-kick">Read next</p>
        <div>
          {next.map((n) => (
            <Link key={n.slug} href={`/proto/letter/${n.slug}`} className="le-card">
              <span className="le-ct">{n.title}</span>
              {n.subtitle && <span className="le-cs">{n.subtitle}</span>}
            </Link>
          ))}
        </div>
      </aside>
      <Banner current="letter" path={`/${slug}`} />
    </main>
  );
}
