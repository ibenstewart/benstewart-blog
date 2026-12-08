import Link from 'next/link';
import { protoEntries } from '../data';
import { Banner } from '../Banner';

export default async function LetterHome() {
  const entries = await protoEntries();
  const [latest, ...rest] = entries;
  const recent = rest.slice(0, 4);
  const older = rest.slice(4);
  return (
    <main className="le-wrap">
      <section className="le-latest" aria-labelledby="latest-h">
        <p className="le-kick">The latest entry · {latest.when}</p>
        <h1 id="latest-h"><Link href={`/proto/letter/${latest.slug}`}>{latest.title}</Link></h1>
        {latest.subtitle && <p className="le-sub">{latest.subtitle}</p>}
        {latest.description && <p className="le-desc">{latest.description}</p>}
        <Link className="le-btn" href={`/proto/letter/${latest.slug}`}>Read it · {latest.readingMinutes} min</Link>
      </section>
      <section className="le-recent" aria-label="Also recent">
        {recent.map((e) => (
          <Link key={e.slug} href={`/proto/letter/${e.slug}`} className="le-card">
            <span className="le-kick">{e.chapter.name}</span>
            <span className="le-ct">{e.title}</span>
            {e.subtitle && <span className="le-cs">{e.subtitle}</span>}
          </Link>
        ))}
      </section>
      <section id="archive" className="le-archive" aria-labelledby="arch-h">
        <h2 id="arch-h">Everything else</h2>
        <ul role="list">
          {older.map((e) => (
            <li key={e.slug}>
              <Link href={`/proto/letter/${e.slug}`}>{e.title}</Link>
              <span>{e.when}</span>
            </li>
          ))}
        </ul>
      </section>
      <Banner current="letter" />
    </main>
  );
}
