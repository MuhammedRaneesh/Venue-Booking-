"use client";

import React, { createContext, useContext, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import {
  User,
  UserRole,
  LoginPayload,
  LoginResponse,
} from "@/features/auth/types/auth.types";
import {
  useCurrentUser,
  USER_QUERY_KEY,
} from "@/features/auth/hooks/useAuth";

export interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  ownerStatus: "NONE" | "PENDING" | "APPROVED" | "REJECTED" | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  refetchUser: () => Promise<User | null>;
  refreshRole: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useCurrentUser();

  const user = data?.user ?? null;
  const role = user?.role ?? null;
  const ownerStatus = user?.ownerStatus ?? (user ? "NONE" : null);
  const isAuthenticated = Boolean(user && !isError);

  const login = useCallback(
    async (payload: LoginPayload): Promise<LoginResponse> => {
      const response = await authService.login(payload);
      if (response?.user) {
        queryClient.setQueryData(USER_QUERY_KEY, {
          success: true,
          user: response.user,
        });
      }
      return response;
    },
    [queryClient]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Even if the logout API fails (e.g. network/cookie issue), clear local client state
    } finally {
      queryClient.setQueryData(USER_QUERY_KEY, null);
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
      router.replace("/login");
    }
  }, [queryClient, router]);

  const refetchUser = useCallback(async (): Promise<User | null> => {
    const result = await refetch();
    return result.data?.user ?? null;
  }, [refetch]);

  /**
   * Refreshes the session via /auth/refresh-token and re-fetches /auth/me.
   * Useful after admin approval updates a user's role or ownerStatus in the DB.
   */
  const refreshRole = useCallback(async (): Promise<User | null> => {
    try {
      await authService.refreshToken();
      const updatedUser = await refetchUser();
      return updatedUser;
    } catch {
      return null;
    }
  }, [refetchUser]);

  const contextValue = useMemo<AuthContextType>(
    () => ({
      user,
      role,
      ownerStatus,
      isLoading,
      isAuthenticated,
      login,
      logout,
      refetchUser,
      refreshRole,
    }),
    [
      user,
      role,
      ownerStatus,
      isLoading,
      isAuthenticated,
      login,
      logout,
      refetchUser,
      refreshRole,
    ]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
