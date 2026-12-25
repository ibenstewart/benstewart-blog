import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Antonio, Libre_Franklin } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { PersonJsonLd, WebsiteJsonLd } from './components/JsonLd';
import { SiteFooter } from './components/chrome/SiteFooter';
import { TopBar } from './components/chrome/TopBar';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/site';

// Two fonts and nothing else: Libre Franklin (variable) for everything you
// read, Antonio 700 for headlines and labels. Code uses the system mono.
const franklin = Libre_Franklin({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  variable: '--font-franklin',
});

const antonio = Antonio({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-antonio',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.benstewart.ai'),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  title: {
    default: SITE_TITLE,
    template: '%s | Ben Stewart',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'Ben Stewart',
    url: '/',
    images: [{ url: '/images/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@benstewart__',
  },
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${franklin.variable} ${antonio.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-[var(--gutter)] focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <WebsiteJsonLd />
        <PersonJsonLd />
        <div className="flex min-h-screen flex-col">
          <TopBar />
          <main id="main" className="page-grid flex-1 content-start">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
