import Link from 'next/link';
import { franklin, narrow } from '../fonts';
import './close.css';

/** I: The wally close. Glazed tenement-stair tiles as the frame for the writing. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto g-close ${narrow.variable} ${franklin.variable}`}>
      <header className="g-top">
        <div className="g-top-in">
          <Link href="/proto/glasgow/close" className="g-name">Ben Stewart</Link>
          <nav aria-label="Main"><a href="/posts">Entries</a><a href="/speaking">Talks</a><a href="/bio">About</a></nav>
        </div>
        <div className="k-frieze" aria-hidden="true" />
        <div className="k-tiles" aria-hidden="true" />
      </header>
      {children}
      <footer className="g-foot">
        <div className="k-frieze" aria-hidden="true" />
        <div className="k-tiles k-tall" aria-hidden="true">
          <div className="g-foot-in"><span className="k-plate">Ben Stewart · Glasgow</span>
            <span className="k-fl"><a href="/feed.xml">RSS</a> <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> <a href="mailto:ben@benstewart.ai">Email</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
