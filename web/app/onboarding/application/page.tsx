"use client";

import React from "react";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { useAuth } from "@/providers/auth-provider";
import { OwnerOnboardingForm } from "@/features/owner/components/OwnerOnboardingForm";
import {
  ApplicationPendingCard,
  ApplicationApprovedCard,
} from "@/features/owner/components/ApplicationStatusCards";

function OwnerApplicationContent() {
  const { user } = useAuth();
  if (!user) return null;

  const ownerStatus = user.ownerStatus || "NONE";

  return (
    <div className="w-full h-full max-w-[620px] mx-auto px-4 sm:px-6 flex items-center justify-center overflow-hidden">
      <div className="w-full">
        {ownerStatus === "PENDING" && (
          <ApplicationPendingCard userEmail={user.email} />
        )}

        {ownerStatus === "APPROVED" && <ApplicationApprovedCard />}

        {ownerStatus === "REJECTED" && (
          <OwnerOnboardingForm user={user} rejected={true} />
        )}

        {ownerStatus === "NONE" && <OwnerOnboardingForm user={user} />}
      </div>
    </div>
  );
}

export default function OwnerApplicationPage() {
  return (
    <ProtectedRoute>
      <OwnerApplicationContent />
    </ProtectedRoute>
  );
}
