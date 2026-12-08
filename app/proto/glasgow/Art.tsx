/**
 * Original drawings for the Glasgow prototypes. Nothing traced or copied:
 * simple geometric shapes in the spirit of each theme.
 */

/** A rose in the Glasgow Style: concentric rings, two leaves, a long stem. */
export function Rose({ size = 120, rose = '#B8325E', leaf = '#3F7A4A', className }: { size?: number; rose?: string; leaf?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 180" width={size} height={size * 1.8} className={className} aria-hidden="true">
      <line x1="50" y1="88" x2="50" y2="180" stroke="#111" strokeWidth="2.5" />
      <path d="M50 120 C 30 112, 20 118, 14 130 C 28 134, 40 130, 50 120 Z" fill={leaf} />
      <path d="M50 140 C 70 132, 80 138, 86 150 C 72 154, 60 150, 50 140 Z" fill={leaf} />
      <circle cx="50" cy="48" r="40" fill={rose} />
      <circle cx="50" cy="48" r="29" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="50" cy="48" r="18" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M50 48 m-8 0 a8 8 0 1 1 8 8" fill="none" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}

/** The lattice: a small grid of black squares, the Mackintosh signature motif. */
export function Lattice({ n = 3, cell = 9, gap = 4, colour = '#111' }: { n?: number; cell?: number; gap?: number; colour?: string }) {
  const s = n * cell + (n - 1) * gap;
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={s} height={s} aria-hidden="true">
      {Array.from({ length: n * n }, (_, i) => (
        <rect key={i} x={(i % n) * (cell + gap)} y={Math.floor(i / n) * (cell + gap)} width={cell} height={cell} fill={colour} />
      ))}
    </svg>
  );
}

/** A traffic cone, slightly askew. */
export function Cone({ size = 120, tilt = -8, className }: { size?: number; tilt?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} className={className} aria-hidden="true" style={{ overflow: 'visible' }}>
      <g transform={`rotate(${tilt} 50 110)`}>
        <rect x="6" y="104" width="88" height="12" rx="3" fill="#1d1d1d" />
        <path d="M42 6 Q50 0 58 6 L84 104 H16 Z" fill="#FF5A1F" />
        <path d="M34.5 36 H65.5 L70.2 54 H29.8 Z" fill="#fff" />
        <path d="M26 68 H74 L78 84 H22 Z" fill="#fff" />
        <path d="M42 6 Q50 0 58 6 L60 14 H40 Z" fill="#E04A12" />
      </g>
    </svg>
  );
}

const sym = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** The five things on Glasgow's arms, drawn plainly: bird, tree, bell, fish, ring. */
export function Symbol({ kind, size = 44 }: { kind: string; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      {kind === 'tree' && (
        <g {...sym}>
          <path d="M24 44 V28 M24 34 L18 29 M24 31 L30 26" />
          <path d="M14 30 C7 30 6 21 12 18 C11 10 19 6 24 10 C29 6 37 10 36 18 C42 21 41 30 34 30 Z" />
        </g>
      )}
      {kind === 'bell' && (
        <g {...sym}>
          <path d="M14 34 C14 18 17 10 24 10 C31 10 34 18 34 34 Z" />
          <path d="M10 34 H38" />
          <circle cx="24" cy="39" r="2.5" />
          <path d="M24 10 V6" />
        </g>
      )}
      {kind === 'fish' && (
        <g {...sym}>
          <path d="M6 24 C14 12 30 12 36 24 C30 36 14 36 6 24 Z" />
          <path d="M36 24 L44 16 V32 Z" />
          <circle cx="14" cy="22" r="1.6" fill="currentColor" />
        </g>
      )}
      {kind === 'bird' && (
        <g {...sym}>
          <circle cx="31" cy="17" r="6" />
          <path d="M37 16 L43 18 L37 20" />
          <path d="M27 21 C16 20 9 26 8 34 C16 36 28 34 33 24" />
          <path d="M8 34 L3 40 M12 35 L9 41" />
          <path d="M18 34 V40 M24 33 V40" />
        </g>
      )}
      {kind === 'ring' && (
        <g {...sym}>
          <circle cx="24" cy="28" r="13" />
          <path d="M19 12 L24 6 L29 12 L24 16 Z" />
        </g>
      )}
    </svg>
  );
}

/** Which symbol stands for which chapter. */
export const CHAPTER_SYMBOL: Record<string, string> = { people: 'tree', words: 'bell', breaks: 'fish', ai: 'bird', self: 'ring' };

/**
 * The cone drawn as a capital A: a tight viewBox with no overflow, so CSS can
 * size it to exactly the cap height (1cap) and sit it on the baseline.
 */
export function ConeA({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 100" className={className} aria-hidden="true" preserveAspectRatio="none">
      <rect x="0" y="92" width="64" height="8" fill="#1d1d1d" />
      <path d="M27 2 Q32 -1 37 2 L56 92 H8 Z" fill="#FF5A1F" />
      <path d="M21.4 30 H42.6 L46 46 H18 Z" fill="#fff" />
      <path d="M15.5 58 H48.5 L51.6 72 H12.4 Z" fill="#fff" />
    </svg>
  );
}
