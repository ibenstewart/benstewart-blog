import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

/**
 * Security headers on every response (docs/design/cone/DESIGN.md 8). The CSP
 * keeps 'unsafe-inline' for scripts because Next's static pages carry inline
 * bootstrap scripts and a nonce would make every page dynamic. Everything
 * else is locked to this origin, plus the few third parties the site uses:
 * Vercel Analytics, YouTube (nocookie) on /speaking, X's image CDN for
 * embedded tweets, and the Vercel toolbar on preview deployments.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://vercel.live",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://pbs.twimg.com https://abs.twimg.com https://i.ytimg.com https://vercel.live https://vercel.com",
  "media-src 'self' https://video.twimg.com",
  "font-src 'self' data: https://vercel.live",
  "connect-src 'self' https://vitals.vercel-insights.com https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://www.youtube-nocookie.com https://vercel.live",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  // Dev needs eval for Fast Refresh, so the CSP is production only.
  ...(process.env.NODE_ENV === 'production' ? [{ key: 'Content-Security-Policy', value: csp }] : []),
];

const nextConfig: NextConfig = {
  pageExtensions: ['mdx', 'ts', 'tsx'],
  poweredByHeader: false,
  // `npm run check` builds into .next-check so it can run while `next dev`
  // (or the writing desk) is using .next; sharing one folder corrupts it.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Entry images go through next/image (app/components/PostImage.tsx): AVIF
  // first, WebP as the fallback, resized per screen. Originals rarely change
  // under the same name, so keep the optimised copies for a week.
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 604800,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Images, fonts and share cards don't change under the same name often; cache them for a day at the edge and a week stale.
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
  async redirects() {
    // Share cards moved from hand-made -og.jpg files to rendered -og.png
    // ones; old shares that still point at a .jpg get the new card.
    const oldShareCards = [
      'a-prompt-to-your-leadership-style',
      'leadership-as-a-service',
      'multi-agent-ai-strategy',
      'ralph-isnt-the-point',
      'the-truth-about-authentic-leadership',
      'what-level-does-this-task-deserve',
    ].map((slug) => ({
      source: `/images/posts/${slug}-og.jpg`,
      destination: `/images/posts/${slug}-og.png`,
      permanent: true,
    }));

    const staticRedirects = [
      {
        source: '/posts/thinking-engine',
        destination: '/posts/multi-agent-ai-strategy',
        permanent: true,
      },
      ...oldShareCards,
    ];

    if (!process.env.POSTGRES_URL) {
      return staticRedirects;
    }

    // Only load the database client when there's a database to ask.
    const { default: postgres } = await import('postgres');
    const sql = postgres(process.env.POSTGRES_URL, { ssl: 'allow' });
    const dbRedirects = await sql`
      SELECT source, destination, permanent
      FROM redirects;
    `;

    await sql.end({ timeout: 5 });
    return [
      ...staticRedirects,
      ...dbRedirects.map(({ source, destination, permanent }) => ({
        source,
        destination,
        permanent: !!permanent
      })),
    ];
  },
  // Note: Using the Rust compiler means we cannot use
  // rehype or remark plugins. If you need them, remove
  // the `experimental.mdxRs` flag.
  experimental: {
    mdxRs: { mdxType: 'gfm' }
  }
 };

const withMDX = createMDX({});

export default withMDX(nextConfig);
