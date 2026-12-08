import { Funnel_Display, Funnel_Sans } from 'next/font/google';
import Link from 'next/link';
import './colour.css';

const display = Funnel_Display({ subsets: ['latin'], weight: 'variable', variable: '--f-fd' });
const sans = Funnel_Sans({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--f-fs' });

/** C: Colour field. Each chapter owns a colour; the colour is the navigation. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto d-colour ${display.variable} ${sans.variable}`}>
      <header className="co-top">
        <Link href="/proto/colour" className="co-name">Ben Stewart</Link>
        <nav aria-label="Main">
          <a href="/posts">All entries</a>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="co-foot">
        <span>Ben Stewart · Glasgow</span>
        <span><a href="/feed.xml">RSS</a> <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> <a href="mailto:ben@benstewart.ai">Email</a></span>
      </footer>
    </div>
  );
}
