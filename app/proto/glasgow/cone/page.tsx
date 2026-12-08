import Link from 'next/link';
import { byChapter, protoEntries } from '../../data';
import { ConeHeader } from './Header';
import { coneSettings } from './options';
import { GBanner } from '../GBanner';

export default async function ConeHome() {
  const entries = await protoEntries();
  const [latest] = entries;
  const { header } = await coneSettings();
  return (
    <main>
      <ConeHeader variant={header.id} />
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
