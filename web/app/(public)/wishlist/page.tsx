"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Heart, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";

interface WishlistVenue {
  _id: string;
  venueName: string;
  category?: string;
  capacity?: number;
  pricing?: {
    pricePerDay?: number;
    pricePerHour?: number;
  };
  photos?: string[];
}

interface WishlistEntry {
  _id: string;
  venueId: WishlistVenue | null;
}

const WISHLIST_KEY = ["wishlist"] as const;

function formatPrice(pricing?: { pricePerDay?: number; pricePerHour?: number }) {
  const perDay = pricing?.pricePerDay ?? 0;
  const perHour = pricing?.pricePerHour ?? 0;
  if (perDay > 0) return `₹${perDay.toLocaleString("en-IN")}/day`;
  if (perHour > 0) return `₹${perHour.toLocaleString("en-IN")}/hr`;
  return "On request";
}

function WishlistContent() {
  const queryClient = useQueryClient();
  const { data: userData } = useCurrentUser();
  const userId = userData?.user?._id;

  const {
    data: entries = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<WishlistEntry[]>({
    queryKey: WISHLIST_KEY,
    queryFn: async () => {
      const response = await apiClient.get<{
        success: boolean;
        data: WishlistEntry[];
      }>("/wishlist");
      return Array.isArray(response.data?.data) ? response.data.data : [];
    },
    enabled: Boolean(userId),
    staleTime: 60 * 1000,
  });

  const removeMutation = useMutation({
    mutationFn: async (venueId: string) => {
      await apiClient.delete(`/wishlist/remove/${venueId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WISHLIST_KEY });
      toast.success("Removed from saved venues.");
    },
    onError: () => {
      toast.error("Could not remove venue from wishlist.");
    },
  });

  const items = entries.filter(
    (entry): entry is { _id: string; venueId: WishlistVenue } =>
      Boolean(entry.venueId && entry.venueId._id)
  );

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-border gap-4 mb-8">
        <div>
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-tight font-bold tracking-[-0.02em] text-foreground">
            Saved venues
          </h1>
          <p className="text-[14px] text-muted-foreground mt-1">
            Keep track of spaces you want to compare for your event.
          </p>
        </div>

        {items.length > 0 && (
          <Link
            href="/venues"
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#d6d3d1] bg-white px-5 text-[13.5px] font-medium text-[#1c1917] shadow-[0_1px_2px_rgba(28,25,23,0.05)] hover:bg-[#fafaf9] transition-colors w-fit"
          >
            Explore more venues
          </Link>
        )}
      </div>

      {isLoading && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-busy="true"
          aria-label="Loading saved venues"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-[310px] rounded-2xl border border-border bg-muted/60 animate-pulse"
            />
          ))}
        </div>
      )}

      {!isLoading && isError && (
        <div className="rounded-2xl border border-border bg-card p-10 text-center max-w-lg mx-auto">
          <p className="text-[15px] font-semibold text-foreground">
            Could not load saved venues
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

      {!isLoading && !isError && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ venueId: venue }) => (
            <article
              key={venue._id}
              className="group bg-card border border-border rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-foreground/25"
            >
              <div className="relative aspect-[16/10] w-full bg-muted overflow-hidden">
                {venue.photos?.[0] ? (
                  <Image
                    src={venue.photos[0]}
                    alt={venue.venueName}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <Building2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => removeMutation.mutate(venue._id)}
                  disabled={removeMutation.isPending}
                  aria-label={`Remove ${venue.venueName} from saved venues`}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-destructive hover:bg-destructive-soft transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {venue.category && (
                    <span className="text-[12px] font-medium text-primary">
                      {venue.category}
                    </span>
                  )}
                  <h2 className="font-serif text-[19px] font-semibold text-foreground leading-snug mt-0.5 line-clamp-1">
                    {venue.venueName}
                  </h2>
                  {(venue.capacity ?? 0) > 0 && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-foreground tabular-nums">
                      <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        Up to {venue.capacity!.toLocaleString("en-IN")} guests
                      </span>
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                  <span className="font-semibold text-foreground text-[14.5px] tabular-nums">
                    {formatPrice(venue.pricing)}
                  </span>

                  <Link
                    href={`/venues?search=${encodeURIComponent(venue.venueName)}`}
                    className="h-9 px-4 rounded-full bg-[#d93832] hover:bg-[#c02d28] text-white text-[13px] font-semibold inline-flex items-center justify-center transition-colors"
                  >
                    View venue
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && (
        <div className="text-center py-16 bg-muted/40 border border-border rounded-2xl p-8 max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground mx-auto mb-4">
            <Heart className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[22px] font-semibold text-foreground mb-1.5">
            Your wishlist is empty
          </h2>
          <p className="text-[13.5px] text-muted-foreground mb-6">
            Save venues while browsing to compare them here later.
          </p>
          <Link
            href="/venues"
            className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-[#d93832] hover:bg-[#c02d28] text-white text-[13.5px] font-semibold transition-colors"
          >
            Browse venues
          </Link>
        </div>
      )}
    </div>
  );
}

export default function WishlistPage() {
  return (
    <ProtectedRoute>
      <WishlistContent />
    </ProtectedRoute>
  );
}
