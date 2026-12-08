import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import './night.css';

const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--f-hk' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-jb' });

/** D: Night desk. Dark, one electric accent, a filterable index. Breaks the light-only rule on purpose. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`proto d-night ${hanken.variable} ${mono.variable}`}>
      <header className="ni-top">
        <Link href="/proto/night" className="ni-name">Ben Stewart</Link>
        <nav aria-label="Main">
          <Link href="/proto/night#index">Index</Link>
          <a href="/speaking">Talks</a>
          <a href="/bio">About</a>
        </nav>
      </header>
      {children}
      <footer className="ni-foot">
        <span>Glasgow · {new Date().getFullYear()}</span>
        <span><a href="/feed.xml">rss</a><a href="https://github.com/ibenstewart">github</a><a href="https://www.linkedin.com/in/ben-stewart-90944595/">linkedin</a><a href="mailto:ben@benstewart.ai">email</a></span>
      </footer>
    </div>
  );
}
