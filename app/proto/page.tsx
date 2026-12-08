import Link from 'next/link';

const DIRS = [
  { id: 'plain', letter: 'A', name: 'Plain', line: 'One typeface, one red, a list of titles by year. Nothing else on the home page.' },
  { id: 'folio', letter: 'B', name: 'Folio', line: 'A book: a contents page by chapter, a page per chapter, serif type and notes in the margin.' },
  { id: 'colour', letter: 'C', name: 'Colour field', line: 'Each chapter owns a saturated colour. The colour is the navigation.' },
  { id: 'night', letter: 'D', name: 'Night desk', line: 'Dark, one electric lime, the latest entry up top and a filterable index. Breaks the light-only rule on purpose.' },
  { id: 'letter', letter: 'E', name: 'Latest first', line: 'The home page is the newest entry, like a letter. Keeps the mesas footer.' },
  { id: 'ink', letter: 'F', name: 'Folio in colour', line: 'Folio with a deep colour per chapter (chapter pages, drop caps, links) and a Notes section for posts from X.' },
  { id: 'glasgow/rose', letter: 'G', name: 'The rose (Glasgow)', line: 'Glasgow Style: white rooms, the black lattice, one rose on a long stem, tall lettering.' },
  { id: 'glasgow/cone', letter: 'H', name: 'The cone (Glasgow)', line: "The Duke's traffic cone: slate, white and cone orange, a cone sitting on your name." },
  { id: 'glasgow/close', letter: 'I', name: 'The wally close (Glasgow)', line: 'Tenement close tiles: bottle-green glaze, an oxblood frieze, brass nameplates for chapters.' },
  { id: 'glasgow/flourish', letter: 'J', name: 'Let Glasgow Flourish', line: "The bird, tree, bell, fish and ring from the city's arms as the five chapter marks." },
];

/** Index of the five design prototypes (noindex, not linked from the site). */
export default function ProtoIndex() {
  return (
    <main className="proto" style={{ background: '#fff', color: '#111', fontFamily: 'system-ui, sans-serif', padding: 'clamp(32px, 6vw, 80px) clamp(20px, 5vw, 56px)', maxWidth: 860, margin: '0 auto' }}>
      <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Design directions</h1>
      <p style={{ marginTop: 12, color: '#555', fontSize: 18 }}>Prototypes with the real entries. Each has a home page and every entry; use the pill bottom right to jump between them on the same page.</p>
      <ol role="list" style={{ marginTop: 40 }}>
        {DIRS.map((d) => (
          <li key={d.id} style={{ borderTop: '1px solid #ddd', padding: '20px 0' }}>
            <p style={{ fontSize: 24, fontWeight: 650 }}>
              {d.letter}. <Link href={`/proto/${d.id}`} style={{ textDecoration: 'underline', textUnderlineOffset: '0.2em' }}>{d.name}</Link>
            </p>
            <p style={{ color: '#555', marginTop: 4 }}>{d.line}</p>
            <p style={{ marginTop: 8, fontSize: 15 }}>
              <Link href={`/proto/${d.id}/the-invisible-manager`} style={{ textDecoration: 'underline' }}>A short entry</Link>
              {' · '}
              <Link href={`/proto/${d.id}/multi-agent-ai-strategy`} style={{ textDecoration: 'underline' }}>A long one with pictures</Link>
            </p>
          </li>
        ))}
      </ol>
    </main>
  );
}
