import Link from 'next/link';
import { byChapter, protoEntries } from '../../data';
import { CHAPTER_SYMBOL, Symbol } from '../Art';
import { GBanner } from '../GBanner';

export default async function FlourishHome() {
  const entries = await protoEntries();
  const chapters = byChapter(entries);
  return (
    <main className="g-main">
      <section className="f-hero">
        <h1>I run engineering teams working out AI in real time.</h1>
        <p className="g-sub">Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
      </section>
      <nav className="f-row" aria-label="Chapters">
        {chapters.map(({ theme }) => (
          <a key={theme.id} href={`#${theme.id}`}>
            <Symbol kind={CHAPTER_SYMBOL[theme.id]} size={56} />
            <span>{theme.name}</span>
          </a>
        ))}
      </nav>
      {chapters.map(({ theme, entries: list }) => (
        <section key={theme.id} id={theme.id} className="f-chap">
          <h2><Symbol kind={CHAPTER_SYMBOL[theme.id]} size={34} /> {theme.name}</h2>
          <ol role="list">
            {list.map((e) => (
              <li key={e.slug}>
                <Link href={`/proto/glasgow/flourish/${e.slug}`}>
                  <span className="f-t">{e.title}</span>
                  {e.subtitle && <span className="f-s">{e.subtitle}</span>}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <GBanner current="flourish" />
    </main>
  );
}
