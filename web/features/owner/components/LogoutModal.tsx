"use client";

import React, { useEffect, useRef } from "react";
import { Loader2, LogOut, X } from "lucide-react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  isLoading?: boolean;
  userEmail?: string;
}

export function LogoutModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  userEmail,
}: LogoutModalProps) {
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
      aria-labelledby="logout-modal-title"
      aria-describedby="logout-modal-description"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-sm animate-in fade-in duration-150"
        onClick={() => {
          if (!isLoading) onClose();
        }}
        aria-hidden="true"
      />

      {/* Modal surface */}
      <div className="relative z-10 w-full max-w-[420px] rounded-2xl border border-[#ECE7E0] bg-white p-6 sm:p-7 text-[#1D1B19] shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="absolute right-5 top-5 rounded-lg p-1.5 text-[#7A7169] transition-colors hover:bg-[#FAF8F5] hover:text-[#1D1B19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8372D]/35 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Close sign out dialog"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-8">
          <h2
            id="logout-modal-title"
            className="font-serif text-[22px] font-semibold tracking-tight text-[#1D1B19] leading-snug"
          >
            Sign out of Host Console
          </h2>

          <p
            id="logout-modal-description"
            className="mt-2.5 text-[13.5px] leading-relaxed text-[#6B655D]"
          >
            You will need to sign in again to manage your venues, bookings, and earnings.
          </p>
        </div>

        {userEmail && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#ECE7E0] bg-[#FAF8F5] px-3.5 py-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#C8372D]" aria-hidden="true" />
            <p className="truncate text-[12.5px] text-[#6B655D]">
              Signed in as <span className="font-medium text-[#1D1B19]">{userEmail}</span>
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#ECE7E0] pt-5">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="h-10 rounded-full border border-[#D9D2C8] bg-white px-5 text-[13px] font-medium text-[#3A3631] transition-colors hover:bg-[#FAF8F5] hover:text-[#1D1B19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8372D]/35 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#C8372D] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#B02E25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8372D]/45 disabled:cursor-not-allowed disabled:opacity-60"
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
