'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The image inside a hero Figure. A client component because the server-side
 * MDX mapping cannot pass onError: if the image fails, the frame gets
 * `is-empty` and CSS hides the whole figure. The effect covers errors that
 * fired before hydration.
 */
export function HeroImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={failed ? 'frame is-empty' : 'frame'}>
      <img ref={ref} src={src} alt={alt} decoding="async" fetchPriority="high" onError={() => setFailed(true)} />
    </div>
  );
}
