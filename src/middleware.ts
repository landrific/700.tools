export { default } from "next-auth/middleware"

export const config = { 

  matcher: ["/admin/:path*", "/create","/invite/create", "/profile", "/plans", "/analytics","/mytools", "/edit/:path*" ]

}