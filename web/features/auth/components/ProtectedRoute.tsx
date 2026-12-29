"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  ShieldAlert,
  Loader2,
  ArrowLeft,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/providers/auth-provider";
import { UserRole } from "../types/auth.types";
import { getRoleHome, isSafeRedirect } from "@/lib/routes";

export interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  redirectTo?: string;
  unauthorizedRedirect?: string;
  checkOwnerApproval?: boolean;
}

export function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo = "/login",
  unauthorizedRedirect,
  checkOwnerApproval = false,
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    user,
    role,
    isLoading,
    isAuthenticated,
    logout,
    refreshRole,
  } = useAuth();

  const [isRefreshingOwnerRole, setIsRefreshingOwnerRole] = useState(false);
  const attemptedRefreshRef = useRef(false);

  const isOwnerSection =
    checkOwnerApproval ||
    (allowedRoles &&
      allowedRoles.length === 1 &&
      allowedRoles[0] === "venue_owner");

  // /owner/onboarding is accessible to any authenticated user (handled before role check).
  const isOnboardingPage = Boolean(pathname?.startsWith("/owner/onboarding"));

  // Venue-owner special case:
  // /auth/me returns the live DB role. If a user hits /owner/* while still "user",
  // try one refresh (in case cookies need syncing) if ownerStatus is APPROVED;
  // otherwise redirect straight to /owner/onboarding.
  useEffect(() => {
    if (
      isLoading ||
      !isAuthenticated ||
      !isOwnerSection ||
      isOnboardingPage ||
      role !== "user"
    ) {
      return;
    }

    if (user?.ownerStatus === "APPROVED" && !attemptedRefreshRef.current) {
      attemptedRefreshRef.current = true;
      setIsRefreshingOwnerRole(true);

      refreshRole()
        .then((updatedUser) => {
          if (updatedUser?.role !== "venue_owner") {
            router.replace("/owner/onboarding");
          }
        })
        .catch(() => {
          router.replace("/owner/onboarding");
        })
        .finally(() => {
          setIsRefreshingOwnerRole(false);
        });
      return;
    }

    if (!attemptedRefreshRef.current) {
      attemptedRefreshRef.current = true;
      router.replace("/owner/onboarding");
    }
  }, [
    isLoading,
    isAuthenticated,
    isOwnerSection,
    isOnboardingPage,
    role,
    user?.ownerStatus,
    refreshRole,
    router,
  ]);

  // Unauthenticated redirection: preserve attempted path and query string
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      const fullPath =
        typeof window !== "undefined"
          ? `${pathname || "/"}${window.location.search}`
          : pathname || "/";
      const returnUrl = encodeURIComponent(fullPath);
      const target = redirectTo.includes("?")
        ? `${redirectTo}&redirect=${returnUrl}`
        : `${redirectTo}?redirect=${returnUrl}`;
      router.replace(target);
    }
  }, [isLoading, isAuthenticated, pathname, redirectTo, router]);

  // Silent redirect on unauthorized if specified
  useEffect(() => {
    if (
      !isLoading &&
      isAuthenticated &&
      !isRefreshingOwnerRole &&
      allowedRoles &&
      allowedRoles.length > 0 &&
      role &&
      !allowedRoles.includes(role) &&
      unauthorizedRedirect &&
      isSafeRedirect(unauthorizedRedirect)
    ) {
      router.replace(unauthorizedRedirect);
    }
  }, [
    isLoading,
    isAuthenticated,
    isRefreshingOwnerRole,
    allowedRoles,
    role,
    unauthorizedRedirect,
    router,
  ]);

  // 1. Loading state: render flicker-free themed loading skeleton
  if (isLoading || isRefreshingOwnerRole) {
    const isAdminTheme = pathname?.startsWith("/admin");
    return (
      <div
        className={`min-h-screen w-full flex flex-col items-center justify-center p-6 transition-colors duration-300 ${
          isAdminTheme
            ? "bg-black text-[#F5F2EB]"
            : "bg-[#FAF8F5] text-[#2B2523]"
        }`}
      >
        <div className="flex flex-col items-center space-y-4 max-w-sm text-center">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg animate-pulse ${
              isAdminTheme
                ? "bg-[#1A1815] border border-[#D6B77A]/30 text-[#D6B77A]"
                : "bg-white border border-coral-200 text-coral-600 shadow-coral-500/5"
            }`}
          >
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <div>
            <h3
              className={`text-base font-semibold tracking-tight ${
                isAdminTheme ? "text-[#F5F2EB]" : "text-[#2B2523]"
              }`}
            >
              {isRefreshingOwnerRole
                ? "Verifying host credentials..."
                : "Verifying secure access..."}
            </h3>
            <p
              className={`text-xs mt-1 ${
                isAdminTheme ? "text-[#A89F91]" : "text-neutral-500"
              }`}
            >
              Checking session authorization and role permissions
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated: render nothing while redirect is taking effect
  if (!isAuthenticated || !user) {
    return null;
  }

  // Special exemption: /owner/onboarding is accessible by any authenticated user
  // so they can see their application status (NONE, PENDING, REJECTED, APPROVED)
  if (pathname?.startsWith("/owner/onboarding")) {
    return <>{children}</>;
  }

  // 3. Authorization check
  const isAuthorized =
    !allowedRoles ||
    allowedRoles.length === 0 ||
    (Boolean(role) && allowedRoles.includes(role as UserRole));

  if (!isAuthorized) {
    if (unauthorizedRedirect || (isOwnerSection && role === "user")) {
      return null;
    }

    const isAdminSection = pathname?.startsWith("/admin");
    const requiredRoleName =
      allowedRoles && allowedRoles.length === 1
        ? allowedRoles[0] === "admin"
          ? "Administrator"
          : allowedRoles[0] === "venue_owner"
          ? "Venue Host / Owner"
          : "Verified User"
        : "Authorized Personnel";

    const currentRoleName =
      role === "admin"
        ? "Administrator"
        : role === "venue_owner"
        ? "Venue Host"
        : "Standard User";

    const roleHome = getRoleHome(role);

    return (
      <div
        className={`min-h-[80vh] w-full flex items-center justify-center px-4 py-12 ${
          isAdminSection
            ? "bg-black text-[#F5F2EB]"
            : "bg-[#FAF8F5] text-[#2B2523]"
        }`}
      >
        <div
          className={`w-full max-w-md rounded-3xl p-8 border shadow-xl backdrop-blur-sm ${
            isAdminSection
              ? "bg-[#0d0c0a]/90 border-[#D6B77A]/20 shadow-black/80"
              : "bg-white border-coral-100 shadow-coral-500/5"
          }`}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isAdminSection
                  ? "bg-[#D6B77A]/10 text-[#D6B77A] border border-[#D6B77A]/20"
                  : "bg-coral-50 text-coral-600 border border-coral-200"
              }`}
            >
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span
                className={`text-[11px] font-semibold tracking-wider uppercase ${
                  isAdminSection ? "text-[#D6B77A]" : "text-coral-600"
                }`}
              >
                Access Denied (403)
              </span>
              <h2
                className={`text-xl font-bold tracking-tight ${
                  isAdminSection ? "text-[#F5F2EB]" : "text-[#2B2523]"
                }`}
              >
                Restricted Section
              </h2>
            </div>
          </div>

          <p
            className={`text-sm leading-relaxed mb-6 ${
              isAdminSection ? "text-[#A89F91]" : "text-neutral-600"
            }`}
          >
            This area requires{" "}
            <strong className={isAdminSection ? "text-[#F5F2EB]" : "text-[#2B2523]"}>
              {requiredRoleName}
            </strong>{" "}
            privileges. Your account (
            <span className="font-mono text-xs underline decoration-dotted">
              {user.email}
            </span>
            ) is registered as <strong>{currentRoleName}</strong>.
          </p>

          <div className="flex flex-col gap-2.5">
            <Link
              href={roleHome}
              className={`w-full h-11 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                isAdminSection
                  ? "bg-[#D6B77A] text-black hover:bg-[#c9a764] shadow-md shadow-[#D6B77A]/10"
                  : "bg-coral-600 text-white hover:bg-coral-700 shadow-md shadow-coral-600/10"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Go to Your Workspace</span>
            </Link>

            <Link
              href="/"
              className={`w-full h-11 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all ${
                isAdminSection
                  ? "border-[#D6B77A]/20 text-[#F5F2EB] hover:bg-white/5"
                  : "border-neutral-200 text-[#2B2523] hover:bg-neutral-50"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>

            <button
              type="button"
              onClick={() => logout()}
              className={`w-full h-10 px-4 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer mt-1 ${
                isAdminSection
                  ? "text-[#A89F91] hover:text-[#D6B77A]"
                  : "text-neutral-500 hover:text-coral-600"
              }`}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign in with a different account</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. Authorized: render children
  return <>{children}</>;
}
