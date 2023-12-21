export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/admin/:path*", "/create", "/profile", "/analytics","/mytools", "/edit/:path*" ]

}