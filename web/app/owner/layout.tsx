import type { Metadata } from "next";
import { OwnerLayout } from "@/features/owner/components/OwnerLayout";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";

export const metadata: Metadata = {
  title: "Host Dashboard — Venuo",
  description: "Manage your venues, bookings, availability, and earnings on Venuo.",
};

export default function OwnerRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["venue_owner"]} checkOwnerApproval={true}>
      <OwnerLayout>{children}</OwnerLayout>
    </ProtectedRoute>
  );
}
