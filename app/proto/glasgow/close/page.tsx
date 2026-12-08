import Link from 'next/link';
import { byChapter, protoEntries } from '../../data';
import { GBanner } from '../GBanner';

export default async function CloseHome() {
  const entries = await protoEntries();
  return (
    <main className="g-main">
      <section className="k-hero">
        <h1>I run engineering teams working out AI in real time.</h1>
        <p className="g-sub">Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
      </section>
      <div className="k-chapters">
        {byChapter(entries).map(({ theme, entries: list }) => (
          <section key={theme.id} id={theme.id}>
            <h2 className="k-plate">{theme.name}</h2>
            <ol role="list">
              {list.map((e) => (
                <li key={e.slug}><Link href={`/proto/glasgow/close/${e.slug}`}>{e.title}</Link><span>{e.readingMinutes} min</span></li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <GBanner current="close" />
    </main>
  );
}
