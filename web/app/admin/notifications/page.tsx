import { Metadata } from "next";
import { AdminNotificationsView } from "@/features/admin/notifications/components/AdminNotificationsView";

export const metadata: Metadata = {
  title: "Notifications — Venuo Admin",
  description: "Live operational alerts for applications, venues, and bookings.",
};

export default function AdminNotificationsPage() {
  return <AdminNotificationsView />;
}
