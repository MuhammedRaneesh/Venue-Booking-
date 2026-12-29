"use client";

import { useAuth } from "@/providers/auth-provider";
import { UserRole } from "../types/auth.types";

export interface UseAuthProtectionOptions {
  allowedRoles?: UserRole[];
}

export function useAuthProtection(options?: UseAuthProtectionOptions) {
  const { user, role, ownerStatus, isLoading, isAuthenticated } = useAuth();
  const allowedRoles = options?.allowedRoles;

  const isAuthorized = Boolean(
    isAuthenticated &&
      (!allowedRoles ||
        allowedRoles.length === 0 ||
        (role && allowedRoles.includes(role)))
  );

  return {
    user,
    role,
    ownerStatus,
    isLoading,
    isAuthenticated,
    isAuthorized,
  };
}
