import Link from 'next/link';
import { cookies } from 'next/headers';
import { FONTS } from '../fonts';
import { Banner } from '../../Banner';

/** One entry's opening set in each typeface, side by side. */
export default async function InkFonts() {
  const current = (await cookies()).get('ink-font')?.value ?? 'newsreader';
  return (
    <main className="fo-wrap">
      <section className="fo-title">
        <p className="fo-sc">Type</p>
        <h1>Six typefaces</h1>
        <p>The same opening in each. Pick one to read the whole prototype in it; it stays until you pick another.</p>
      </section>
      <div className="in-specs">
        {FONTS.map((f) => (
          <section key={f.id} className="in-spec" style={{ '--tt': f.text, '--td': f.display, '--ts': `${f.size}px`, '--c': '#1D4ED8' } as React.CSSProperties}>
            <header>
              <h2>{f.name}</h2>
              <p>{f.note}</p>
              <a className={f.id === current ? 'in-pick is-on' : 'in-pick'} href={`/proto/ink/font/${f.id}?back=/proto/ink/the-invisible-manager`}>
                {f.id === current ? 'In use · read an entry' : 'Use this · read an entry'}
              </a>
            </header>
            <div className="in-sample">
              <p className="s-sc">Leading people</p>
              <p className="s-title">The Invisible Manager</p>
              <p className="s-sub">Why the best managers make no visible impact</p>
              <p className="s-body s-first">Here&apos;s a counterintuitive idea: the most successful development managers are invisible.</p>
              <p className="s-body">Not absent. Not disengaged. Invisible. The organisation barely notices them because everything just... works. The team ships. People grow. Problems get solved without escalation.</p>
              <p className="s-key">Your job as a manager is not to be the best engineer in the room.</p>
            </div>
          </section>
        ))}
      </div>
      <p className="fo-all"><Link href="/proto/ink">Back to the contents</Link></p>
      <Banner current="ink" path="/fonts" />
    </main>
  );
}
