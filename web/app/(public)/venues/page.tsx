"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  Users,
  Star,
  Check,
  Heart,
  SlidersHorizontal,
  ArrowRight,
  Building2,
} from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { usePublicVenues } from "@/hooks/usePublicVenues";
import { DatePickerField } from "@/components/search/DatePickerField";
import { LocationPickerField } from "@/components/search/LocationPickerField";

function VenuesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") || "";
  const urlCity = searchParams.get("city") || searchParams.get("location") || "";
  const urlCategory = searchParams.get("category") || searchParams.get("type") || "";
  const urlGuests = searchParams.get("minCapacity") || searchParams.get("guests") || "";
  const urlDate = searchParams.get("date") || "";

  const [searchDraft, setSearchDraft] = useState(urlSearch);
  const [cityDraft, setCityDraft] = useState(urlCity);
  const [guestsDraft, setGuestsDraft] = useState(urlGuests);
  const [dateDraft, setDateDraft] = useState(urlDate);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const { data: apiCategories = [] } = useCategories();
  const categoryList = apiCategories.map((c) => c.name);

  const parsedGuests = Number(urlGuests);
  const {
    data: venues = [],
    isLoading,
    isError,
    refetch,
  } = usePublicVenues({
    search: urlSearch || undefined,
    city: urlCity || undefined,
    category: urlCategory || undefined,
    minCapacity: parsedGuests > 0 ? parsedGuests : undefined,
    limit: 24,
    page: 1,
  });

  const applyParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("location");
    params.delete("type");
    params.delete("guests");

    Object.entries(updates).forEach(([key, value]) => {
      const trimmed = value.trim();
      if (trimmed) {
        params.set(key, trimmed);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.replace(query ? `/venues?${query}` : "/venues");
  };

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyParams({
      search: searchDraft,
      city: cityDraft,
      minCapacity: guestsDraft,
      date: dateDraft,
    });
  };

  const handleReset = () => {
    setSearchDraft("");
    setCityDraft("");
    setGuestsDraft("");
    setDateDraft("");
    router.replace("/venues");
  };

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const hasActiveFilters = Boolean(
    urlSearch || urlCity || urlCategory || urlGuests || urlDate
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
          Explore venues across Kerala
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
          Filter reviewed auditoriums, wedding halls, and open-air spaces by city, date, guest count, and category.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border rounded-2xl p-4 mb-8 shadow-xs space-y-4">
        <form
          onSubmit={handleFilterSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3"
        >
          <div className="relative lg:col-span-4">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search venue name..."
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/25 focus:border-ring"
            />
          </div>

          <LocationPickerField
            value={cityDraft}
            onChange={setCityDraft}
            variant="field"
            placeholder="City or district"
            className="lg:col-span-2"
          />

          <DatePickerField
            value={dateDraft}
            onChange={setDateDraft}
            variant="field"
            placeholder="Event date"
            align="center"
            className="lg:col-span-2"
          />

          <div className="relative lg:col-span-2">
            <Users className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="number"
              min={1}
              placeholder="Guests"
              value={guestsDraft}
              onChange={(e) => setGuestsDraft(e.target.value)}
              className="w-full h-11 pl-9 pr-3 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground tabular-nums focus:outline-none focus:ring-2 focus:ring-ring/25 focus:border-ring"
            />
          </div>

          <button
            type="submit"
            className="lg:col-span-2 h-11 rounded-lg bg-primary hover:bg-coral-700 text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Apply</span>
          </button>
        </form>

        {/* Live Category Pills */}
        {categoryList.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-1">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground shrink-0 mr-1" />
            <button
              type="button"
              onClick={() => applyParams({ category: "" })}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                !urlCategory
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground/80 hover:bg-border"
              }`}
            >
              All
            </button>
            {categoryList.map((cat) => {
              const active = urlCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => applyParams({ category: cat })}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground/80 hover:bg-border"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results meta */}
      <div className="flex items-center justify-between gap-4 mb-5 text-sm text-muted-foreground">
        <p>
          {isLoading
            ? "Loading venues..."
            : isError
            ? "Unable to load venues"
            : `${venues.length} ${venues.length === 1 ? "venue" : "venues"} found`}
          {urlCity ? ` in ${urlCity}` : ""}
          {urlCategory ? ` · ${urlCategory}` : ""}
          {parsedGuests > 0 ? ` · ${parsedGuests}+ guests` : ""}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-primary hover:text-coral-700 cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[340px] rounded-2xl bg-muted animate-pulse" />
          ))}
        </div>
      )}

      {/* Error */}
      {!isLoading && isError && (
        <div className="text-center py-16 bg-card border border-border rounded-2xl p-8">
          <p className="font-serif text-xl font-bold text-foreground">
            Couldn&apos;t load venues
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Check that the backend server is running and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold cursor-pointer hover:bg-coral-700 transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {/* Real Database Venues Grid */}
      {!isLoading && !isError && venues.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {venues.map((venue) => {
            const isSaved = savedIds.includes(venue._id);
            const city = venue.location?.address?.city || "Kerala";
            const district = venue.location?.address?.district || "";
            const pricePerDay = venue.pricing?.pricePerDay || 0;
            const pricePerHour = venue.pricing?.pricePerHour || 0;

            return (
              <div
                key={venue._id}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-input hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  {venue.photos?.[0] ? (
                    <Image
                      src={venue.photos[0]}
                      alt={venue.venueName}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <Building2 className="h-9 w-9" aria-hidden="true" />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => toggleWishlist(venue._id, e)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-foreground hover:text-coral-500 shadow-xs transition-colors z-10 cursor-pointer"
                    aria-label="Save to wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved ? "fill-coral-500 text-coral-500" : ""
                      }`}
                    />
                  </button>

                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-semibold text-emerald-700 flex items-center gap-1 shadow-xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Approved</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                      {venue.category && (
                        <span className="font-medium text-coral-700 bg-coral-100/70 px-2 py-0.5 rounded-md">
                          {venue.category}
                        </span>
                      )}
                      {(venue.averageRating ?? 0) > 0 && (
                        <div className="flex items-center gap-1 text-foreground font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{venue.averageRating}</span>
                          {(venue.totalReviews ?? 0) > 0 && (
                            <span className="text-muted-foreground font-normal">
                              ({venue.totalReviews})
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {venue.venueName}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        <span>
                          {district && district !== city ? `${city}, ${district}` : city}
                        </span>
                      </div>
                      {(venue.capacity ?? 0) > 0 && (
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>
                            Up to {(venue.capacity ?? 0).toLocaleString("en-IN")} guests
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground block">
                        {pricePerDay > 0 ? "Daily rate" : pricePerHour > 0 ? "Hourly rate" : "Pricing"}
                      </span>
                      <span className="text-lg font-bold text-primary tabular-nums">
                        {pricePerDay > 0
                          ? `₹${pricePerDay.toLocaleString("en-IN")}`
                          : pricePerHour > 0
                          ? `₹${pricePerHour.toLocaleString("en-IN")}`
                          : "On request"}
                      </span>
                      {(pricePerDay > 0 || pricePerHour > 0) && (
                        <span className="text-xs text-muted-foreground ml-0.5">
                          {pricePerDay > 0 ? "/day" : "/hr"}
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/onboarding/application?venue=${venue._id}`}
                      className="h-9 px-4 rounded-lg bg-primary hover:bg-coral-700 text-primary-foreground text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <span>Request Date</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Honest Empty State */}
      {!isLoading && !isError && venues.length === 0 && (
        <div className="text-center py-16 bg-card border border-border rounded-2xl p-8">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral-100 text-primary">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="font-serif text-xl font-bold text-foreground">
            {hasActiveFilters ? "No matching venues found" : "No approved venues yet"}
          </p>
          <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
            {hasActiveFilters
              ? "Try adjusting your search query or clearing filters."
              : "Approved venue listings added by hosts will appear here automatically."}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold cursor-pointer hover:bg-coral-700 transition-colors"
              >
                Reset filters
              </button>
            ) : (
              <Link
                href="/onboarding/application"
                className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-coral-700 transition-colors"
              >
                List your venue
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function VenuesPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="h-10 w-72 rounded-lg bg-muted animate-pulse mb-4" />
          <div className="h-24 w-full rounded-2xl bg-muted animate-pulse mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[340px] rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      }
    >
      <VenuesContent />
    </Suspense>
  );
}
