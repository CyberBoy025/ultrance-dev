import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow access to admin login page without authentication
  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    // Add pathname to headers for layout access
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set("x-pathname", pathname)

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  // Protect all other admin routes
  if (pathname.startsWith("/admin")) {
    const token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET 
    })

    // Check if user is authenticated and has ADMIN role
    if (!token || token.role !== "ADMIN") {
      const loginUrl = new URL("/admin/login", request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Add pathname to headers for layout access
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-pathname", pathname)

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
}

