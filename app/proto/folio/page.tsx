import Link from 'next/link';
import { byChapter, protoEntries } from '../data';
import { Banner } from '../Banner';

export default async function FolioHome() {
  const entries = await protoEntries();
  const latest = entries[0];
  return (
    <main className="fo-wrap">
      <section className="fo-title">
        <h1>Leading engineering teams through AI</h1>
        <p>I run engineering teams working out AI in real time. Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
        <p className="fo-latest">
          Newest: <Link href={`/proto/folio/${latest.slug}`}>{latest.title}</Link>
        </p>
      </section>
      <section id="contents" className="fo-contents" aria-labelledby="c-h">
        <h2 id="c-h" className="fo-sc">Contents</h2>
        {byChapter(entries).map(({ theme, entries: list }) => (
          <div key={theme.id} className="fo-chap">
            <h3><Link href={`/proto/folio/chapter/${theme.id}`}>{theme.name}</Link></h3>
            <ol role="list">
              {list.map((e) => (
                <li key={e.slug}>
                  <Link href={`/proto/folio/${e.slug}`}>
                    <span className="fo-t">{e.title}</span>
                    <span className="fo-dots" aria-hidden="true" />
                    <span className="fo-m">{e.readingMinutes} min</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
        <p className="fo-all">Prefer it by date? <Link href="/posts">Every entry, newest first</Link>.</p>
      </section>
      <Banner current="folio" />
    </main>
  );
}
