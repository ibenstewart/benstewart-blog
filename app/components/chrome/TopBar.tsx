import Link from 'next/link';
import { getNotes } from '@/lib/notes';
import { Cone } from '../cone/Cone';
import { TopNav, type NavLink } from './TopNav';

/** Notes joins the nav once the X archive has been imported. */
export function navLinks(hasNotes: boolean): NavLink[] {
  return [
    { label: 'Entries', href: '/posts' },
    ...(hasNotes ? [{ label: 'Notes', href: '/notes' }] : []),
    { label: 'Talks', href: '/speaking' },
    { label: 'About', href: '/bio' },
  ];
}

/** The top bar: a small cone and the name, then the nav. */
export function TopBar() {
  return (
    <header className="site-top">
      <div className="wrap">
        <Link href="/" className="wordmark">
          <Cone tilt={-10} />
          Ben Stewart
        </Link>
        <TopNav links={navLinks(getNotes().length > 0)} />
      </div>
    </header>
  );
}
