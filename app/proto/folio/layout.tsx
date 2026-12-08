import { Newsreader } from 'next/font/google';
import Link from 'next/link';
import './folio.css';

const news = Newsreader({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--f-news' });

/** B: Folio. A book: contents, chapters, margin notes. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto d-folio ${news.variable}`}>
      <header className="fo-top">
        <Link href="/proto/folio" className="fo-name">Ben Stewart</Link>
        <nav aria-label="Main">
          <Link href="/proto/folio#contents">Contents</Link>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="fo-foot">
        <p>Written in Glasgow by Ben Stewart.</p>
        <p><a href="/feed.xml">RSS</a> · <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> · <a href="mailto:ben@benstewart.ai">Email</a></p>
      </footer>
    </div>
  );
}
