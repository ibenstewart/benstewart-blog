import Link from 'next/link';
import { franklin, marcellus } from '../fonts';
import { Symbol } from '../Art';
import './flourish.css';

/** J: Let Glasgow Flourish. The bird, tree, bell, fish and ring as the chapter marks. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto g-flourish ${marcellus.variable} ${franklin.variable}`}>
      <header className="g-top">
        <Link href="/proto/glasgow/flourish" className="g-name">Ben Stewart</Link>
        <nav aria-label="Main"><a href="/posts">Entries</a><a href="/speaking">Talks</a><a href="/bio">About</a></nav>
      </header>
      {children}
      <footer className="g-foot">
        <p className="f-syms" aria-hidden="true">{['bird', 'tree', 'bell', 'fish', 'ring'].map((k) => <Symbol key={k} kind={k} size={26} />)}</p>
        <p>Ben Stewart · Glasgow · <a href="/feed.xml">RSS</a> · <a href="https://www.linkedin.com/in/ben-stewart-90944595/">LinkedIn</a> · <a href="mailto:ben@benstewart.ai">Email</a></p>
      </footer>
    </div>
  );
}
