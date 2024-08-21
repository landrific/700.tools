// middleware.ts
import { NextResponse, NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';

  // Extract the subdomain (assumes `localhost` is part of the development environment and handled separately)
  const subdomainMatch = hostname.match(/^([^.]+)\./);

  if (subdomainMatch) {
    const subdomain = subdomainMatch[1];

    // Rewrite the URL to `/subdomain` on `700.tools`
    url.hostname = '700.tools';
    url.pathname = `/${subdomain}${url.pathname}`;

    return NextResponse.rewrite(url);
  }

  // Proceed as normal if no subdomain is found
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
