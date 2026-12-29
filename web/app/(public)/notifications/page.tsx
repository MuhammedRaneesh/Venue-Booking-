"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  Calendar,
  CheckCheck,
  CreditCard,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import {
  useClearAllNotifications,
  useDeleteNotification,
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotificationsList,
  useNotificationSocket,
  type NotificationRecord,
} from "@/features/notifications/hooks/useNotifications";

function getNotificationIcon(type: string) {
  if (type.includes("payment")) {
    return {
      icon: CreditCard,
      className: "bg-success-soft text-success",
    };
  }
  if (type.includes("booking")) {
    return {
      icon: Calendar,
      className: "bg-coral-50 text-primary",
    };
  }
  return {
    icon: Bell,
    className: "bg-muted text-foreground/75",
  };
}

function formatTime(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return formatDistanceToNow(date, { addSuffix: true });
}

function NotificationsContent() {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const { data: userData } = useCurrentUser();
  const isAdmin = userData?.user?.role === "admin";
  const userId = userData?.user?._id;

  useEffect(() => {
    if (isAdmin) {
      router.replace("/admin/notifications");
    }
  }, [isAdmin, router]);

  useNotificationSocket(isAdmin ? undefined : userId);

  const {
    data: notifications = [],
    isLoading,
    isError,
    refetch,
  } = useNotificationsList(Boolean(userId) && !isAdmin);

  const markReadMutation = useMarkNotificationRead();
  const markAllMutation = useMarkAllNotificationsRead();
  const deleteMutation = useDeleteNotification();
  const clearAllMutation = useClearAllNotifications();

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const filtered =
    filter === "unread"
      ? notifications.filter((n) => !n.isRead)
      : notifications;

  const handleMarkRead = (item: NotificationRecord) => {
    if (item.isRead || markReadMutation.isPending) return;
    markReadMutation.mutate(item._id, {
      onError: () => {
        toast.error("Could not mark notification as read.");
      },
    });
  };

  const handleMarkAll = () => {
    if (unreadCount === 0 || markAllMutation.isPending) return;
    markAllMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("All notifications marked as read.");
      },
      onError: () => {
        toast.error("Could not mark all notifications as read.");
      },
    });
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMutation.mutate(id, {
      onError: () => {
        toast.error("Could not delete notification.");
      },
    });
  };

  const handleClearAll = () => {
    if (notifications.length === 0 || clearAllMutation.isPending) return;
    clearAllMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Notifications cleared.");
      },
      onError: () => {
        toast.error("Could not clear notifications.");
      },
    });
  };

  if (isAdmin) {
    return null;
  }

  return (
    <div className="w-full max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-border gap-4 mb-6">
        <div>
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-tight font-bold tracking-[-0.02em] text-foreground">
            Notifications
          </h1>
          <p className="text-[14px] text-muted-foreground mt-1">
            Updates on your booking requests, approvals, and payments.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-4">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAll}
                disabled={markAllMutation.isPending}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-primary transition-colors cursor-pointer disabled:opacity-50"
              >
                <CheckCheck className="w-4 h-4" aria-hidden="true" />
                <span>Mark all read</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClearAll}
              disabled={clearAllMutation.isPending}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-destructive transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear all</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      {notifications.length > 0 && (
        <div className="flex items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`h-8 px-3.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-foreground text-background"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("unread")}
            className={`h-8 px-3.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
              filter === "unread"
                ? "bg-foreground text-background"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="space-y-3" aria-busy="true" aria-label="Loading notifications">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-24 rounded-2xl border border-border bg-muted/60 animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {!isLoading && isError && (
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-[15px] font-semibold text-foreground">
            Could not load notifications
          </p>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 h-9 px-4 rounded-lg border border-input bg-background text-[13px] font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      )}

      {/* Real Notifications List */}
      {!isLoading && !isError && filtered.length > 0 && (
        <div className="space-y-2.5">
          {filtered.map((item) => {
            const { icon: Icon, className: iconTone } = getNotificationIcon(item.type);
            return (
              <article
                key={item._id}
                onClick={() => handleMarkRead(item)}
                className={`group p-4 sm:p-5 rounded-2xl border transition-colors flex items-start gap-4 ${
                  !item.isRead
                    ? "bg-card border-coral-200 cursor-pointer hover:border-coral-300"
                    : "bg-muted/40 border-border hover:bg-card"
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${iconTone}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-[14px] font-semibold text-foreground leading-snug">
                      {item.title}
                    </h2>
                    <span className="text-[12px] text-muted-foreground whitespace-nowrap shrink-0">
                      {formatTime(item.createdAt)}
                    </span>
                  </div>
                  {item.message && (
                    <p className="text-[13.5px] text-muted-foreground mt-1 leading-relaxed">
                      {item.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  {!item.isRead && (
                    <span
                      className="w-2 h-2 rounded-full bg-primary"
                      aria-label="Unread"
                    />
                  )}
                  <button
                    type="button"
                    onClick={(e) => handleDelete(item._id, e)}
                    aria-label="Delete notification"
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted transition-colors opacity-70 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Honest Empty State */}
      {!isLoading && !isError && filtered.length === 0 && (
        <div className="rounded-2xl border border-border bg-muted/40 p-10 sm:p-12 text-center">
          <span className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-card border border-border text-muted-foreground">
            <Bell className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="font-serif text-[20px] font-semibold text-foreground">
            {filter === "unread" && notifications.length > 0
              ? "No unread notifications"
              : "No notifications yet"}
          </h2>
          <p className="mt-1.5 text-[13.5px] text-muted-foreground max-w-sm mx-auto">
            {filter === "unread" && notifications.length > 0
              ? "You have read all current updates."
              : "Booking updates, owner approvals, and payment confirmations will appear here."}
          </p>
          <div className="mt-5">
            <Link
              href="/venues"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#d93832] hover:bg-[#c02d28] px-5 text-[13.5px] font-semibold text-white transition-colors"
            >
              Explore venues
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NotificationsPage() {
  return (
    <ProtectedRoute>
      <NotificationsContent />
    </ProtectedRoute>
  );
}
