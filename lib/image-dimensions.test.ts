import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { columnSizes, getImageDimensions } from './image-dimensions';

// A PNG of the given size: signature, then an IHDR chunk carrying the width and height.
function png(width: number, height: number): Buffer {
  const ihdr = Buffer.alloc(25);
  ihdr.writeUInt32BE(13, 0);
  ihdr.write('IHDR', 4, 'ascii');
  ihdr.writeUInt32BE(width, 8);
  ihdr.writeUInt32BE(height, 12);
  ihdr.writeUInt8(8, 16);
  ihdr.writeUInt8(2, 17);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), ihdr]);
}

describe('getImageDimensions', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'img-dims-'));
  const dir = path.join(root, 'public');
  mkdirSync(path.join(dir, 'images'), { recursive: true });
  writeFileSync(path.join(dir, 'images', 'a.png'), png(3, 2));
  // A real image just outside public/, so the escape check is what stops it.
  writeFileSync(path.join(root, 'outside.png'), png(5, 5));

  it('reads the size of a local image', () => {
    expect(getImageDimensions('/images/a.png', dir)).toEqual({ width: 3, height: 2 });
  });

  it('returns null for remote, missing and escaping paths', () => {
    expect(getImageDimensions('https://example.com/a.png', dir)).toBeNull();
    expect(getImageDimensions('//example.com/a.png', dir)).toBeNull();
    expect(getImageDimensions('/images/missing.png', dir)).toBeNull();
    expect(getImageDimensions('/../outside.png', dir)).toBeNull();
  });
});

describe('columnSizes', () => {
  it('is the full viewport on a phone and the column above it', () => {
    expect(columnSizes(680)).toBe('(max-width: 760px) 100vw, 680px');
  });
});
