"use client";

import React from "react";
import { NotificationDoc } from "../types/dashboard.types";
import { useMarkAllNotificationsRead } from "../hooks/useOwnerDashboard";
import { Bell } from "lucide-react";

interface OwnerRecentActivityProps {
  notifications?: NotificationDoc[];
  isLoading?: boolean;
}

export function OwnerRecentActivity({
  notifications = [],
  isLoading,
}: OwnerRecentActivityProps) {
  const markAllReadMutation = useMarkAllNotificationsRead();
  const unreadCount = notifications.filter((a) => !a.isRead).length;

  const handleMarkAllRead = (e: React.MouseEvent) => {
    e.preventDefault();
    markAllReadMutation.mutate();
  };

  const getFormatTime = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      const diffMs = Date.now() - d.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 5) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays === 1) return "Yesterday";
      if (diffDays < 7) return `${diffDays}d ago`;
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
      return dateStr;
    }
  };

  const getTypeStyle = (type: string) => {
    switch (type?.toLowerCase()) {
      case "payment_received":
      case "payment":
        return { tint: "#E5F3EA", dot: "#2C8A5B", label: "Payment received" };
      case "booking_request":
      case "new_booking":
      case "new_owner_application":
        return { tint: "#FDF0CF", dot: "#E0A526", label: "New booking request" };
      case "venue_approved":
      case "approved":
        return { tint: "#E6EEFA", dot: "#2F6DB5", label: "Venue update" };
      case "booking_cancelled":
      case "cancelled":
        return { tint: "#FBE6E3", dot: "#C8372D", label: "Booking cancelled" };
      default:
        return { tint: "#FAF8F5", dot: "#6B655D", label: type || "Notification" };
    }
  };

  return (
    <div className="bg-white border border-[#ECE7E0] rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-baseline justify-between gap-1.5 pb-3 border-b border-[#ECE7E0]">
          <div>
            <h2 className="text-[16px] font-bold text-[#1D1B19] tracking-tight">
              Recent activity
            </h2>
            <p className="text-[12.5px] text-[#6B655D] mt-0.5 font-normal">
              {unreadCount > 0 ? `${unreadCount} unread` : "All notifications caught up"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              disabled={markAllReadMutation.isPending}
              onClick={handleMarkAllRead}
              className="text-[12px] font-semibold text-[#C8372D] hover:underline disabled:opacity-50"
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Activity Feed */}
        <div className="divide-y divide-[#F1EDE7] mt-1">
          {isLoading ? (
            <div className="py-8 text-center text-xs text-[#9B958D] animate-pulse">
              Loading activity...
            </div>
          ) : notifications.length > 0 ? (
            notifications.slice(0, 5).map((a) => {
              const { tint, dot, label } = getTypeStyle(a.type);
              const time = getFormatTime(a.createdAt);

              return (
                <div
                  key={a._id}
                  className="py-2.5 flex items-start gap-2.5 group hover:bg-[#FAF8F5]/40 -mx-2 px-2 rounded-lg transition-colors"
                >
                  {/* Category Dot Avatar */}
                  <div
                    style={{ backgroundColor: tint }}
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <span
                      style={{ backgroundColor: dot }}
                      className="w-2 h-2 rounded-full"
                    />
                  </div>

                  {/* Text Body */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-bold tracking-[0.05em] text-[#6B655D] uppercase">
                      {label}
                    </div>
                    <div className="text-[12.5px] text-[#1D1B19] mt-0.5 leading-snug">
                      {a.message || a.title}
                    </div>
                    <div className="text-[11px] text-[#6B655D] mt-0.5">
                      {time}
                    </div>
                  </div>

                  {/* Unread Indicator */}
                  {!a.isRead && (
                    <span
                      aria-label="Unread"
                      className="w-1.5 h-1.5 rounded-full bg-[#C8372D] shrink-0 mt-2"
                    />
                  )}
                </div>
              );
            })
          ) : (
            <div className="py-10 text-center text-[#6B655D] text-xs space-y-1.5">
              <Bell className="w-6 h-6 text-[#B0A79E] mx-auto opacity-50" />
              <p className="font-medium text-[#1D1B19]">No recent activity</p>
              <p className="text-[11px] text-[#7A7169]">
                Activity logs, alerts, and updates will show here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
