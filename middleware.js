import { NextResponse } from 'next/server';
import { getSessionFromCookies, sessionCookieName } from './lib/session';

const publicPaths = ['/', '/builder', '/api'];
const authPaths = ['/auth/sign-in', '/auth/sign-up'];

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const isPublic = publicPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const isAuthRoute = authPaths.some((p) => pathname.startsWith(p));

  if (isPublic || isAuthRoute) {
    return NextResponse.next();
  }

  const session = getSessionFromCookies(req.cookies);

  if (!session) {
    const redirectUrl = new URL('/', req.url);
    redirectUrl.searchParams.set('auth', 'required');
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
