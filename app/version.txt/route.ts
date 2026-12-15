/**
 * The commit this deploy was built from, so the post-deploy check
 * (scripts/verify-deploy.mjs) can tell when a push has gone live.
 * Static: resolved once at build time.
 */
export const dynamic = 'force-static';

export function GET() {
  return new Response(`${process.env.VERCEL_GIT_COMMIT_SHA ?? 'local'}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
