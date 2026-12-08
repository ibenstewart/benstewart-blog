import { Antonio, Archivo_Narrow, Federo, Libre_Franklin, Marcellus } from 'next/font/google';

export const franklin = Libre_Franklin({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--g-text' });
export const federo = Federo({ subsets: ['latin'], weight: '400', variable: '--g-rose' });
export const antonio = Antonio({ subsets: ['latin'], weight: 'variable', variable: '--g-cone' });
export const narrow = Archivo_Narrow({ subsets: ['latin'], weight: 'variable', style: ['normal', 'italic'], variable: '--g-close' });
export const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--g-flourish' });
