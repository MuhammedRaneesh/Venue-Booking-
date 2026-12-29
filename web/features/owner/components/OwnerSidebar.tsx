"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  Ticket,
  Calendar,
  Banknote,
  Store,
  Bell,
  Settings,
  Home,
  X,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { useCurrentUser, useLogoutMutation } from "@/features/auth/hooks/useAuth";
import { useOwnerDashboardSummary } from "../Dashbored/hooks/useOwnerDashboard";
import { useUnreadCount } from "@/features/notifications/hooks/useUnreadCount";
import { OwnerNavItem } from "../Dashbored/types/dashboard.types";
import { LogoutModal } from "./LogoutModal";

interface OwnerSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const OWNER_NAV_ITEMS: OwnerNavItem[] = [
  {
    title: "Overview",
    href: "/owner",
    icon: LayoutGrid,
    exact: true,
  },
  {
    title: "Bookings",
    href: "/owner/bookings",
    icon: Ticket,
  },
  {
    title: "Calendar",
    href: "/owner/calendar",
    icon: Calendar,
  },
  {
    title: "Earnings",
    href: "/owner/earnings",
    icon: Banknote,
  },
  {
    title: "My Venue",
    href: "/owner/venues",
    icon: Store,
    isDividerAfter: true,
  },
  {
    title: "Notifications",
    href: "/owner/notifications",
    icon: Bell,
  },
  {
    title: "Profile & Settings",
    href: "/owner/settings",
    icon: Settings,
  },
];

export function OwnerSidebar({ mobileOpen = false, onCloseMobile }: OwnerSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const { data: authData } = useCurrentUser();
  const logoutMutation = useLogoutMutation();
  const { data: summary } = useOwnerDashboardSummary();
  const { data: unreadNotifications = 0 } = useUnreadCount(Boolean(authData?.user));

  const user = authData?.user;
  const displayName =
    user?.fullName ||
    user?.userName ||
    (user?.email ? user.email.split("@")[0] : "Host");
  const initials =
    (user?.fullName || displayName)
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "H";

  const pendingCount = summary?.kpis?.pending?.value ?? summary?.pendingBookings ?? 0;

  const handleConfirmLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      toast.success("Signed out", {
        description: "You have been signed out of the Host Console.",
      });
      router.push("/login");
    } catch (err: any) {
      toast.error("Logout failed", {
        description: err?.message || "Something went wrong while signing out.",
      });
    } finally {
      setIsLogoutOpen(false);
    }
  };

  const isLinkActive = (href: string, exact?: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white select-none">
      {/* Brand Header */}
      <div className="px-5 pt-6 pb-4 sm:pt-7 sm:pb-5 flex items-center justify-between">
        <Link
          href="/owner"
          className="inline-block"
          onClick={onCloseMobile}
        >
          <span className="font-serif text-[26px] font-bold tracking-tight text-[#1D1B19] inline-flex items-baseline leading-none">
            Venuo<span className="text-[#C8372D]">.</span>
          </span>
        </Link>

        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-[#6B655D] hover:text-[#1D1B19] hover:bg-[#FAF8F5] transition-colors lg:hidden"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav
        className="flex-1 px-3.5 py-1 space-y-1 overflow-y-auto"
        aria-label="Owner dashboard"
      >
        {OWNER_NAV_ITEMS.map((item) => {
          const active = isLinkActive(item.href, item.exact);
          const IconComponent = item.icon;

          const badgeCount =
            item.title === "Bookings"
              ? pendingCount
              : item.title === "Notifications"
              ? unreadNotifications
              : 0;

          return (
            <React.Fragment key={item.title}>
              <Link
                href={item.href}
                onClick={onCloseMobile}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] transition-all duration-150 ${
                  active
                    ? "bg-[#FDEDEA] text-[#1D1B19] font-semibold"
                    : "text-[#3A3631] hover:text-[#1D1B19] hover:bg-[#FAF8F5] font-medium"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <IconComponent
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      active
                        ? "text-[#C8372D]"
                        : "text-[#3A3631] group-hover:text-[#1D1B19]"
                    }`}
                    strokeWidth={active ? 2.2 : 1.8}
                  />
                  <span className="truncate">{item.title}</span>
                </div>

                {badgeCount > 0 && (
                  <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full bg-[#C8372D] text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                    {badgeCount > 99 ? "99+" : badgeCount}
                  </span>
                )}
              </Link>

              {item.isDividerAfter && (
                <div className="py-2 px-1">
                  <div className="border-t border-[#ECE7E0]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Back to landing page + Bottom User Profile Card */}
      <div className="p-3.5 border-t border-[#ECE7E0] bg-white shrink-0 space-y-2.5">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-[#ECE7E0] bg-[#FAF8F5] text-[13px] font-medium text-[#3A3631] hover:border-[#D9D2C8] hover:text-[#1D1B19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8372D]/30 transition-colors"
        >
          <Home className="w-4 h-4 shrink-0 text-[#C8372D]" />
          <span className="truncate">Back to site</span>
        </Link>

        <div className="flex items-center gap-2.5 p-2 rounded-xl border border-[#ECE7E0] bg-white hover:border-[#D9D2C8] transition-colors">
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover shrink-0 ring-1 ring-coral-200"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-[#7B3FA0] text-white font-bold text-sm flex items-center justify-center shrink-0">
              {initials}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-[#1D1B19] truncate leading-tight">
              {displayName}
            </p>
            <p className="text-[11.5px] text-[#6B655D] truncate leading-tight mt-0.5">
              Host Console
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsLogoutOpen(true)}
            title="Sign out"
            aria-label="Sign out of Host Console"
            className="p-1.5 rounded-lg text-[#8E847C] hover:text-[#C8372D] hover:bg-[#FDEDEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8372D]/35 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed sticky) */}
      <aside className="hidden lg:block w-[244px] shrink-0 border-r border-[#ECE7E0] bg-white h-screen sticky top-0 z-30">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 left-0 w-[260px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out animate-in slide-in-from-left">
            {navContent}
          </div>
        </div>
      )}

      <LogoutModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        onConfirm={handleConfirmLogout}
        isLoading={logoutMutation.isPending}
        userEmail={user?.email}
      />
    </>
  );
}
