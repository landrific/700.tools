export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/link/:path*", "/fetch/:path*", "/admin/:path*", "/create", "/review/:path*", "/submit", "/invite/:path*", "/profile", "/plans", "/analytics","/mytools", "/edit/:path*" ]

}
