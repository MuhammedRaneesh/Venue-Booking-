"use client";

import React from "react";
import Link from "next/link";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { cn } from "@/lib/utils";

interface OwnerActionButtonProps {
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * Renders "Open host console" only for signed-in venue owners;
 * all other visitors (guests, regular users, admins, signed-out) see "List your venue".
 */
export function OwnerActionButton({
  variant = "secondary",
  className,
}: OwnerActionButtonProps) {
  const { data } = useCurrentUser();
  const isOwner = data?.user?.role === "venue_owner";

  const href = isOwner ? "/owner" : "/onboarding/application";
  const label = isOwner ? "Open host console" : "List your venue";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-lg px-6 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-150 whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary"
          ? "bg-[#d93832] text-white shadow-[0_1px_2px_rgba(28,25,23,0.14),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[#c02d28] hover:shadow-[0_4px_12px_-3px_rgba(217,56,50,0.42),inset_0_1px_0_rgba(255,255,255,0.2)] active:bg-[#a62420]"
          : "border border-[#d6d3d1] bg-white text-[#1c1917] shadow-[0_1px_2px_rgba(28,25,23,0.05)] hover:border-[#a8a29e] hover:bg-[#fafaf9] active:bg-[#f5f5f4]",
        className
      )}
    >
      {label}
    </Link>
  );
}
