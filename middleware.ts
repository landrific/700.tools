export { default } from 'next-auth/middleware'



export const config = {
  matcher: ['/dashboard', '/admin:path*', '/app/:path*', '/other/:path*', '/help/:path*']
}
