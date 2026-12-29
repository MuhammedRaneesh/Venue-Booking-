"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";
import { OwnerOnboardingForm } from "@/features/owner/components/OwnerOnboardingForm";
import {
  ApplicationPendingCard,
  ApplicationApprovedCard,
} from "@/features/owner/components/ApplicationStatusCards";
import { Loader2 } from "lucide-react";

export default function OwnerOnboardingPage() {
  const router = useRouter();
  const { user, role, ownerStatus, isLoading, isAuthenticated, refreshRole } =
    useAuth();

  // If already an approved venue_owner, redirect directly into the dashboard
  useEffect(() => {
    if (!isLoading && isAuthenticated && role === "venue_owner") {
      router.replace("/owner");
    }
  }, [isLoading, isAuthenticated, role, router]);

  // If status is APPROVED but JWT role is still user, trigger refresh to sync role
  useEffect(() => {
    if (!isLoading && isAuthenticated && ownerStatus === "APPROVED" && role === "user") {
      refreshRole().then((updated) => {
        if (updated?.role === "venue_owner") {
          router.replace("/owner");
        }
      });
    }
  }, [isLoading, isAuthenticated, ownerStatus, role, refreshRole, router]);

  if (isLoading) {
    return (
      <div className="w-full max-w-[620px] mx-auto px-4 sm:px-6 py-12 flex items-center justify-center animate-pulse">
        <div className="w-full h-[460px] rounded-3xl bg-neutral-100" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-neutral-500">
        <Loader2 className="w-6 h-6 animate-spin text-coral-500" />
        <p className="text-xs sm:text-sm font-medium">Redirecting to sign in...</p>
      </div>
    );
  }

  const currentStatus = ownerStatus || "NONE";

  return (
    <div className="w-full max-w-[620px] mx-auto px-4 sm:px-6 py-8 flex items-center justify-center">
      <div className="w-full">
        {currentStatus === "PENDING" && (
          <ApplicationPendingCard userEmail={user.email} />
        )}

        {currentStatus === "APPROVED" && <ApplicationApprovedCard />}

        {currentStatus === "REJECTED" && (
          <OwnerOnboardingForm user={user} rejected={true} />
        )}

        {currentStatus === "NONE" && <OwnerOnboardingForm user={user} />}
      </div>
    </div>
  );
}
