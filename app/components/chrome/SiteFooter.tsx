import Link from 'next/link';
import { Cone } from '../cone/Cone';

const LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: 'RSS', href: '/feed.xml' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-stewart-90944595/', external: true },
  { label: 'X', href: 'https://x.com/benstewart__', external: true },
  { label: 'GitHub', href: 'https://github.com/ibenstewart', external: true },
  { label: 'Email', href: 'mailto:ben@benstewart.ai' },
];

/** The footer: a cone, the name and the city, and the ways to follow along. */
export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <Link href="/" className="sign">
          <Cone tilt={-12} />
          <span>
            Ben Stewart
            <small>Glasgow</small>
          </span>
        </Link>
        <nav aria-label="Elsewhere">
          <ul role="list">
            {LINKS.map((l) => (
              <li key={l.label}>
                {l.external ? (
                  <a href={l.href} rel="me noopener noreferrer" target="_blank" className="quiet-link">{l.label}</a>
                ) : (
                  <a href={l.href} className="quiet-link">{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
