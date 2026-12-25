import { readFileSync } from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';

export type Dimensions = { width: number; height: number };

const cache = new Map<string, Dimensions | null>();

/**
 * The intrinsic size of an image under public/, read from its header at build
 * time so next/image can reserve its space and pick the right widths.
 * Returns null for remote URLs and for files that are missing or unreadable,
 * so callers can fall back to a plain <img>.
 */
export function getImageDimensions(src: string, publicDir = path.join(process.cwd(), 'public')): Dimensions | null {
  if (!src.startsWith('/') || src.startsWith('//')) return null;
  const key = `${publicDir}:${src}`;
  if (cache.has(key)) return cache.get(key)!;
  let dims: Dimensions | null = null;
  try {
    const file = path.join(publicDir, decodeURI(src.split(/[?#]/)[0]));
    if (file.startsWith(publicDir + path.sep)) {
      const { width, height } = imageSize(readFileSync(file));
      if (width && height) dims = { width, height };
    }
  } catch {
    // Missing or unreadable: the caller falls back to a plain <img>.
  }
  cache.set(key, dims);
  return dims;
}

/**
 * The `sizes` hint for an image in the entry column: the full viewport on a
 * phone (the mob breakpoint), otherwise at most `max` CSS pixels.
 */
export function columnSizes(max: number): string {
  return `(max-width: 760px) 100vw, ${max}px`;
}
