import Link from 'next/link';
import { byYear, protoEntries } from '../data';
import { Banner } from '../Banner';

export default async function PlainHome() {
  const entries = await protoEntries();
  return (
    <main className="pl-wrap">
      <p className="pl-intro">
        I run engineering teams working out AI in real time. <span>Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</span>
      </p>
      <div className="pl-index">
        {byYear(entries).map(([year, list]) => (
          <section key={year} className="pl-year">
            <h2>{year}</h2>
            <ol role="list">
              {list.map((e) => (
                <li key={e.slug}>
                  <Link href={`/proto/plain/${e.slug}`}>
                    <span className="pl-t">{e.title}</span>
                    <span className="pl-c">{e.chapter.name}</span>
                    <span className="pl-m">{e.readingMinutes} min</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <Banner current="plain" />
    </main>
  );
}
