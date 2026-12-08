import { Alegreya, Besley, Bodoni_Moda, Brygada_1918, EB_Garamond, Familjen_Grotesk, Literata, Newsreader, Piazzolla, Source_Serif_4, Spectral, Young_Serif, Zilla_Slab } from 'next/font/google';

/** Typeface options for F. Only the one in use downloads; the rest aren't preloaded. */
const newsreader = Newsreader({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-newsreader' });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-source', preload: false });
const literata = Literata({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-literata', preload: false });
const garamond = EB_Garamond({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--t-garamond', preload: false });
const spectral = Spectral({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--t-spectral', preload: false });
const familjen = Familjen_Grotesk({ subsets: ['latin'], weight: 'variable', variable: '--t-familjen', preload: false });

const besley = Besley({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--t-besley', preload: false });
const zilla = Zilla_Slab({ subsets: ['latin'], weight: ['400', '500', '700'], style: ['normal', 'italic'], variable: '--t-zilla', preload: false });
const piazzolla = Piazzolla({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-piazzolla', preload: false });
const alegreya = Alegreya({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--t-alegreya', preload: false });
const bodoni = Bodoni_Moda({ subsets: ['latin'], weight: 'variable', axes: ['opsz'], style: ['normal', 'italic'], variable: '--t-bodoni', preload: false });
const young = Young_Serif({ subsets: ['latin'], weight: '400', variable: '--t-young', preload: false });
const brygada = Brygada_1918({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--t-brygada', preload: false });

export const fontVars = [newsreader, sourceSerif, literata, garamond, spectral, familjen, besley, zilla, piazzolla, alegreya, bodoni, young, brygada].map((f) => f.variable).join(' ');

export type FontOption = { id: string; name: string; text: string; display: string; size: number; note: string; round: 1 | 2; tw?: number; tr?: string; wdth?: string };

export const FONTS: FontOption[] = [
  { id: 'newsreader', name: 'Newsreader', text: 'var(--t-newsreader)', display: 'var(--t-newsreader)', size: 21, round: 1, note: 'What F uses now. Made for news reading on screen; warm, a little old-fashioned, with real optical sizes so titles get sharper.' },
  { id: 'source', name: 'Source Serif 4', text: 'var(--t-source)', display: 'var(--t-source)', size: 20, round: 1, note: 'Crisper and more modern. Reads like a good technical book; the most neutral and the safest at small sizes.' },
  { id: 'literata', name: 'Literata', text: 'var(--t-literata)', display: 'var(--t-literata)', size: 20, round: 1, note: 'Built for Google Play Books, so it is made for long reading on phones. Sturdy, slightly bookish, very even.' },
  { id: 'garamond', name: 'EB Garamond', text: 'var(--t-garamond)', display: 'var(--t-garamond)', size: 22, round: 1, note: 'The most classical: a revival of a 16th-century face. Most elegant, least techy; small letters, so it needs a bigger size.' },
  { id: 'spectral', name: 'Spectral', text: 'var(--t-spectral)', display: 'var(--t-spectral)', size: 20, round: 1, note: 'Light, sharp and a bit literary; designed for screens. The most refined, and the one that feels most like a magazine.' },
  { id: 'pair', name: 'Familjen Grotesk + Source Serif 4', text: 'var(--t-source)', display: 'var(--t-familjen)', size: 20, round: 1, note: 'A sans for titles and labels with a serif for reading. Feels less like a book, more like a modern publication.' },
  { id: 'besley', name: 'Besley', text: 'var(--t-besley)', display: 'var(--t-besley)', size: 19, round: 2, tw: 700, tr: '-0.02em', note: 'A Clarendon: the chunky, confident Victorian poster serif, redrawn for screens. Bold titles with real weight; friendly in the text.' },
  { id: 'zilla', name: 'Zilla Slab', text: 'var(--t-zilla)', display: 'var(--t-zilla)', size: 20, round: 2, tw: 700, tr: '-0.015em', note: "Mozilla's slab serif. Square serifs, a bit mechanical, a bit typewriter; the most engineer-flavoured of the six." },
  { id: 'piazzolla', name: 'Piazzolla', text: 'var(--t-piazzolla)', display: 'var(--t-piazzolla)', size: 19, round: 2, tw: 750, tr: '-0.02em', note: 'Sharp, wedge-shaped serifs and a compact rhythm. Energetic and opinionated; looks cut rather than drawn.' },
  { id: 'alegreya', name: 'Alegreya', text: 'var(--t-alegreya)', display: 'var(--t-alegreya)', size: 21, round: 2, tw: 700, tr: '-0.01em', note: 'Calligraphic, with a pen-written rhythm. Lively and literary; the most human of the six.' },
  { id: 'bodoni', name: 'Bodoni Moda + Source Serif 4', text: 'var(--t-source)', display: 'var(--t-bodoni)', size: 20, round: 2, tw: 700, tr: '-0.02em', note: 'High-contrast fashion-magazine titles over a calm reading face. The most glamorous; titles only, as Bodoni tires the eye in paragraphs.' },
  { id: 'young', name: 'Young Serif + Brygada 1918', text: 'var(--t-brygada)', display: 'var(--t-young)', size: 20, round: 2, tw: 400, tr: '-0.02em', note: 'Heavy, soft, old-style titles (think 1970s book jackets) over a Polish 1918 revival for the text. Warm and distinctive.' },
];

export const fontById = (id?: string) => FONTS.find((f) => f.id === id) ?? FONTS[0];
