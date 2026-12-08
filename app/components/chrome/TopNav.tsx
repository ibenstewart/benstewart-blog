'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type NavLink = { label: string; href: string };

/** The link a path belongs to: an entry counts as Entries. */
export function currentHref(pathname: string): string | null {
  for (const href of ['/posts', '/notes', '/speaking', '/bio']) {
    if (pathname === href || pathname.startsWith(`${href}/`)) return href;
  }
  return null;
}

/** The top bar's links; the section you're in is underlined in orange and marked aria-current. */
export function TopNav({ links }: { links: NavLink[] }) {
  const current = currentHref(usePathname() ?? '/');
  return (
    <nav aria-label="Main" className="site-nav">
      <ul role="list">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} aria-current={l.href === current ? 'page' : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
