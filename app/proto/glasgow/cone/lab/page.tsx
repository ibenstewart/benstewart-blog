import { CONE_FONTS, CONE_HEADERS, coneSettings } from '../options';
import { ConeHeader } from '../Header';
import { GBanner } from '../../GBanner';

/** Every header option, then every headline face, each with a "Use this" that sets it for the whole prototype. */
export default async function ConeLab() {
  const { font, header } = await coneSettings();
  return (
    <main>
      <div className="l-wrap l-intro">
        <h1>Options</h1>
        <p>Five ways to do the header, then six headline faces. Pick one of each and the whole prototype switches, entries included. The picks stay until you change them.</p>
        <h2 className="l-h2">The header</h2>
      </div>
      {CONE_HEADERS.map((h, i) => (
        <section key={h.id} className="l-opt">
          <div className="l-cap">
            <strong>{i + 1}. {h.name}</strong>
            <span>{h.note}</span>
            <a className={h.id === header.id ? 'l-use is-on' : 'l-use'} href={`/proto/glasgow/cone/set?h=${h.id}&back=/proto/glasgow/cone`}>{h.id === header.id ? 'In use' : 'Use this'}</a>
          </div>
          <div className="l-frame"><ConeHeader variant={h.id} /></div>
        </section>
      ))}
      <div className="l-wrap">
        <h2 className="l-h2">Headline faces</h2>
        <div className="l-fonts">
          {CONE_FONTS.map((f) => (
            <section key={f.id} className="l-font">
              <header>
                <strong>{f.name}</strong>
                {f.note}{' '}
                <a className={f.id === font.id ? 'l-use is-on' : 'l-use'} href={`/proto/glasgow/cone/set?f=${f.id}&back=/proto/glasgow/cone/lab`}>{f.id === font.id ? 'In use' : 'Use this'}</a>
              </header>
              <p className="l-sample" style={{ fontFamily: f.v, fontWeight: f.w }}>
                <span className="n">Ben Stewart</span>
                <span className="t">What level does this task deserve?</span>
              </p>
            </section>
          ))}
        </div>
      </div>
      <GBanner current="cone" />
    </main>
  );
}
