export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/admin/:path*", "/create", "/review/:path*", "/submit", "/invite/:path*", "/profile", "/plans", "/analytics","/mytools", "/edit/:path*" ]

}