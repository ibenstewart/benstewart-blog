import Link from 'next/link';
import { byChapter, protoEntries } from '../../data';
import { Cone } from '../Art';
import { GBanner } from '../GBanner';

export default async function ConeHome() {
  const entries = await protoEntries();
  const [latest] = entries;
  return (
    <main>
      <section className="c-hero">
        <div className="c-hero-in">
          <h1 aria-label="Ben Stewart"><span className="c-cone"><Cone size={110} tilt={-9} /></span>Ben<br />Stewart</h1>
          <p className="c-line">I run engineering teams working out AI in real time. Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
        </div>
      </section>
      <div className="g-main">
        <Link href={`/proto/glasgow/cone/${latest.slug}`} className="c-latest">
          <span className="c-tag">Latest</span>
          <span className="c-lt">{latest.title}</span>
          {latest.subtitle && <span className="c-ls">{latest.subtitle}</span>}
        </Link>
        <div className="c-chapters">
          {byChapter(entries).map(({ theme, entries: list }) => (
            <section key={theme.id} id={theme.id}>
              <h2>{theme.name}</h2>
              <ol role="list">
                {list.map((e) => (
                  <li key={e.slug}><Link href={`/proto/glasgow/cone/${e.slug}`}>{e.title}</Link></li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
      <GBanner current="cone" />
    </main>
  );
}
