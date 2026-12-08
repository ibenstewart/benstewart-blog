import { NextResponse, type NextRequest } from 'next/server';
import { FONTS } from '../../fonts';

/** Sets the typeface for F (a cookie) and goes back to where you were. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const back = req.nextUrl.searchParams.get('back') ?? '/proto/ink';
  const res = NextResponse.redirect(new URL(back.startsWith('/proto/ink') ? back : '/proto/ink', req.url));
  if (FONTS.some((f) => f.id === id)) res.cookies.set('ink-font', id, { path: '/proto' });
  return res;
}
