'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cone } from '../cone/Cone';

/**
 * The cone and the name, linking home. On the home page the big heading
 * already says Ben Stewart, so the name folds away behind the cone and slides
 * out on hover or keyboard focus. It stays in the link's text either way, so
 * screen readers always hear "Ben Stewart".
 */
export function Wordmark() {
  const path = usePathname();
  const isHome = path === '/' || path.startsWith('/proto');
  return (
    <Link href="/" className="wordmark" data-folded={isHome ? '' : undefined}>
      <Cone tilt={-10} />
      <span className="wordmark-name">Ben Stewart</span>
    </Link>
  );
}
