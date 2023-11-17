export { default } from 'next-auth/middleware'



export const config = {
  matcher: ['/admin:path*', '/try:path*'],

  pages: {
    signIn: "/signin",
}
}
