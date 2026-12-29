"use client";

import React, { useMemo, useState } from "react";
import {
  addDays,
  format,
  isSaturday,
  isValid,
  nextSaturday,
  parse,
  startOfToday,
} from "date-fns";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DatePickerFieldProps {
  value: string; // yyyy-MM-dd or ""
  onChange: (value: string) => void;
  variant?: "hero" | "field";
  label?: string;
  placeholder?: string;
  className?: string;
  align?: "start" | "center" | "end";
}

function parseIsoDate(value: string): Date | undefined {
  if (!value) return undefined;
  const parsed = parse(value, "yyyy-MM-dd", new Date());
  return isValid(parsed) ? parsed : undefined;
}

export function DatePickerField({
  value,
  onChange,
  variant = "field",
  label = "Date",
  placeholder = "Add date",
  className,
  align = "center",
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);

  const today = useMemo(() => startOfToday(), []);
  const selectedDate = useMemo(() => parseIsoDate(value), [value]);

  const quickDates = useMemo(() => {
    const tomorrow = addDays(today, 1);
    const thisWeekend = isSaturday(today) ? today : nextSaturday(today);
    const nextWeekend = addDays(thisWeekend, 7);
    return [
      { label: "Tomorrow", date: tomorrow },
      { label: "This weekend", date: thisWeekend },
      { label: "Next weekend", date: nextWeekend },
    ];
  }, [today]);

  const handleSelect = (date: Date | undefined) => {
    if (!date) {
      onChange("");
      return;
    }
    onChange(format(date, "yyyy-MM-dd"));
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onChange("");
  };

  const displayLabel = selectedDate
    ? format(selectedDate, variant === "hero" ? "EEE, d MMM" : "d MMM yyyy")
    : placeholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {variant === "hero" ? (
          <button
            type="button"
            aria-label={
              selectedDate
                ? `${label}: ${format(selectedDate, "PPP")}`
                : `Select ${label.toLowerCase()}`
            }
            className={cn(
              "group flex-1 min-w-0 w-full flex items-center justify-between gap-2 px-4 py-2 rounded-xl lg:rounded-full text-left transition-colors cursor-pointer",
              "hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              open && "bg-muted",
              className
            )}
          >
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold text-foreground leading-none mb-1">
                {label}
              </span>
              <span
                className={cn(
                  "block text-[13.5px] truncate",
                  selectedDate
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                )}
              >
                {displayLabel}
              </span>
            </div>

            {selectedDate ? (
              <span
                role="button"
                tabIndex={-1}
                onClick={handleClear}
                aria-label="Clear date"
                className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-border hover:text-foreground transition-colors"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </span>
            ) : null}
          </button>
        ) : (
          <button
            type="button"
            aria-label={
              selectedDate
                ? `${label}: ${format(selectedDate, "PPP")}`
                : `Select ${label.toLowerCase()}`
            }
            className={cn(
              "relative w-full h-11 pl-9 pr-8 rounded-lg bg-background border border-input text-left text-sm transition-colors cursor-pointer",
              "hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25 focus-visible:border-ring",
              open && "border-ring ring-2 ring-ring/20",
              className
            )}
          >
            <CalendarIcon
              className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <span
              className={cn(
                "block truncate",
                selectedDate ? "text-foreground font-medium" : "text-muted-foreground"
              )}
            >
              {displayLabel}
            </span>
            {selectedDate && (
              <span
                role="button"
                tabIndex={-1}
                onClick={handleClear}
                aria-label="Clear date"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
          </button>
        )}
      </PopoverTrigger>

      <PopoverContent align={align} className="w-auto p-0 overflow-hidden">
        {/* Calendar Header Label */}
        <div className="px-4 pt-3.5 pb-1 flex items-center justify-between gap-4 border-b border-border/70">
          <div className="pb-2">
            <p className="text-[12.5px] font-semibold text-foreground">
              Choose event date
            </p>
            <p className="text-[11.5px] text-muted-foreground">
              {selectedDate
                ? format(selectedDate, "EEEE, d MMMM yyyy")
                : "Select a day for your gathering"}
            </p>
          </div>
          {selectedDate && (
            <button
              type="button"
              onClick={() => handleSelect(undefined)}
              className="pb-2 text-[12px] font-medium text-primary hover:text-coral-700 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* shadcn Calendar (react-day-picker v9) */}
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleSelect}
          defaultMonth={selectedDate ?? today}
          disabled={{ before: today }}
          autoFocus
        />

        {/* Quick Picks */}
        <div className="px-3 py-2.5 border-t border-border bg-muted/50 flex flex-wrap items-center gap-1.5">
          {quickDates.map((item) => {
            const iso = format(item.date, "yyyy-MM-dd");
            const active = value === iso;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item.date)}
                className={cn(
                  "px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:bg-muted hover:border-input"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
