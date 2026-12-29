/**
 * Finishes a drawn image to the house style (docs/design/cone/DESIGN.md 10):
 * snaps the model's off-white paper to pure white, then adds the
 * benstewart.ai watermark in the real font.
 *
 *   npm run finish-image -- raw.png public/images/posts/<slug>-1.jpg
 *   npm run finish-image -- raw.png out.jpg --corner top-left
 *
 * The mark goes bottom-right. If the drawing reaches that corner it moves to
 * the next clear white one; --corner forces a corner. Run it once per image,
 * on the raw file: a second run adds a second mark.
 *
 * Needs Playwright's Chromium (`npx playwright install chromium` once) and
 * network access for Google Fonts.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const CORNERS = ['bottom-right', 'bottom-left', 'top-right', 'top-left'];
const args = process.argv.slice(2);
const flag = args.indexOf('--corner');
const forced = flag === -1 ? undefined : args.splice(flag, 2)[1];
const [input, output] = args;
const types = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const type = types[path.extname(output ?? '').toLowerCase()];

if (!input || !type || (flag !== -1 && !CORNERS.includes(forced))) {
  console.error(`Usage: npm run finish-image -- <in> <out.png|out.jpg> [--corner ${CORNERS.join('|')}]`);
  process.exit(1);
}

const source = (await readFile(input)).toString('base64');
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const page = await browser.newPage();
  await page.setContent(
    '<link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600&display=block" rel="stylesheet">',
    { waitUntil: 'load' },
  );
  const result = await page.evaluate(
    async ({ source, type, corners, forced }) => {
      // Resolves to no faces if the stylesheet didn't load; never fall back to another font.
      if (!(await document.fonts.load('600 20px "Libre Franklin"')).length) throw new Error('Libre Franklin did not load');
      const blob = await (await fetch(`data:application/octet-stream;base64,${source}`)).blob();
      const image = await createImageBitmap(blob);
      const { width, height } = image;
      const canvas = Object.assign(document.createElement('canvas'), { width, height });
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(image, 0, 0);

      const pixels = ctx.getImageData(0, 0, width, height);
      const d = pixels.data;
      for (let i = 0; i < d.length; i += 4) {
        // Near-white and neutral is paper; the pale wash is warmer, so it stays.
        const low = Math.min(d[i], d[i + 1], d[i + 2]);
        const high = Math.max(d[i], d[i + 1], d[i + 2]);
        if (low >= 205 && high - low <= 12) d[i] = d[i + 1] = d[i + 2] = 255;
      }
      ctx.putImageData(pixels, 0, 0);

      const text = 'benstewart.ai';
      const size = Math.max(14, Math.round(width * 0.014));
      const inset = Math.round(width * 0.02);
      ctx.font = `600 ${size}px "Libre Franklin"`;
      const w = Math.ceil(ctx.measureText(text).width);
      const at = (corner) => ({
        x: corner.endsWith('right') ? width - inset - w : inset,
        y: corner.startsWith('bottom') ? height - inset - size : inset,
      });
      const clear = (corner) => {
        const { x, y } = at(corner);
        const pad = Math.round(size / 2);
        const box = ctx.getImageData(x - pad, y - pad, w + pad * 2, size + pad * 2).data;
        return box.every((v) => v >= 250);
      };
      const corner = forced ?? corners.find(clear);
      if (!corner) throw new Error('No clear white corner for the watermark. Redraw with more white space, or force one with --corner');
      const { x, y } = at(corner);
      ctx.fillStyle = '#63676C';
      ctx.textBaseline = 'top';
      ctx.fillText(text, x, y);
      return { corner, data: canvas.toDataURL(type, 0.88).split(',')[1] };
    },
    { source, type, corners: CORNERS, forced },
  );
  await writeFile(output, Buffer.from(result.data, 'base64'));
  console.log(`wrote ${output}, watermark ${result.corner}`);
} finally {
  await browser.close();
}
