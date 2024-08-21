import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Middleware for next-auth
export { default } from 'next-auth/middleware';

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

// app/middleware.ts


export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host');
  const subdomain = hostname?.split('.')[0];

  // Check if the subdomain is 'ismail'
  if (subdomain === 'ismail') {
    // Redirect to the /contact page
    const url = request.nextUrl.clone();
    url.pathname = '/contact';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}
