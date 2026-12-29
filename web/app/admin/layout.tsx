import type { Metadata } from "next";
import { AdminLayout } from "@/features/admin/components/AdminLayout";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";

export const metadata: Metadata = {
  title: "Admin Console — Venuo",
  description: "Venuo Administration and Operations Console",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>{children}</AdminLayout>
    </ProtectedRoute>
  );
}
