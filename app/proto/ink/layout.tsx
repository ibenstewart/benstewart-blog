import { cookies } from 'next/headers';
import Link from 'next/link';
import './ink.css';

import { fontById, fontVars } from './fonts';

/** F: Folio in colour. Folio with a colour per chapter, plus short notes. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const font = fontById((await cookies()).get('ink-font')?.value);
  const type = { '--f-news': font.text, '--f-disp': font.display, '--f-size': `${font.size}px`, '--f-tw': font.tw ?? 500, '--f-tr': font.tr ?? '-0.02em', '--f-wdth': font.wdth ?? '100%' } as React.CSSProperties;
  return (
    <div className={`proto d-ink ${fontVars}`} style={type}>
      <header className="fo-top">
        <Link href="/proto/ink" className="fo-name">Ben Stewart</Link>
        <nav aria-label="Main">
          <Link href="/proto/ink#contents">Contents</Link>
          <Link href="/proto/ink/notes">Notes</Link>
          <Link href="/proto/ink/fonts">Type</Link>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="fo-foot">
        <p>Written in Glasgow by Ben Stewart.</p>
        <p><a href="/feed.xml">RSS</a> · <a href="https://x.com/benstewart__">X</a> · <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> · <a href="mailto:ben@benstewart.ai">Email</a></p>
      </footer>
    </div>
  );
}
