// app/middleware.ts

import { NextResponse, NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host');
  const subdomain = hostname?.split('.')[0];

  if (subdomain) {
    const url = request.nextUrl.clone();
    url.pathname = `/${subdomain}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    '/link/:path*',
    '/fetch/:path*',
    '/admin/:path*',
    '/create',
    '/review/:path*',
    '/submit',
    '/invite/:path*',
    '/profile',
    '/plans',
    '/analytics',
    '/mytools',
    '/edit/:path*',
  ],
};
