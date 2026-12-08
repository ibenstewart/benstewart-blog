import Link from 'next/link';
import { federo, franklin } from '../fonts';
import { Lattice } from '../Art';
import './rose.css';

/** G: The rose. Glasgow Style: white rooms, black lattice, one rose, tall lettering. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto g-rose ${federo.variable} ${franklin.variable}`}>
      <header className="g-top">
        <Link href="/proto/glasgow/rose" className="g-name"><Lattice n={3} cell={6} gap={3} /> Ben Stewart</Link>
        <nav aria-label="Main"><a href="/posts">Entries</a><a href="/speaking">Talks</a><a href="/bio">About</a></nav>
      </header>
      {children}
      <footer className="g-foot"><Lattice n={2} cell={6} gap={3} /> <span>Ben Stewart · Glasgow</span> <a href="/feed.xml">RSS</a> <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> <a href="mailto:ben@benstewart.ai">Email</a></footer>
    </div>
  );
}
