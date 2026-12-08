import Link from 'next/link';
import { notFound } from 'next/navigation';
import { THEMES, protoEntries } from '../../../data';
import { Banner } from '../../../Banner';
import { inkVars } from '../../palette';

export const generateStaticParams = () => THEMES.map((t) => ({ id: t.id }));

/** A page per chapter: the SEO idea from November, in book form. */
export default async function FolioChapter({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const theme = THEMES.find((t) => t.id === id);
  if (!theme) notFound();
  const list = (await protoEntries()).filter((e) => e.chapter.id === id);
  return (
    <main style={inkVars(theme.id)}>
      <section className="in-band">
        <p className="fo-sc">A chapter · {list.length} entries</p>
        <h1>{theme.name}</h1>
      </section>
      <div className="fo-wrap">
      <ol role="list" className="fo-chlist">
        {list.map((e) => (
          <li key={e.slug}>
            <Link href={`/proto/ink/${e.slug}`}>
              <h2>{e.title}</h2>
              {e.subtitle && <p>{e.subtitle}</p>}
              <p className="fo-sc">{e.when} · {e.readingMinutes} min</p>
            </Link>
          </li>
        ))}
      </ol>
      </div>
      <Banner current="ink" />
    </main>
  );
}
