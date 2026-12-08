import Link from 'next/link';
import { THEMES, protoEntries } from '../data';
import { Banner } from '../Banner';

/** The chapter filter is plain links: the page is filtered on the server, no script. */
export default async function NightHome({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const entries = await protoEntries();
  const [latest] = entries;
  const shown = c ? entries.filter((e) => e.chapter.id === c) : entries;
  return (
    <main className="ni-wrap">
      <section className="ni-hero">
        <p className="ni-mono">Leading engineering teams through AI</p>
        <h1>I run engineering teams working out AI in real time.</h1>
        <p className="ni-lead">Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
      </section>
      <Link href={`/proto/night/${latest.slug}`} className="ni-feature">
        <span className="ni-mono">Latest · {latest.when}</span>
        <span className="ni-ft">{latest.title}</span>
        {latest.quote && <span className="ni-fq">“{latest.quote}”</span>}
        <span className="ni-mono ni-go">Read · {latest.readingMinutes} min →</span>
      </Link>
      <section id="index" className="ni-index" aria-label="Every entry">
        <nav className="ni-filter" aria-label="Filter by chapter">
          <Link href="/proto/night#index" aria-current={!c ? 'page' : undefined}>All {entries.length}</Link>
          {THEMES.map((t) => (
            <Link key={t.id} href={`/proto/night?c=${t.id}#index`} aria-current={c === t.id ? 'page' : undefined}>
              {t.name}
            </Link>
          ))}
        </nav>
        <ol role="list">
          {shown.map((e) => (
            <li key={e.slug}>
              <Link href={`/proto/night/${e.slug}`}>
                <span className="ni-d ni-mono">{e.date === '2023-09-18' ? 'archive' : e.date?.slice(0, 7)}</span>
                <span className="ni-t">{e.title}</span>
                <span className="ni-c ni-mono">{e.chapter.name}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <Banner current="night" />
    </main>
  );
}
