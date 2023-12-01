export { default } from 'next-auth/middleware'



export const config = {
  matcher: ['/admin:path*', '/tools:path*', '/create'],

  pages: {
    signIn: "/signin",
}
}
