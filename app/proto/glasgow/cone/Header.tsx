import Link from 'next/link';
import { Cone } from '../Art';

const LINE = "I run engineering teams working out AI in real time. Field reports on what's working, what's breaking and what the data says, in plain English.";

/** The five header options for H. */
export function ConeHeader({ variant }: { variant: string }) {
  if (variant === 'apex') {
    return (
      <section className="c-hero c-apex">
        <div className="c-hero-in">
          <h1 aria-label="Ben Stewart">Ben Stew<span className="c-a"><Cone size={100} tilt={0} /></span>rt</h1>
          <p className="c-line">{LINE}</p>
          <WhyCone />
        </div>
      </section>
    );
  }
  if (variant === 'band') {
    return (
      <section className="c-hero c-band">
        <div className="c-hero-in">
          <h1>Ben Stewart</h1>
          <p className="c-line">{LINE}</p>
          <WhyCone />
        </div>
        <div className="c-stripes" aria-hidden="true" />
      </section>
    );
  }
  if (variant === 'quiet') {
    return (
      <section className="c-hero c-quiet">
        <div className="c-hero-in">
          <p className="c-qname"><Cone size={34} tilt={-10} /> Ben Stewart, Glasgow</p>
          <h1>I run engineering teams working out AI in real time.</h1>
          <p className="c-line">Field reports on what&apos;s working, what&apos;s breaking and what the data says, in plain English.</p>
          <WhyCone />
        </div>
      </section>
    );
  }
  if (variant === 'knocked') {
    return (
      <section className="c-hero c-knocked">
        <div className="c-hero-in">
          <h1 aria-label="Ben Stewart">Ben Stewart<span className="c-fallen"><Cone size={120} tilt={-78} /></span></h1>
          <p className="c-line">{LINE}</p>
          <WhyCone />
        </div>
      </section>
    );
  }
  return (
    <section className="c-hero">
      <div className="c-hero-in">
        <h1 aria-label="Ben Stewart"><span className="c-cone"><Cone size={110} tilt={-9} /></span>Ben<br />Stewart</h1>
        <p className="c-line">{LINE}</p>
        <WhyCone />
      </div>
    </section>
  );
}

function WhyCone() {
  return <p className="c-why"><Link href="/proto/glasgow/cone/bio#cone">Why the cone?</Link></p>;
}
