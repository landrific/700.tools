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

// Custom Middleware to handle any domain or subdomain
export function middleware(req: NextRequest) {
  const hostname = req.headers.get('host');

  // If you want to log or perform other actions with the hostname, you can do that here.
  console.log('Incoming request from:', hostname);

  // Rewrite all requests from any domain or subdomain to a specific page on 700.tools
  return NextResponse.rewrite(new URL('/contact', req.url)); // Replace '/specific-page' with the actual path on 700.tools

  // You can still allow the next-auth middleware to run for specific paths or domains
  // return NextResponse.next(); // Uncomment this if you want to allow normal processing for some domains
}
