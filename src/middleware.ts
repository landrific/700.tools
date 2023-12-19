export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/admin", "/create", "/profile", "/plans", "/analytics","/mytools", "/edit/:path*" ]

}