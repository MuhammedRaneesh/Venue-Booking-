import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyServerSession } from "./lib/auth-server";
import {
  getRoleHome,
  isAuthPath,
  isProtectedPath,
  isPublicPath,
  isRoleAllowed,
} from "./lib/routes";

function buildAuthCookieHeader(request: NextRequest): string {
  const parts: string[] = [];
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (accessToken) parts.push(`accessToken=${accessToken}`);
  if (refreshToken) parts.push(`refreshToken=${refreshToken}`);
  return parts.join("; ");
}

function redirectToLogin(request: NextRequest, pathname: string, search: string) {
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Skip public routes immediately (no backend round-trip)
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;
  const hasAccessToken = Boolean(accessToken);
  const hasRefreshToken = Boolean(refreshToken);
  const cookieHeader = buildAuthCookieHeader(request);

  // 2. Auth routes (/login, /register, etc.)
  if (isAuthPath(pathname)) {
    // Let Google OAuth callback completion page finish its own /auth/me check
    if (
      pathname.startsWith("/google/success") ||
      pathname.startsWith("/auth/google/success")
    ) {
      return NextResponse.next();
    }

    if (hasAccessToken) {
      const auth = await verifyServerSession(cookieHeader);
      if (auth.status === "authenticated") {
        return NextResponse.redirect(
          new URL(getRoleHome(auth.user.role), request.url)
        );
      }
    }

    return NextResponse.next();
  }

  // 3. Leave unknown/non-protected routes alone (e.g. 404 pages)
  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  // 4. Protected routes: require at least one auth cookie
  if (!hasAccessToken && !hasRefreshToken) {
    return redirectToLogin(request, pathname, search);
  }

  // 5. Verify access token directly against backend GET /api/auth/me
  if (hasAccessToken) {
    const auth = await verifyServerSession(cookieHeader);

    if (auth.status === "authenticated") {
      const role = auth.user.role;

      // Redirect regular users from /owner/* (except /owner/onboarding) to onboarding
      if (
        role === "user" &&
        pathname.startsWith("/owner") &&
        !pathname.startsWith("/owner/onboarding")
      ) {
        return NextResponse.redirect(new URL("/owner/onboarding", request.url));
      }

      // Enforce strict role authorization
      if (!isRoleAllowed(pathname, role)) {
        return NextResponse.redirect(new URL(getRoleHome(role), request.url));
      }

      return NextResponse.next();
    }

    if (auth.status === "unauthenticated") {
      // If refreshToken exists, allow the page to load so client-side interceptor refreshes it
      if (hasRefreshToken) {
        return NextResponse.next();
      }

      // No refreshToken and invalid accessToken -> clear stale cookie and redirect to login
      const response = redirectToLogin(request, pathname, search);
      response.cookies.delete("accessToken");
      return response;
    }

    // Backend temporarily unreachable / timed out: let client-side ProtectedRoute handle it
    return NextResponse.next();
  }

  // 6. Access token missing but refreshToken exists:
  // Allow client-side ProtectedRoute + apiClient to silently refresh via /api/auth/refresh-token
  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, svgs, etc.)
     * - api routes (handled by proxy rewrite)
     */
    "/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|api/).*)",
  ],
};
