import type { User } from "@/features/auth/types/auth.types";

const BACKEND_BASE_URL = (
  process.env.BACKEND_URL ||
  (process.env.NEXT_PUBLIC_API_URL
    ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, "")
    : "http://localhost:7000")
).replace(/\/$/, "");

export type ServerAuthResult =
  | { status: "authenticated"; user: User }
  | { status: "unauthenticated" }
  | { status: "error" };

/**
 * Verifies the incoming request's session against the backend GET /api/auth/me endpoint.
 * Always returns live user & role data verified by the backend (never trusts decoded cookies).
 */
export async function verifyServerSession(
  cookieHeader: string
): Promise<ServerAuthResult> {
  if (!cookieHeader) {
    return { status: "unauthenticated" };
  }

  try {
    const response = await fetch(`${BACKEND_BASE_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        cookie: cookieHeader,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (response.status === 401 || response.status === 403) {
      return { status: "unauthenticated" };
    }

    if (!response.ok) {
      return { status: "error" };
    }

    const data = (await response.json()) as {
      success?: boolean;
      user?: User;
    };

    if (data?.success && data?.user) {
      return { status: "authenticated", user: data.user };
    }

    return { status: "unauthenticated" };
  } catch {
    return { status: "error" };
  }
}
