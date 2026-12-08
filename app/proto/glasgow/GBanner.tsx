import Link from 'next/link';

const DIRS = [
  ['rose', 'G'],
  ['cone', 'H'],
  ['close', 'I'],
  ['flourish', 'J'],
] as const;

/** Hop between the four Glasgow prototypes on the same page. */
export function GBanner({ current, path = '' }: { current: string; path?: string }) {
  return (
    <nav className="x-banner" aria-label="Glasgow prototypes">
      <Link href="/proto">All prototypes</Link>
      {DIRS.map(([id, letter]) => (
        <Link key={id} href={`/proto/glasgow/${id}${path}`} style={id === current ? { opacity: 1, textDecoration: 'underline' } : undefined}>
          {letter}
        </Link>
      ))}
    </nav>
  );
}
