import { getNotes } from '@/lib/notes';
import { TopNav, type NavLink } from './TopNav';
import { Wordmark } from './Wordmark';

/** Notes joins the nav once the X archive has been imported. */
export function navLinks(hasNotes: boolean): NavLink[] {
  return [
    { label: 'Entries', href: '/posts' },
    ...(hasNotes ? [{ label: 'Notes', href: '/notes' }] : []),
    { label: 'Talks', href: '/speaking' },
    { label: 'About', href: '/bio' },
  ];
}

/** The top bar: a small cone and the name (just the cone on the home page), then the nav. */
export function TopBar() {
  return (
    <header className="site-top">
      <div className="wrap">
        <Wordmark />
        <TopNav links={navLinks(getNotes().length > 0)} />
      </div>
    </header>
  );
}
