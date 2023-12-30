export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/admin/:path*", "/create", "/submit", "/invite/:path*", "/profile", "/plans", "/analytics","/mytools", "/edit/:path*" ]

}