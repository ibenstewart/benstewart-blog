import Link from 'next/link';
import { byChapter, protoEntries } from '../data';
import { Banner } from '../Banner';
import { loadNotes } from '../notes';
import { inkVars } from './palette';

export default async function FolioHome() {
  const entries = await protoEntries();
  const latest = entries[0];
  const { notes, standIn } = await loadNotes();
  return (
    <main className="fo-wrap">
      <section className="fo-title">
        <h1>Leading engineering teams through AI</h1>
        <p>I run engineering teams working out AI in real time. Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
        <p className="fo-latest">
          Newest: <Link href={`/proto/ink/${latest.slug}`}>{latest.title}</Link>
        </p>
      </section>
      <section id="contents" className="fo-contents" aria-labelledby="c-h">
        <h2 id="c-h" className="fo-sc">Contents</h2>
        {byChapter(entries).map(({ theme, entries: list }) => (
          <div key={theme.id} className="fo-chap" style={inkVars(theme.id)}>
            <h3><Link href={`/proto/ink/chapter/${theme.id}`}>{theme.name}</Link></h3>
            <ol role="list">
              {list.map((e) => (
                <li key={e.slug}>
                  <Link href={`/proto/ink/${e.slug}`}>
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
      <section className="in-lately" aria-labelledby="n-h">
        <h2 id="n-h" className="fo-sc">Short notes</h2>
        {standIn && <p className="in-standin">Stand-ins until your X archive is added: lines from your entries.</p>}
        <ol role="list">
          {notes.slice(0, 3).map((n) => (
            <li key={n.id}>{n.text}</li>
          ))}
        </ol>
        <p className="fo-all"><Link href="/proto/ink/notes">All notes</Link></p>
      </section>
      <Banner current="ink" />
    </main>
  );
}
