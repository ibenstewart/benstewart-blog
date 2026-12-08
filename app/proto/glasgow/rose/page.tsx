import Link from 'next/link';
import { byChapter, protoEntries } from '../../data';
import { Lattice, Rose } from '../Art';
import { GBanner } from '../GBanner';

export default async function RoseHome() {
  const entries = await protoEntries();
  return (
    <main className="g-main">
      <section className="r-hero">
        <div className="r-chair" aria-hidden="true">
          <Lattice n={4} cell={10} gap={5} />
          <span className="r-rail" />
          <Rose size={96} />
        </div>
        <div>
          <p className="g-kick">Glasgow · field reports</p>
          <h1>I run engineering teams working out AI in real time.</h1>
          <p className="g-sub">Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
        </div>
      </section>
      <div className="r-chapters">
        {byChapter(entries).map(({ theme, entries: list }) => (
          <section key={theme.id} id={theme.id} className="r-chap">
            <h2><Lattice n={2} cell={5} gap={3} colour="#B8325E" /> {theme.name}</h2>
            <ol role="list">
              {list.map((e) => (
                <li key={e.slug}><Link href={`/proto/glasgow/rose/${e.slug}`}>{e.title}</Link></li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <GBanner current="rose" />
    </main>
  );
}
