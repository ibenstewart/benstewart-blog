/**
 * The traffic cone, drawn for this site (docs/design/cone/DESIGN.md 4).
 * Glasgow has kept one on the Duke of Wellington's head outside GoMA since
 * the 1980s; /bio#cone explains it. Decorative everywhere it appears.
 */
export function Cone({ tilt = -8, className }: { tilt?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true" focusable="false" style={{ overflow: 'visible' }}>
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

/**
 * The cone drawn as a capital A, for the name on the home page. It stretches
 * to the box CSS gives it (`.cone-a`: cap height, 64:100), so it lines up
 * with the letters either side.
 */
export function ConeA({ className = 'cone-a' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 100" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <rect x="0" y="92" width="64" height="8" fill="#1d1d1d" />
      <path d="M27 2 Q32 -1 37 2 L56 92 H8 Z" fill="#FF5A1F" />
      <path d="M21.4 30 H42.6 L46 46 H18 Z" fill="#fff" />
      <path d="M15.5 58 H48.5 L51.6 72 H12.4 Z" fill="#fff" />
    </svg>
  );
}
