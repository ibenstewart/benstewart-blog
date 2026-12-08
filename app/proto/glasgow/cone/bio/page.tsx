import Link from 'next/link';
import { protoEntries } from '../../../data';
import { Cone } from '../../Art';
import { GBanner } from '../../GBanner';

/** Copied from app/bio/page.tsx for the prototype (oldest first). */
const ROUTE = [
  [2006, 'Software Developer', 'Arnold Clark', 'Began career writing code. SQL, .NET, and a lot of learning.'],
  [2008, 'Engineer', 'Glasgow Science Centre', 'SCIENCE!'],
  [2010, 'Engineer', 'City Technologies', 'Built software and ran systems for large telephone and energy companies.'],
  [2012, 'Team Lead', 'CityFM', 'Took on people responsibilities for the very first time.'],
  [2014, 'Engineering Manager', 'CityFM', 'Took on more teams and made them faster.'],
  [2016, 'Head of Software Engineering', 'CityFM', 'Ran teams in the UK, US and Malaysia for blue-chip clients including Asda, Marks & Spencer and Walmart.'],
  [2019, 'Senior Engineering Manager', 'Skyscanner', 'Joined to build manager culture and teams across several countries.'],
  [2020, 'Director of Engineering', 'Skyscanner', 'Scaled the organisation and how it delivered.'],
  [2024, 'Senior Director', 'Skyscanner', 'Leading engineering across several product areas.'],
  [2026, 'VP of Engineering', 'Skyscanner', 'Running a 250-engineer org through the AI transition.'],
] as const;

const SHORT_BIO =
  "Ben Stewart is VP of Engineering at Skyscanner, based in Glasgow. He writes field reports at benstewart.ai about leading engineering teams through AI: what's working, what's breaking and what the data says, in plain English. He started his career writing SQL in 2006.";

export default async function ConeBio() {
  const count = (await protoEntries()).length;
  return (
    <main className="g-main">
      <section className="b-head">
        <div>
          <p className="g-kick">About</p>
          <h1>Engineer turned leader.</h1>
          <p className="b-stand">I run engineering teams that are working out AI in real time, and I write about it here while it&apos;s still messy.</p>
        </div>
        <div className="b-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ben-stewart.jpg" alt="Ben Stewart" />
          <span className="b-hat" aria-hidden="true"><Cone size={86} tilt={8} /></span>
        </div>
      </section>
      <div className="b-facts">
        <div><b>20</b><span>years in</span></div>
        <div><b>250</b><span>engineers</span></div>
        <div><b>{count}</b><span>entries filed</span></div>
        <div><b>1</b><span>dog</span></div>
      </div>
      <section className="b-sec">
        <h2>Hello</h2>
        <div className="b-prose">
          <p>At home I have a wife, a daughter and a dog that I met in that exact order. I build things and help teams build better.</p>
          <p>Currently at Skyscanner, working on how technology, product, and people come together to make travel simpler.</p>
        </div>
      </section>
      <section className="b-sec" id="cone">
        <h2>Why the cone</h2>
        <div className="b-prose b-cone">
          <p>Outside the Gallery of Modern Art in Glasgow there&apos;s a statue of the Duke of Wellington on his horse. Since at least the 1980s, someone has put a traffic cone on his head. The council takes it off; by morning there&apos;s another one.</p>
          <p>In 2013 the council planned to double the height of the plinth to stop it. Over 10,000 people signed a petition against the plan, and the plan was dropped. The cone stayed.</p>
          <p>I like it because it&apos;s how good teams treat authority. Nobody is too important to be laughed at, and respect you have to protect with a taller plinth isn&apos;t worth much. If your team can&apos;t put a cone on your head now and again, something&apos;s wrong.</p>
          <p className="b-src">Sources: <a href="https://en.wikipedia.org/wiki/Equestrian_statue_of_the_Duke_of_Wellington,_Glasgow">Wikipedia</a>, <a href="https://csmonitor.com/World/Global-News/2013/1117/Glasgow-citizens-stop-city-from-taking-traffic-cone-off-statue-s-head">Christian Science Monitor, 2013</a>.</p>
        </div>
      </section>
      <section className="b-sec">
        <h2>The route so far</h2>
        <ol role="list" className="b-route">
          {[...ROUTE].reverse().map(([year, title, org, note]) => (
            <li key={`${year}-${title}`}>
              <time>{year}</time>
              <div><strong>{title}, {org}</strong><span>{note}</span></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="b-sec">
        <h2>Short bio</h2>
        <div>
          <p className="b-short">{SHORT_BIO}</p>
          <p className="b-btns">
            <a href="/images/ben-stewart.jpg" download>Download photo</a>
            <a href="/speaking">Talks and podcasts</a>
            <a href="mailto:ben@benstewart.ai">Email me</a>
          </p>
        </div>
      </section>
      <p className="b-src" style={{ marginTop: 48 }}><Link href="/proto/glasgow/cone">Back to the entries</Link></p>
      <GBanner current="cone" />
    </main>
  );
}
