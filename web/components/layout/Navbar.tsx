"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  User as UserIcon,
  LogOut,
  Sparkles,
  LayoutDashboard,
  Calendar,
  Heart,
  Bell,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { useCurrentUser, useLogoutMutation } from "@/features/auth/hooks/useAuth";
import { useUnreadCount } from "@/features/notifications/hooks/useUnreadCount";
import { useNotificationSocket } from "@/features/notifications/hooks/useNotificationSocket";
import { VENUO_EASE } from "@/components/landing/MotionPrimitives";
import { toast } from "sonner";

type Cta =
  | { kind: "link"; label: string; href: string }
  | { kind: "pending"; label: string };

function formatBadge(count: number) {
  return count > 9 ? "9+" : String(count);
}

function CtaButton({
  cta,
  fullWidth = false,
  onNavigate,
}: {
  cta: Cta;
  fullWidth?: boolean;
  onNavigate?: () => void;
}) {
  const width = fullWidth ? "w-full justify-center" : "";
  const height = fullWidth ? "h-10" : "h-9";

  if (cta.kind === "pending") {
    return (
      <span
        className={`${height} px-4 rounded-full bg-coral-50 text-coral-700 border border-coral-200/80 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-default select-none whitespace-nowrap ${width}`}
        aria-disabled="true"
      >
        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
        {cta.label}
      </span>
    );
  }

  return (
    <Link
      href={cta.href}
      onClick={onNavigate}
      className={`${height} px-[18px] rounded-full bg-[#d93832] hover:bg-[#c02d28] active:bg-[#a62420] text-white text-[13.5px] font-semibold tracking-[-0.01em] inline-flex items-center justify-center shadow-[0_1px_2px_rgba(28,25,23,0.14),inset_0_1px_0_rgba(255,255,255,0.18)] hover:shadow-[0_4px_12px_-3px_rgba(217,56,50,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-150 whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${width}`}
    >
      {cta.label}
    </Link>
  );
}

function IconLink({
  href,
  label,
  onClick,
  children,
}: {
  href: string;
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      onClick={onClick}
      className="relative w-9 h-9 rounded-full flex items-center justify-center text-foreground/75 hover:text-foreground hover:bg-[#f4f3f1] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </Link>
  );
}

function NotificationIcon({
  count,
  href = "/notifications",
  onClick,
}: {
  count: number;
  href?: string;
  onClick?: () => void;
}) {
  return (
    <IconLink
      href={href}
      label={count > 0 ? `Notifications, ${count} unread` : "Notifications"}
      onClick={onClick}
    >
      <Bell className="w-[18px] h-[18px]" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-primary text-white text-[10px] font-bold leading-[16px] text-center ring-2 ring-background">
          {formatBadge(count)}
        </span>
      )}
    </IconLink>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data, isLoading: isAuthLoading } = useCurrentUser();
  const user = data?.user;
  const logoutMutation = useLogoutMutation();

  const isOwner = user?.role === "venue_owner";
  const isAdmin = user?.role === "admin";
  const displayName: string =
    user?.fullName ||
    user?.userName ||
    (user?.email ? user.email.split("@")[0] : "User");
  const initials =
    (user?.fullName || displayName)
      .trim()
      .split(/\s+/)
      .map((w: string) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const { data: unreadCount = 0 } = useUnreadCount(Boolean(user));
  useNotificationSocket(user?._id);
  const notificationsHref = isAdmin ? "/admin/notifications" : "/notifications";

  const cta: Cta = !user
    ? { kind: "link", label: "List your venue", href: "/list-space" }
    : isAdmin
    ? { kind: "link", label: "Admin panel", href: "/admin" }
    : isOwner
    ? { kind: "link", label: "Dashboard", href: "/owner" }
    : user.ownerStatus === "PENDING"
    ? { kind: "pending", label: "Application pending" }
    : { kind: "link", label: "List your venue", href: "/onboarding/application" };

  const navLinks = [
    { label: "Explore venues", href: "/venues" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For owners", href: isOwner ? "/owner" : "/onboarding/application" },
  ];

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const activeNavLabel = navLinks.find((l) => isLinkActive(l.href))?.label ?? null;
  const indicatorTarget = hoveredNav ?? activeNavLabel;

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success("Signed out successfully", {
          description: "You have been safely signed out.",
        });
        closeMenus();
        router.push("/");
      },
      onError: (err) => {
        toast.error("Sign out failed", {
          description: err.message || "Please try again.",
        });
      },
    });
  };

  const menuItemClass =
    "flex items-center gap-2.5 px-3 py-2 text-[13.5px] text-foreground/80 hover:text-foreground hover:bg-muted rounded-xl transition-colors font-medium";

  const avatar = (size: string, text: string) =>
    user?.profileImage ? (
      <img
        src={user.profileImage}
        alt={displayName}
        referrerPolicy="no-referrer"
        className={`${size} rounded-full object-cover`}
      />
    ) : (
      <div
        className={`${size} rounded-full bg-foreground text-background ${text} font-semibold flex items-center justify-center tracking-wider`}
      >
        {initials}
      </div>
    );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-[0_4px_20px_-14px_rgba(28,25,23,0.18)]"
          : "bg-background border-b border-border/80"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              onClick={closeMenus}
              className="font-serif text-[23px] sm:text-[25px] font-bold tracking-tight text-foreground hover:opacity-85 transition-opacity select-none inline-flex items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
              aria-label="Venuo Home"
            >
              Venuo
              <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            </Link>
          </div>

          {/* Center Navigation — sliding Framer Motion underline */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-7"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              const showUnderline = indicatorTarget === link.label;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenus}
                  onMouseEnter={() => setHoveredNav(link.label)}
                  onFocus={() => setHoveredNav(link.label)}
                  onBlur={() => setHoveredNav(null)}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[14px] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:text-primary ${
                    active
                      ? "text-foreground font-semibold"
                      : showUnderline
                      ? "text-foreground font-medium"
                      : "text-muted-foreground font-medium"
                  }`}
                >
                  <span>{link.label}</span>
                  {showUnderline && (
                    <motion.span
                      layoutId="navbar-link-underline"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className={`absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full ${
                        active ? "bg-primary" : "bg-primary/70"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center justify-end shrink-0 gap-2">
            {isAuthLoading ? (
              <div className="flex items-center gap-2 animate-pulse" aria-hidden="true">
                <div className="h-9 w-28 rounded-lg bg-muted" />
                <div className="w-9 h-9 rounded-lg bg-muted" />
              </div>
            ) : user ? (
              <>
                <IconLink href="/wishlist" label="Wishlist" onClick={closeMenus}>
                  <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
                </IconLink>
                <NotificationIcon count={unreadCount} href={notificationsHref} onClick={closeMenus} />

                <span className="h-5 w-px bg-border mx-0.5" aria-hidden="true" />

                <CtaButton cta={cta} onNavigate={closeMenus} />

                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="h-9 pl-1 pr-3 rounded-full border border-[#d6d3d1] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.05)] hover:border-[#a8a29e] hover:bg-[#fafaf9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-150 flex items-center gap-2 cursor-pointer"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-label="User account menu"
                  >
                    {avatar("w-7 h-7", "text-[11px]")}
                    <span className="hidden sm:inline-block text-[13px] font-medium text-foreground max-w-[100px] truncate">
                      {displayName.split(" ")[0]}
                    </span>
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: VENUO_EASE }}
                        className="absolute right-0 mt-2.5 w-60 bg-background rounded-2xl border border-border shadow-lg p-1.5 z-50 origin-top-right"
                      >
                        <div className="px-3.5 py-3 rounded-xl bg-muted/60 border border-border/60 mb-1">
                          <p className="text-[13.5px] font-semibold text-foreground truncate">
                            {displayName}
                          </p>
                          <p className="text-[12px] text-muted-foreground truncate mt-0.5">
                            {user.email}
                          </p>
                          {isOwner && (
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-coral-50 text-coral-700">
                              <Sparkles className="w-3 h-3" /> Venue Owner
                            </span>
                          )}
                          {isAdmin && (
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-coral-50 text-coral-700">
                              <ShieldCheck className="w-3 h-3" /> Admin
                            </span>
                          )}
                          {!isOwner && !isAdmin && (
                            <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-700 border border-neutral-200/60">
                              <UserIcon className="w-3 h-3 text-neutral-500" /> Member
                            </span>
                          )}
                        </div>

                        <div className="space-y-0.5 py-0.5">
                          <Link href="/profile" role="menuitem" onClick={closeMenus} className={menuItemClass}>
                            <UserIcon className="w-4 h-4 text-muted-foreground" />
                            Profile
                          </Link>
                          {isAdmin ? (
                            <Link href="/admin" role="menuitem" onClick={closeMenus} className={menuItemClass}>
                              <ShieldCheck className="w-4 h-4 text-muted-foreground" />
                              Admin Panel
                            </Link>
                          ) : isOwner ? (
                            <Link href="/owner" role="menuitem" onClick={closeMenus} className={menuItemClass}>
                              <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                              Owner Dashboard
                            </Link>
                          ) : (
                            <Link href="/booking" role="menuitem" onClick={closeMenus} className={menuItemClass}>
                              <Calendar className="w-4 h-4 text-muted-foreground" />
                              My Bookings
                            </Link>
                          )}
                          <Link href="/wishlist" role="menuitem" onClick={closeMenus} className={menuItemClass}>
                            <Heart className="w-4 h-4 text-muted-foreground" />
                            Wishlist
                          </Link>
                          <Link
                            href={notificationsHref}
                            role="menuitem"
                            onClick={closeMenus}
                            className={`${menuItemClass} justify-between`}
                          >
                            <span className="flex items-center gap-2.5">
                              <Bell className="w-4 h-4 text-muted-foreground" />
                              Notifications
                            </span>
                            {unreadCount > 0 && (
                              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-coral-600 text-white text-[11px] font-bold leading-5 text-center">
                                {formatBadge(unreadCount)}
                              </span>
                            )}
                          </Link>
                        </div>

                        <div className="border-t border-border mt-1 pt-1">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2.5 px-3 py-2 text-[13.5px] text-coral-700 hover:bg-coral-50 rounded-xl transition-colors font-medium cursor-pointer"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/login"
                  className="h-9 px-3.5 rounded-full text-[13.5px] font-medium text-[#44403c] hover:text-[#1c1917] hover:bg-[#f4f3f1] inline-flex items-center transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="h-9 px-4 rounded-full border border-[#d6d3d1] bg-white text-[#1c1917] shadow-[0_1px_2px_rgba(28,25,23,0.05)] hover:border-[#a8a29e] hover:bg-[#fafaf9] active:bg-[#f5f5f4] text-[13.5px] font-medium tracking-[-0.01em] inline-flex items-center transition-all duration-150 whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Sign up
                </Link>
                <div className="pl-0.5">
                  <CtaButton cta={cta} />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 md:hidden">
            {user && (
              <>
                <IconLink href="/wishlist" label="Wishlist" onClick={closeMenus}>
                  <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
                </IconLink>
                <NotificationIcon count={unreadCount} href={notificationsHref} onClick={closeMenus} />
              </>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="ml-1 w-9 h-9 inline-flex items-center justify-center rounded-lg text-foreground hover:bg-muted border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: VENUO_EASE }}
            className="md:hidden overflow-hidden border-t border-border bg-background shadow-lg"
          >
            <div className="px-6 pt-4 pb-6 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
              <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMenus}
                      aria-current={active ? "page" : undefined}
                      className={`px-3 py-2.5 rounded-xl text-[15px] font-medium transition-colors ${
                        active ? "text-coral-700 bg-coral-50 font-semibold" : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-border pt-4">
                {isAuthLoading ? (
                  <div className="space-y-3 animate-pulse" aria-hidden="true">
                    <div className="h-14 w-full rounded-xl bg-muted/60" />
                    <div className="h-10 w-full rounded-full bg-muted/60" />
                  </div>
                ) : user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 px-3 py-2.5 bg-muted/60 rounded-xl border border-border/60">
                      {avatar("w-10 h-10", "text-[13px]")}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {displayName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-1">
                      <Link href="/profile" onClick={closeMenus} className={menuItemClass}>
                        <UserIcon className="w-4 h-4 text-muted-foreground" />
                        Profile
                      </Link>
                      {isAdmin ? (
                        <Link href="/admin" onClick={closeMenus} className={menuItemClass}>
                          <ShieldCheck className="w-4 h-4 text-muted-foreground" />
                          Admin Panel
                        </Link>
                      ) : isOwner ? (
                        <Link href="/owner" onClick={closeMenus} className={menuItemClass}>
                          <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                          Owner Dashboard
                        </Link>
                      ) : (
                        <Link href="/booking" onClick={closeMenus} className={menuItemClass}>
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          My Bookings
                        </Link>
                      )}
                      <Link href="/wishlist" onClick={closeMenus} className={menuItemClass}>
                        <Heart className="w-4 h-4 text-muted-foreground" />
                        Wishlist
                      </Link>
                      <Link
                        href={notificationsHref}
                        onClick={closeMenus}
                        className={`${menuItemClass} justify-between`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Bell className="w-4 h-4 text-muted-foreground" />
                          Notifications
                        </span>
                        {unreadCount > 0 && (
                          <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-coral-600 text-white text-[11px] font-bold leading-5 text-center">
                            {formatBadge(unreadCount)}
                          </span>
                        )}
                      </Link>
                    </div>

                    <CtaButton cta={cta} fullWidth onNavigate={closeMenus} />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 w-full py-2 text-sm text-coral-700 hover:bg-coral-50 rounded-xl transition-colors font-medium cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href="/login"
                        onClick={closeMenus}
                        className="flex items-center justify-center w-full h-10 text-[13.5px] font-medium text-[#1c1917] border border-[#e6e4e1] bg-[#f7f7f6] rounded-full hover:bg-[#eeecea] transition-colors"
                      >
                        Log in
                      </Link>
                      <Link
                        href="/register"
                        onClick={closeMenus}
                        className="flex items-center justify-center w-full h-10 text-[13.5px] font-medium text-[#1c1917] border border-[#d6d3d1] bg-white shadow-[0_1px_2px_rgba(28,25,23,0.05)] rounded-full hover:bg-[#fafaf9] transition-colors"
                      >
                        Sign up
                      </Link>
                    </div>
                    <CtaButton cta={cta} fullWidth onNavigate={closeMenus} />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
