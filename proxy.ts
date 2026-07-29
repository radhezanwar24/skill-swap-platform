import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const isAuthenticated = request.cookies.has("auth-token")

  const authRequiredPaths = [
    "/messenger",
    "/dashboard/profile",
    "/dashboard/settings",
  ]

  const publicPaths = [
    "/dashboard/jobs",
  ]

  const isPublicPath = publicPaths.some(path => 
    request.nextUrl.pathname.startsWith(path)
  )

  const isMessagePage = request.nextUrl.pathname === "/messenger/newMessagePage";

  if (isPublicPath || isMessagePage) {
    return NextResponse.next();
  }

  if (authRequiredPaths.some(path => request.nextUrl.pathname.startsWith(path)) && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/messenger/:path*",
    "/dashboard/:path*",
  ],
}
