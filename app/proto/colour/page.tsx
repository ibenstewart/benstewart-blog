import Link from 'next/link';
import { byChapter, protoEntries } from '../data';
import { Banner } from '../Banner';
import { FIELD } from './palette';

export default async function ColourHome() {
  const entries = await protoEntries();
  return (
    <main>
      <p className="co-intro">
        I run engineering teams working out AI in real time. Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.
      </p>
      {byChapter(entries).map(({ theme, entries: list }) => {
        const f = FIELD[theme.id];
        return (
          <section key={theme.id} className="co-band" style={{ background: f.bg, color: f.fg }} aria-labelledby={`ch-${theme.id}`}>
            <div className="co-inner">
              <h2 id={`ch-${theme.id}`}>{theme.name}</h2>
              <ol role="list">
                {list.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/proto/colour/${e.slug}`}>{e.title}</Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}
      <Banner current="colour" />
    </main>
  );
}
