"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  Building2,
  CalendarCheck,
  CheckCheck,
  CreditCard,
  FileCheck,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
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

type FilterKey = "all" | "unread" | "applications" | "venues" | "bookings";

function getNotificationMeta(type: string) {
  const t = type.toLowerCase();
  if (t.includes("application")) {
    return {
      icon: FileCheck,
      iconClass: "border-[#D9A441]/25 bg-[#D9A441]/10 text-[#D9A441]",
      category: "applications" as const,
      label: "Application",
      href: "/admin/applications",
      actionLabel: "Review applications",
    };
  }
  if (t.includes("venue")) {
    return {
      icon: Building2,
      iconClass: "border-[#78A6D0]/25 bg-[#78A6D0]/10 text-[#78A6D0]",
      category: "venues" as const,
      label: "Venue",
      href: "/admin/venues",
      actionLabel: "Open venues",
    };
  }
  if (t.includes("payment")) {
    return {
      icon: CreditCard,
      iconClass: "border-[#65A982]/25 bg-[#65A982]/10 text-[#65A982]",
      category: "bookings" as const,
      label: "Payment",
      href: "/admin/bookings",
      actionLabel: "View bookings",
    };
  }
  if (t.includes("booking")) {
    return {
      icon: CalendarCheck,
      iconClass: "border-[#D6B77A]/25 bg-[#D6B77A]/10 text-[#D6B77A]",
      category: "bookings" as const,
      label: "Booking",
      href: "/admin/bookings",
      actionLabel: "View bookings",
    };
  }
  return {
    icon: Bell,
    iconClass: "border-[#2a2a2a] bg-[#141414] text-[#A3A3A3]",
    category: "all" as const,
    label: "System",
    href: null,
    actionLabel: null,
  };
}

function formatTime(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return formatDistanceToNow(date, { addSuffix: true });
}

export function AdminNotificationsView() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const { data: authData } = useCurrentUser();
  const userId = authData?.user?._id;

  useNotificationSocket(userId);

  const {
    data: notifications = [],
    isLoading,
    isError,
    refetch,
  } = useNotificationsList(Boolean(userId));

  const markReadMutation = useMarkNotificationRead();
  const markAllMutation = useMarkAllNotificationsRead();
  const deleteMutation = useDeleteNotification();
  const clearAllMutation = useClearAllNotifications();

  const counts = useMemo(() => {
    let unread = 0;
    let applications = 0;
    let venues = 0;
    let bookings = 0;

    for (const item of notifications) {
      if (!item.isRead) unread += 1;
      const meta = getNotificationMeta(item.type);
      if (meta.category === "applications") applications += 1;
      else if (meta.category === "venues") venues += 1;
      else if (meta.category === "bookings") bookings += 1;
    }

    return {
      all: notifications.length,
      unread,
      applications,
      venues,
      bookings,
    };
  }, [notifications]);

  const filtered = useMemo(() => {
    if (filter === "all") return notifications;
    if (filter === "unread") return notifications.filter((n) => !n.isRead);
    return notifications.filter(
      (n) => getNotificationMeta(n.type).category === filter
    );
  }, [notifications, filter]);

  const handleMarkRead = (item: NotificationRecord) => {
    if (item.isRead || markReadMutation.isPending) return;
    markReadMutation.mutate(item._id, {
      onError: () => {
        toast.error("Failed to mark notification as read.");
      },
    });
  };

  const handleMarkAll = () => {
    if (counts.unread === 0 || markAllMutation.isPending) return;
    markAllMutation.mutate(undefined, {
      onSuccess: () => toast.success("All notifications marked as read."),
      onError: () => toast.error("Failed to mark all notifications as read."),
    });
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMutation.mutate(id, {
      onError: () => toast.error("Failed to delete notification."),
    });
  };

  const handleClearAll = () => {
    if (notifications.length === 0 || clearAllMutation.isPending) return;
    clearAllMutation.mutate(undefined, {
      onSuccess: () => toast.success("All notifications cleared."),
      onError: () => toast.error("Failed to clear notifications."),
    });
  };

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "unread", label: "Unread", count: counts.unread },
    { key: "applications", label: "Applications", count: counts.applications },
    { key: "venues", label: "Venues", count: counts.venues },
    { key: "bookings", label: "Bookings", count: counts.bookings },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-[#F5F2EB]">
            Notifications
          </h1>
          <p className="text-sm text-[#888888]">
            Live operational alerts for host applications, venues, bookings, and settlements.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {counts.unread > 0 && (
              <button
                type="button"
                onClick={handleMarkAll}
                disabled={markAllMutation.isPending}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D6B77A]/30 bg-[#14120c] px-3.5 text-xs font-medium text-[#D6B77A] hover:bg-[#1d1910] transition-colors cursor-pointer disabled:opacity-50"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mark all read</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClearAll}
              disabled={clearAllMutation.isPending}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#222222] bg-[#0c0c0c] px-3.5 text-xs font-medium text-[#A3A3A3] hover:border-[#D16B6B]/40 hover:text-[#D16B6B] transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear all</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-[#D6B77A]/45 bg-[#D6B77A]/12 text-[#F5F2EB]"
                  : "border-[#1a1a1a] bg-[#0c0c0c] text-[#888888] hover:border-[#2a2a2a] hover:text-[#F5F2EB]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] tabular-nums ${
                  active
                    ? "bg-[#D6B77A]/20 text-[#D6B77A]"
                    : "bg-[#161616] text-[#666666]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Feed Container */}
      <div className="rounded-xl border border-[#1a1a1a] bg-[#0c0c0c] overflow-hidden">
        {isLoading ? (
          <div className="divide-y divide-[#141414]" aria-busy="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="p-5 flex items-start gap-4 animate-pulse">
                <div className="h-9 w-9 rounded-lg bg-[#1a1a1a] shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-48 rounded bg-[#1a1a1a]" />
                  <div className="h-3 w-80 max-w-full rounded bg-[#141414]" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#D16B6B]">
              Failed to load notifications
            </p>
            <p className="text-xs text-[#888888]">
              Confirm the backend service is running and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-2 inline-flex h-8 items-center rounded-lg border border-[#2a2a2a] bg-[#141414] px-3.5 text-xs font-medium text-[#D6B77A] hover:bg-[#1a1a1a] cursor-pointer"
            >
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 px-6 text-center space-y-2.5">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#222222] bg-[#141414] text-[#666666]">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-[#F5F2EB]">
              {filter === "all"
                ? "No notifications yet"
                : `No ${filter} notifications`}
            </p>
            <p className="text-xs text-[#777777] max-w-xs mx-auto">
              {filter === "unread"
                ? "All administrative alerts have been reviewed."
                : "New host applications, venue submissions, and booking events will appear here automatically."}
            </p>
            {filter !== "all" && notifications.length > 0 && (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-2 inline-flex h-8 items-center rounded-lg border border-[#2a2a2a] bg-[#141414] px-3.5 text-xs font-medium text-[#D6B77A] hover:bg-[#1a1a1a] cursor-pointer"
              >
                Show all notifications
              </button>
            )}
          </div>
        ) : (
          <ul className="divide-y divide-[#141414] list-none p-0 m-0">
            {filtered.map((item) => {
              const meta = getNotificationMeta(item.type);
              const Icon = meta.icon;

              return (
                <li
                  key={item._id}
                  onClick={() => handleMarkRead(item)}
                  className={`group p-4 sm:px-6 sm:py-4 flex items-start gap-4 transition-colors ${
                    !item.isRead
                      ? "bg-[#12100b] hover:bg-[#17140d] cursor-pointer border-l-2 border-[#D6B77A]"
                      : "hover:bg-[#101010] border-l-2 border-transparent"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${meta.iconClass}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h2 className="text-[13.5px] font-semibold text-[#F5F2EB] truncate">
                          {item.title}
                        </h2>
                        <span className="hidden sm:inline-flex rounded border border-[#222222] bg-[#141414] px-1.5 py-0.5 text-[10px] font-medium text-[#888888]">
                          {meta.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#777777] whitespace-nowrap shrink-0 tabular-nums">
                        {formatTime(item.createdAt)}
                      </span>
                    </div>

                    {item.message && (
                      <p className="text-xs leading-relaxed text-[#A3A3A3]">
                        {item.message}
                      </p>
                    )}

                    {meta.href && meta.actionLabel && (
                      <div className="pt-1.5">
                        <Link
                          href={meta.href}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!item.isRead) handleMarkRead(item);
                          }}
                          className="inline-flex text-[11.5px] font-medium text-[#D6B77A] hover:text-[#e5ca91] underline underline-offset-4 decoration-[#D6B77A]/40 hover:decoration-[#D6B77A]"
                        >
                          {meta.actionLabel}
                        </Link>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pt-0.5">
                    {!item.isRead && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#D6B77A]"
                        aria-label="Unread"
                      />
                    )}
                    <button
                      type="button"
                      onClick={(e) => handleDelete(item._id, e)}
                      aria-label="Delete notification"
                      className="rounded-md p-1.5 text-[#666666] hover:bg-[#1a1a1a] hover:text-[#D16B6B] transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
