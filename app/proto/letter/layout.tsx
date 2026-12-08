import { Instrument_Sans } from 'next/font/google';
import Link from 'next/link';
import './letter.css';

const inst = Instrument_Sans({ subsets: ['latin'], weight: 'variable', axes: ['wdth'], style: ['normal', 'italic'], variable: '--f-in' });

/** E: Latest first. The home page is the newest entry; everything else is one click away. Keeps the mesas. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto d-letter ${inst.variable}`}>
      <header className="le-top">
        <Link href="/proto/letter" className="le-name">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ben-stewart.jpg" alt="" width={36} height={36} />
          Ben Stewart
        </Link>
        <nav aria-label="Main">
          <Link href="/proto/letter#archive">Archive</Link>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="le-foot">
        <div className="le-foot-in">
          <p className="le-foot-name">Ben Stewart</p>
          <p>Field reports from Glasgow on leading engineering teams through AI.</p>
          <p className="le-foot-links">
            <a href="/feed.xml">RSS</a>
            <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a>
            <a href="https://github.com/ibenstewart">GitHub</a>
            <a href="mailto:ben@benstewart.ai">Email</a>
          </p>
          <p className="le-credit">Illustration by <a href="https://x.com/uixhassan">@uixhassan</a></p>
        </div>
      </footer>
    </div>
  );
}
