"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Home, Menu } from "lucide-react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { useUnreadCount } from "@/features/notifications/hooks/useUnreadCount";

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void;
}

const ROUTE_LABELS: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/users": "Users",
  "/admin/categories": "Categories",
  "/admin/venues": "Venues",
  "/admin/applications": "Applications",
  "/admin/bookings": "Bookings",
  "/admin/notifications": "Notifications",
};

export function AdminHeader({ onOpenMobileSidebar }: AdminHeaderProps) {
  const pathname = usePathname();
  const currentTitle = ROUTE_LABELS[pathname] || "Admin";
  const { data: authData } = useCurrentUser();
  const { data: unreadCount = 0 } = useUnreadCount(Boolean(authData?.user?._id));

  return (
    <header className="sticky top-0 z-20 flex h-14 w-full items-center justify-between gap-4 border-b border-[#1a1a1a] bg-black/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 select-none">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="rounded-md border border-[#222222] bg-[#0c0c0c] p-1.5 text-[#888888] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]/50 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs min-w-0">
          <span className="text-[#888888]">Admin</span>
          <span className="text-[#333333]">/</span>
          <span className="truncate font-semibold text-[#F5F2EB]">{currentTitle}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/admin/notifications"
          aria-label={
            unreadCount > 0
              ? `Admin notifications, ${unreadCount} unread`
              : "Admin notifications"
          }
          className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26231E] bg-[#0D0C0A] text-[#CFC8BC] transition-colors hover:border-[#D6B77A]/45 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]/50"
        >
          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D6B77A] text-[#111111] text-[9.5px] font-bold leading-[16px] text-center tabular-nums">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Link>

        <Link
          href="/"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#26231E] bg-[#0D0C0A] px-3 text-xs font-medium text-[#CFC8BC] transition-colors hover:border-[#D6B77A]/45 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]/50"
        >
          <Home className="h-3.5 w-3.5 text-[#D6B77A]" />
          <span className="hidden sm:inline">Back to site</span>
        </Link>
      </div>
    </header>
  );
}
