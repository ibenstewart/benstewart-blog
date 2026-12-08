import { Antonio, Bebas_Neue, Big_Shoulders, League_Gothic, Oswald, Sofia_Sans_Extra_Condensed } from 'next/font/google';
import { cookies } from 'next/headers';

const antonio = Antonio({ subsets: ['latin'], weight: 'variable', variable: '--cf-antonio' });
const league = League_Gothic({ subsets: ['latin'], weight: '400', variable: '--cf-league', preload: false });
const bebas = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--cf-bebas', preload: false });
const shoulders = Big_Shoulders({ subsets: ['latin'], weight: 'variable', variable: '--cf-shoulders', preload: false });
const sofia = Sofia_Sans_Extra_Condensed({ subsets: ['latin'], weight: 'variable', variable: '--cf-sofia', preload: false });
const oswald = Oswald({ subsets: ['latin'], weight: 'variable', variable: '--cf-oswald', preload: false });

export const coneFontVars = [antonio, league, bebas, shoulders, sofia, oswald].map((f) => f.variable).join(' ');

/** Headline faces for H. `w` is the weight to set them in; `s` scales them to match Antonio's size. */
export const CONE_FONTS = [
  { id: 'antonio', cap: 0.86, name: 'Antonio', v: 'var(--cf-antonio)', w: 700, s: 1, note: 'What H uses now. Tall, tidy, a touch of 1970s signage.' },
  { id: 'league', cap: 0.74, name: 'League Gothic', v: 'var(--cf-league)', w: 400, s: 1.08, note: 'Classic American poster gothic. The tallest and tightest; feels like a newspaper headline.' },
  { id: 'bebas', cap: 0.7, name: 'Bebas Neue', v: 'var(--cf-bebas)', w: 400, s: 1.05, note: 'Capitals only, very clean. Familiar, which is its strength and its weakness.' },
  { id: 'shoulders', cap: 0.8, name: 'Big Shoulders', v: 'var(--cf-shoulders)', w: 800, s: 1, note: "Made for the city of Chicago's signage. Industrial and civic, with squared corners." },
  { id: 'sofia', cap: 0.66, name: 'Sofia Sans Extra Condensed', v: 'var(--cf-sofia)', w: 800, s: 1.08, note: 'Modern and sharp, softer curves. The most contemporary of the six.' },
  { id: 'oswald', cap: 0.81, name: 'Oswald', v: 'var(--cf-oswald)', w: 650, s: 0.92, note: 'Wider than the rest and sturdy. Less dramatic, easier to read in long titles.' },
] as const;

export const CONE_HEADERS = [
  { id: 'apex', name: 'The cone is the A', note: 'The A in Stewart is a cone. One line, white ground. The quietest way to do it, and you only notice it on the second look.' },
  { id: 'stack', name: 'On the name', note: 'The cone sits on the B, like it sits on the Duke. Slate ground, name stacked huge.' },
  { id: 'band', name: 'Cone orange', note: 'The whole header is cone orange, with the name in slate and the stripes as a rule underneath. The loudest.' },
  { id: 'quiet', name: 'Your line first', note: 'A small cone beside your name in the top bar; the header is your line about what you write. The most restrained.' },
  { id: 'knocked', name: 'Knocked over', note: 'White ground, name in slate, the cone has fallen over beside the T. A bit of slapstick.' },
] as const;

export type ConeFont = (typeof CONE_FONTS)[number];

export async function coneSettings() {
  const jar = await cookies();
  const font = CONE_FONTS.find((f) => f.id === jar.get('cone-f')?.value) ?? CONE_FONTS[0];
  const header = CONE_HEADERS.find((h) => h.id === jar.get('cone-h')?.value) ?? CONE_HEADERS[0];
  return { font, header };
}
