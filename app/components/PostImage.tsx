import Image from 'next/image';
import type { CSSProperties } from 'react';
import { columnSizes, getImageDimensions } from '../../lib/image-dimensions';

type PostImageProps = {
  src: string;
  alt: string;
  /** The widest it is ever shown, in CSS pixels; decides which sizes get served. */
  maxWidth: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * An image in an entry. Local images go through next/image, which serves
 * AVIF or WebP resized for the reader's screen instead of the original file
 * (a 2.8 MB PNG hero becomes ~150 KB). Anything we can't measure, such as a
 * remote URL, stays a plain lazy <img>.
 */
export function PostImage({ src, alt, maxWidth, className, style }: PostImageProps) {
  const dims = getImageDimensions(src);
  if (!dims) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} style={style} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={dims.width}
      height={dims.height}
      sizes={columnSizes(Math.min(maxWidth, dims.width))}
      className={className}
      style={style}
    />
  );
}
