import Link from 'next/link';
import { antonio, franklin } from '../fonts';
import { Cone } from '../Art';
import './cone.css';

/** H: The cone. Glasgow's habit of not taking the statue too seriously. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto g-cone ${antonio.variable} ${franklin.variable}`}>
      <header className="g-top">
        <Link href="/proto/glasgow/cone" className="g-name"><Cone size={22} tilt={-10} /> Ben Stewart</Link>
        <nav aria-label="Main"><a href="/posts">Entries</a><a href="/speaking">Talks</a><a href="/bio">About</a></nav>
      </header>
      {children}
      <footer className="g-foot">
        <div><Cone size={40} tilt={-12} /><p>Ben Stewart<br /><span>Glasgow</span></p></div>
        <p className="c-links"><a href="/feed.xml">RSS</a> <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> <a href="https://x.com/benstewart__">X</a> <a href="mailto:ben@benstewart.ai">Email</a></p>
      </footer>
    </div>
  );
}
