import { EB_Garamond, Familjen_Grotesk, Literata, Newsreader, Source_Serif_4, Spectral } from 'next/font/google';

/** Typeface options for F. Only the one in use downloads; the rest aren't preloaded. */
const newsreader = Newsreader({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-newsreader' });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-source', preload: false });
const literata = Literata({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-literata', preload: false });
const garamond = EB_Garamond({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--t-garamond', preload: false });
const spectral = Spectral({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--t-spectral', preload: false });
const familjen = Familjen_Grotesk({ subsets: ['latin'], weight: 'variable', variable: '--t-familjen', preload: false });

export const fontVars = [newsreader, sourceSerif, literata, garamond, spectral, familjen].map((f) => f.variable).join(' ');

export type FontOption = { id: string; name: string; text: string; display: string; size: number; note: string };

export const FONTS: FontOption[] = [
  { id: 'newsreader', name: 'Newsreader', text: 'var(--t-newsreader)', display: 'var(--t-newsreader)', size: 21, note: 'What F uses now. Made for news reading on screen; warm, a little old-fashioned, with real optical sizes so titles get sharper.' },
  { id: 'source', name: 'Source Serif 4', text: 'var(--t-source)', display: 'var(--t-source)', size: 20, note: 'Crisper and more modern. Reads like a good technical book; the most neutral and the safest at small sizes.' },
  { id: 'literata', name: 'Literata', text: 'var(--t-literata)', display: 'var(--t-literata)', size: 20, note: 'Built for Google Play Books, so it is made for long reading on phones. Sturdy, slightly bookish, very even.' },
  { id: 'garamond', name: 'EB Garamond', text: 'var(--t-garamond)', display: 'var(--t-garamond)', size: 22, note: 'The most classical: a revival of a 16th-century face. Most elegant, least techy; small letters, so it needs a bigger size.' },
  { id: 'spectral', name: 'Spectral', text: 'var(--t-spectral)', display: 'var(--t-spectral)', size: 20, note: 'Light, sharp and a bit literary; designed for screens. The most refined, and the one that feels most like a magazine.' },
  { id: 'pair', name: 'Familjen Grotesk + Source Serif 4', text: 'var(--t-source)', display: 'var(--t-familjen)', size: 20, note: 'A sans for titles and labels with a serif for reading. Feels less like a book, more like a modern publication.' },
];

export const fontById = (id?: string) => FONTS.find((f) => f.id === id) ?? FONTS[0];
