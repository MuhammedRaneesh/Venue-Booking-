"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";

export interface PublicVenue {
  _id: string;
  venueName: string;
  description?: string;
  category?: string;
  capacity?: number;
  pricing?: {
    pricePerHour?: number;
    pricePerDay?: number;
  };
  photos?: string[];
  location?: {
    address?: {
      place?: string;
      city?: string;
      district?: string;
      state?: string;
      pincode?: string;
    };
  };
  averageRating?: number;
  totalReviews?: number;
  isFeatured?: boolean;
}

export interface PublicVenueParams {
  search?: string;
  category?: string;
  city?: string;
  district?: string;
  minCapacity?: number;
  sort?: "price_asc" | "price_desc" | "rating" | "newest";
  page?: number;
  limit?: number;
}

export interface PublicVenuesResponse {
  success?: boolean;
  venue?: PublicVenue[];
  venues?: PublicVenue[];
  totalCount?: number;
}

export async function fetchPublicVenues(
  params: PublicVenueParams = {}
): Promise<PublicVenue[]> {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== ""
    )
  );

  const response = await apiClient.get<PublicVenuesResponse>("/venues", {
    params: cleanParams,
  });

  return response.data?.venues ?? response.data?.venue ?? [];
}

export function usePublicVenues(params: PublicVenueParams = {}) {
  return useQuery<PublicVenue[], Error>({
    queryKey: ["venues", "public", params],
    queryFn: () => fetchPublicVenues(params),
    staleTime: 2 * 60 * 1000,
    retry: 1,
  });
}
