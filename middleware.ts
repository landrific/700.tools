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

// Custom Middleware to handle specific domains and paths
export function middleware(req: NextRequest) {
  const hostname = req.headers.get('host') ?? '';
  const url = new URL(req.url);

  // Log incoming request domain for debugging
  console.log('Incoming request from:', hostname);

  // Handle requests specifically from ismail.700.tools
  if (hostname === 'ismail.700.tools') {
    // Rewrite all requests from ismail.700.tools to /contact on the same domain
    return NextResponse.rewrite(new URL('/contact', req.url));
  }

  // Check if the request path matches any of the specified paths
  const matchedPath = config.matcher.some(pattern => {
    const regex = new RegExp(`^${pattern.replace(/:[^/]+/g, '([^/]+)')}`);
    return regex.test(url.pathname);
  });

  if (matchedPath) {
    return NextResponse.next(); // Allow processing for matched paths
  }

  // Allow normal processing for all other requests
  return NextResponse.next();
}
