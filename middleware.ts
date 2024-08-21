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
