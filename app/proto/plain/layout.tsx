import { Archivo } from 'next/font/google';
import Link from 'next/link';
import './plain.css';

const archivo = Archivo({ subsets: ['latin'], weight: 'variable', axes: ['wdth'], style: ['normal', 'italic'], variable: '--f-archivo' });

/** A: Plain. One typeface, one colour, a list of titles. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto d-plain ${archivo.variable}`}>
      <header className="pl-top">
        <Link href="/proto/plain" className="pl-name">Ben Stewart</Link>
        <nav aria-label="Main">
          <Link href="/proto/plain">Writing</Link>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="pl-foot">
        <span>Ben Stewart, Glasgow</span>
        <span className="pl-links">
          <a href="/feed.xml">RSS</a>
          <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a>
          <a href="https://github.com/ibenstewart">GitHub</a>
          <a href="mailto:ben@benstewart.ai">Email</a>
        </span>
      </footer>
    </div>
  );
}
