export type UserRole = "user" | "venue_owner" | "admin";

/**
 * Public routes accessible to everyone without authentication.
 */
export const PUBLIC_ROUTES: readonly string[] = [
  "/",
  "/venues",
  "/how-it-works",
  "/list-space",
];

/**
 * Authentication routes for visitors not yet logged in.
 * Authenticated users visiting these will be redirected to their role's home.
 */
export const AUTH_ROUTES: readonly string[] = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-otp",
  "/verify-forgot-otp",
  "/google/success",
  "/auth/google/success",
];

/**
 * Routes that require authentication and are accessible by any logged-in role
 * (user, venue_owner, admin).
 */
export const PROTECTED_USER_ROUTES: readonly string[] = [
  "/booking",
  "/profile",
  "/wishlist",
  "/notifications",
];

/**
 * Strict role-specific route prefixes.
 */
export const ROLE_ROUTE_PREFIXES: Record<UserRole, readonly string[]> = {
  admin: ["/admin"],
  venue_owner: ["/owner"],
  user: ["/booking", "/profile", "/wishlist", "/notifications"],
};

/**
 * Returns the default home destination for a given user role.
 */
export function getRoleHome(role?: UserRole | string | null): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "venue_owner":
      return "/owner";
    case "user":
    default:
      return "/";
  }
}

/**
 * Validates whether a redirect URL is safe to prevent open-redirect vulnerabilities.
 * A safe URL must start with a single "/" and never with "//" or "/\".
 */
export function isSafeRedirect(url?: string | null): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith("/")) return false;
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return false;
  // Disallow javascript: or protocol schemes embedded
  if (/^[\w+.-]+:/i.test(trimmed)) return false;
  return true;
}

/**
 * Sanitizes and returns a safe redirect destination, or falls back to default.
 */
export function getSafeRedirect(
  redirectParam: string | null | undefined,
  fallback: string = "/"
): string {
  if (redirectParam && isSafeRedirect(redirectParam)) {
    return redirectParam;
  }
  return fallback;
}

/**
 * Checks if a pathname matches any public route (exact or prefix).
 */
export function isPublicPath(pathname: string): boolean {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  if (pathname.startsWith("/venues/")) return true;
  return false;
}

/**
 * Checks if a pathname matches an authentication route.
 */
export function isAuthPath(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Checks if a pathname requires authentication.
 */
export function isProtectedPath(pathname: string): boolean {
  if (isPublicPath(pathname) || isAuthPath(pathname)) return false;
  if (pathname.startsWith("/admin")) return true;
  if (pathname.startsWith("/owner")) return true;
  if (pathname.startsWith("/onboarding")) return true;
  return PROTECTED_USER_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

/**
 * Checks whether a given role is authorized to access the requested pathname.
 */
export function isRoleAllowed(
  pathname: string,
  role?: UserRole | string | null
): boolean {
  if (!role) return false;

  // Admin can access admin sections and general user protected sections
  if (role === "admin") {
    if (pathname.startsWith("/owner")) return false;
    return true;
  }

  // Venue owner can access owner sections and general user protected sections
  if (role === "venue_owner") {
    if (pathname.startsWith("/admin")) return false;
    return true;
  }

  // Regular user can access user protected sections and owner onboarding,
  // but NOT /admin or the rest of /owner
  if (role === "user") {
    if (pathname.startsWith("/owner/onboarding")) return true;
    if (pathname.startsWith("/admin") || pathname.startsWith("/owner")) {
      return false;
    }
    return true;
  }

  return false;
}
