import Link from 'next/link';

const DIRS = [
  ['plain', 'A'],
  ['folio', 'B'],
  ['colour', 'C'],
  ['night', 'D'],
  ['letter', 'E'],
  ['ink', 'F'],
] as const;

/** A small pill on every prototype page for hopping between directions. */
export function Banner({ current, path = '' }: { current: string; path?: string }) {
  return (
    <nav className="x-banner" aria-label="Prototypes">
      <Link href="/proto">All prototypes</Link>
      {DIRS.map(([id, letter]) => (
        <Link key={id} href={`/proto/${id}${path}`} style={id === current ? { opacity: 1, textDecoration: 'underline' } : undefined}>
          {letter}
        </Link>
      ))}
    </nav>
  );
}
