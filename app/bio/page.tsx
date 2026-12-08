import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';
import { ProfilePageJsonLd } from '@/app/components/JsonLd';
import { ShortBio } from '@/app/components/ShortBio';
import { Cone } from '@/app/components/cone/Cone';

const bioDescription = 'Ben Stewart, VP of Engineering at Skyscanner. Field reports on leading engineering teams through AI.';

export const metadata: Metadata = pageMetadata({
  title: 'About Ben Stewart, VP of Engineering at Skyscanner',
  description: bioDescription,
  path: '/bio',
  absolute: true,
});

type Waypoint = { year: number; title: string; org: string; note: string };

/** The route so far, oldest first. */
const ROUTE: Waypoint[] = [
  { year: 2006, title: 'Software Developer', org: 'Arnold Clark', note: 'Began career writing code. SQL, .NET, and a lot of learning.' },
  { year: 2008, title: 'Engineer', org: 'Glasgow Science Centre', note: 'SCIENCE!' },
  { year: 2010, title: 'Engineer', org: 'City Technologies', note: 'Built software and ran systems for large telephone and energy companies.' },
  { year: 2012, title: 'Team Lead', org: 'CityFM', note: 'Took on people responsibilities for the very first time.' },
  { year: 2014, title: 'Engineering Manager', org: 'CityFM', note: 'Took on more teams and made them faster.' },
  { year: 2016, title: 'Head of Software Engineering', org: 'CityFM', note: 'Ran teams in the UK, US and Malaysia for blue-chip clients including Asda, Marks & Spencer and Walmart.' },
  { year: 2019, title: 'Senior Engineering Manager', org: 'Skyscanner', note: 'Joined to build manager culture and teams across several countries.' },
  { year: 2020, title: 'Director of Engineering', org: 'Skyscanner', note: 'Scaled the organisation and how it delivered.' },
  { year: 2024, title: 'Senior Director', org: 'Skyscanner', note: 'Leading engineering across several product areas.' },
  { year: 2026, title: 'VP of Engineering', org: 'Skyscanner', note: 'Running a 250-engineer org through the AI transition.' },
];

export default async function BioPage() {
  const count = (await getAllPosts()).length;
  const facts: [string, string][] = [
    ['20', 'years in'],
    ['250', 'engineers'],
    [String(count), 'entries filed'],
    ['1', 'dog'],
  ];

  return (
    <div className="col-full">
      <ProfilePageJsonLd />
      <div className="wrap">
        <section className="bio-head">
          <div>
            <p className="label">About</p>
            <h1 className="display">Engineer turned leader.</h1>
            <p className="stand">I run engineering teams that are working out AI in real time, and I write about it here while it&apos;s still messy.</p>
          </div>
          <div className="bio-photo">
            <img src="/images/ben-stewart.jpg" alt="Ben Stewart" width={280} height={350} fetchPriority="high" />
            <span className="hat" aria-hidden="true"><Cone tilt={8} /></span>
          </div>
        </section>

        <dl className="bio-facts">
          {facts.map(([n, what]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>

        <section className="bio-sec" aria-labelledby="hello">
          <h2 id="hello" className="display">Hello</h2>
          <div className="bio-prose prose-text">
            <p>At home I have a wife, a daughter and a dog that I met in that exact order. I build things and help teams build better.</p>
            <p>Currently at Skyscanner, working on how technology, product, and people come together to make travel simpler.</p>
          </div>
        </section>

        <section className="bio-sec" id="cone" aria-labelledby="cone-title">
          <h2 id="cone-title" className="display">Why the cone</h2>
          <div className="bio-prose bio-why prose-text">
            <p>Outside the Gallery of Modern Art in Glasgow there&apos;s a statue of the Duke of Wellington on his horse. Since at least the 1980s, someone has put a traffic cone on his head. The council takes it off; by morning there&apos;s another one.</p>
            <p>In 2013 the council planned to double the height of the plinth to stop it. Over 10,000 people signed a petition against the plan, and the plan was dropped. The cone stayed.</p>
            <p>I like it because it&apos;s how good teams treat authority. Nobody is too important to be laughed at, and respect you have to protect with a taller plinth isn&apos;t worth much. If your team can&apos;t put a cone on your head now and again, something&apos;s wrong.</p>
            <p className="bio-src">
              Sources:{' '}
              <a href="https://en.wikipedia.org/wiki/Equestrian_statue_of_the_Duke_of_Wellington,_Glasgow" rel="noopener noreferrer" target="_blank">Wikipedia</a>,{' '}
              <a href="https://www.csmonitor.com/World/Global-News/2013/1117/Glasgow-citizens-stop-city-from-taking-traffic-cone-off-statue-s-head" rel="noopener noreferrer" target="_blank">Christian Science Monitor, 2013</a>.
            </p>
          </div>
        </section>

        <section className="bio-sec" aria-labelledby="route-title">
          <h2 id="route-title" className="display">The route so far</h2>
          <ol role="list" className="route">
            {[...ROUTE].reverse().map((w) => (
              <li key={`${w.year}-${w.title}`}>
                <span className="y">{w.year}</span>
                <div>
                  <strong>{w.title}, {w.org}</strong>
                  <span>{w.note}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bio-sec" aria-labelledby="short-title">
          <h2 id="short-title" className="display">Short bio</h2>
          <ShortBio>
            <Link href="/speaking" className="btn">Talks and podcasts</Link>
            <a href="mailto:ben@benstewart.ai" className="btn">Email me</a>
          </ShortBio>
        </section>
      </div>
    </div>
  );
}
