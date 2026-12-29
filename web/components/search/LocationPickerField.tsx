"use client";

import React, { useMemo, useRef, useState } from "react";
import { MapPin, Navigation, Search, X } from "lucide-react";
import {
  KERALA_LOCATIONS,
  type KeralaLocationOption,
} from "@/lib/landing-data";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface LocationPickerFieldProps {
  value: string;
  onChange: (value: string) => void;
  variant?: "hero" | "field";
  label?: string;
  placeholder?: string;
  className?: string;
}

function matchesLocation(item: KeralaLocationOption, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (item.label.toLowerCase().includes(q)) return true;
  if (item.district.toLowerCase().includes(q)) return true;
  if (item.aliases?.some((alias) => alias.toLowerCase().includes(q))) return true;
  return false;
}

export function LocationPickerField({
  value,
  onChange,
  variant = "field",
  label = "Location",
  placeholder = "Search city or district",
  className,
}: LocationPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmed = value.trim();

  const { popular, filtered, showCustomOption } = useMemo(() => {
    const matches = KERALA_LOCATIONS.filter((item) =>
      matchesLocation(item, trimmed)
    );
    const hasExactMatch = trimmed
      ? KERALA_LOCATIONS.some(
          (item) => item.value.toLowerCase() === trimmed.toLowerCase()
        )
      : false;

    return {
      popular: KERALA_LOCATIONS.filter((item) => item.popular),
      filtered: matches,
      showCustomOption: Boolean(trimmed) && !hasExactMatch,
    };
  }, [trimmed]);

  const selectableItems = useMemo(() => {
    if (!trimmed) return popular;
    return filtered;
  }, [trimmed, popular, filtered]);

  const selectValue = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onChange("");
    setHighlightedIndex(-1);
    inputRef.current?.focus();
    setOpen(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      setHighlightedIndex(-1);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(0);
        return;
      }
      const maxIndex = selectableItems.length - 1;
      if (maxIndex < 0) return;
      setHighlightedIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return;
      const maxIndex = selectableItems.length - 1;
      if (maxIndex < 0) return;
      setHighlightedIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
      return;
    }

    if (e.key === "Enter" && open && highlightedIndex >= 0) {
      const target = selectableItems[highlightedIndex];
      if (target) {
        e.preventDefault();
        selectValue(target.value);
      }
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        {variant === "hero" ? (
          <div
            onClick={() => {
              inputRef.current?.focus();
              setOpen(true);
            }}
            className={cn(
              "relative flex-1 min-w-0 flex items-center justify-between gap-2 px-4 py-2 rounded-xl lg:rounded-full transition-colors cursor-text",
              "hover:bg-muted/80 focus-within:bg-muted",
              open && "bg-muted",
              className
            )}
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor="hero-location-input"
                className="block text-[11px] font-semibold text-foreground leading-none mb-1 cursor-text"
              >
                {label}
              </label>
              <input
                ref={inputRef}
                id="hero-location-input"
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-autocomplete="list"
                aria-controls="location-listbox-hero"
                autoComplete="off"
                value={value}
                onFocus={() => setOpen(true)}
                onChange={(e) => {
                  onChange(e.target.value);
                  setOpen(true);
                  setHighlightedIndex(-1);
                }}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className="w-full bg-transparent text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none truncate"
              />
            </div>

            {value && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClear}
                aria-label="Clear location"
                className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-border hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        ) : (
          <div className={cn("relative w-full", className)}>
            <MapPin
              className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={open}
              aria-autocomplete="list"
              aria-controls="location-listbox-field"
              autoComplete="off"
              placeholder={placeholder}
              value={value}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                onChange(e.target.value);
                setOpen(true);
                setHighlightedIndex(-1);
              }}
              onKeyDown={handleKeyDown}
              className="w-full h-11 pl-9 pr-8 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground hover:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-ring/25 focus:border-ring transition-colors"
            />
            {value && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClear}
                aria-label="Clear location"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </PopoverAnchor>

      <PopoverContent
        align="start"
        sideOffset={10}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => {
          if (inputRef.current?.contains(e.target as Node)) {
            e.preventDefault();
          }
        }}
        className="w-[min(92vw,320px)] p-2 overflow-hidden"
      >
        <div
          id={variant === "hero" ? "location-listbox-hero" : "location-listbox-field"}
          role="listbox"
          aria-label="Kerala destinations"
          className="max-h-[300px] overflow-y-auto [scrollbar-width:thin]"
        >
          {/* Default View: Popular Cities + All Districts toggle via scroll */}
          {!trimmed && (
            <>
              <p className="px-2.5 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                Popular across Kerala
              </p>
              <div className="space-y-0.5">
                {popular.map((item, idx) => {
                  const isHighlighted = highlightedIndex === idx;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="option"
                      aria-selected={isHighlighted}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={() => selectValue(item.value)}
                      className={cn(
                        "w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer",
                        isHighlighted ? "bg-muted" : "hover:bg-muted/80"
                      )}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted border border-border/80 text-foreground">
                        <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-medium text-foreground truncate">
                          {item.label}
                        </span>
                        <span className="block text-[11.5px] text-muted-foreground truncate">
                          {item.district !== item.label
                            ? `${item.district} district, Kerala`
                            : "Kerala"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="my-2 border-t border-border/70" />
              <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                More districts
              </p>
              <div className="grid grid-cols-2 gap-1 px-1 pb-1">
                {KERALA_LOCATIONS.filter((item) => !item.popular).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => selectValue(item.value)}
                    className="px-2.5 py-1.5 rounded-lg text-left text-[12.5px] text-foreground hover:bg-muted transition-colors truncate cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Filtered Results */}
          {trimmed && (
            <div className="space-y-0.5">
              {filtered.length > 0 && (
                <>
                  <p className="px-2.5 pt-1 pb-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                    Matching destinations
                  </p>
                  {filtered.map((item, idx) => {
                    const isHighlighted = highlightedIndex === idx;
                    const isExact =
                      item.value.toLowerCase() === trimmed.toLowerCase();
                    return (
                      <button
                        key={item.value}
                        type="button"
                        role="option"
                        aria-selected={isHighlighted || isExact}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setHighlightedIndex(idx)}
                        onClick={() => selectValue(item.value)}
                        className={cn(
                          "w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer",
                          isHighlighted
                            ? "bg-muted"
                            : isExact
                            ? "bg-coral-50"
                            : "hover:bg-muted/80"
                        )}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted border border-border/80">
                          <Navigation
                            className="h-3.5 w-3.5 text-primary"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13.5px] font-medium text-foreground truncate">
                            {item.label}
                          </span>
                          <span className="block text-[11.5px] text-muted-foreground truncate">
                            {item.district !== item.label
                              ? `${item.district} district, Kerala`
                              : "Kerala"}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </>
              )}

              {/* Custom city / town fallback */}
              {showCustomOption && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectValue(trimmed)}
                  className={cn(
                    "w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer hover:bg-muted",
                    filtered.length > 0 && "mt-1 border-t border-border/70 pt-2.5 rounded-t-none"
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral-50 text-primary">
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium text-foreground truncate">
                      Search &ldquo;{trimmed}&rdquo;
                    </span>
                    <span className="block text-[11.5px] text-muted-foreground">
                      Use this city or locality
                    </span>
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
