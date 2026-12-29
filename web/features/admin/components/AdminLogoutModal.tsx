"use client";

import React, { useEffect, useRef } from "react";
import { Loader2, LogOut, X } from "lucide-react";

interface AdminLogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  isLoading?: boolean;
  userEmail?: string;
}

export function AdminLogoutModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  userEmail,
}: AdminLogoutModalProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    cancelButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-logout-title"
      aria-describedby="admin-logout-description"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
        onClick={() => {
          if (!isLoading) onClose();
        }}
        aria-hidden="true"
      />

      {/* Modal surface */}
      <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-[#26231E] bg-[#0D0C0A] p-6 sm:p-7 text-[#F5F2EB] shadow-2xl shadow-black/90 animate-in fade-in zoom-in-95 duration-150">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="absolute right-5 top-5 rounded-lg p-1.5 text-[#9A9386] transition-colors hover:bg-[#1A1814] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]/50 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Close sign out dialog"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-8">
          <h2
            id="admin-logout-title"
            className="font-serif text-[22px] font-semibold tracking-tight text-[#F5F2EB] leading-snug"
          >
            Sign out of Admin Console
          </h2>
          <p
            id="admin-logout-description"
            className="mt-2.5 text-[13.5px] leading-relaxed text-[#9A9386]"
          >
            You will need to sign in again to manage users, venues, applications, and bookings.
          </p>
        </div>

        {userEmail && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#1E1C18] bg-[#141310] px-3.5 py-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#D6B77A]" aria-hidden="true" />
            <p className="truncate text-[12.5px] text-[#B8B0A2]">
              Signed in as <span className="font-medium text-[#F5F2EB]">{userEmail}</span>
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#1E1C18] pt-5">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="h-10 rounded-lg border border-[#2C2822] bg-transparent px-4 text-[13px] font-medium text-[#CFC8BC] transition-colors hover:bg-[#191713] hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#B84A4A] px-5 text-[13px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#C95858] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D16B6B]/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing out</span>
              </>
            ) : (
              <>
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
