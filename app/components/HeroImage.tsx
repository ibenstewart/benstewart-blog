'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Dimensions } from '../../lib/image-dimensions';

/**
 * The image inside a hero Figure. A client component because the server-side
 * MDX mapping cannot pass onError: if the image fails, the frame gets
 * `is-empty` and CSS hides the whole figure. The effect covers errors that
 * fired before hydration. With known dimensions it goes through next/image
 * (resized AVIF/WebP, preloaded as the page's largest image).
 */
export function HeroImage({ src, alt, dims }: { src: string; alt: string; dims: Dimensions | null }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={failed ? 'frame is-empty' : 'frame'}>
      {dims ? (
        <Image
          ref={ref}
          src={src}
          alt={alt}
          width={dims.width}
          height={dims.height}
          sizes="(max-width: 960px) 100vw, 960px"
          priority
          onError={() => setFailed(true)}
        />
      ) : (
        <img ref={ref} src={src} alt={alt} decoding="async" fetchPriority="high" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
