import { NextResponse, type NextRequest } from 'next/server';
import { CONE_FONTS, CONE_HEADERS } from '../options';

/** Picks H's header or headline font (cookies) and goes back. */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const back = q.get('back') ?? '/proto/glasgow/cone';
  const res = NextResponse.redirect(new URL(back.startsWith('/proto/glasgow/cone') ? back : '/proto/glasgow/cone', req.url));
  const h = q.get('h');
  const f = q.get('f');
  if (h && CONE_HEADERS.some((x) => x.id === h)) res.cookies.set('cone-h', h, { path: '/proto' });
  if (f && CONE_FONTS.some((x) => x.id === f)) res.cookies.set('cone-f', f, { path: '/proto' });
  return res;
}
