"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/landing-data";
import { cn } from "@/lib/utils";
import { Reveal, VENUO_EASE } from "./MotionPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full bg-background py-12 sm:py-14"
      aria-label="Frequently asked questions"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-[24px] leading-[1.2] sm:text-[28px] lg:text-[30px] font-semibold tracking-tight text-foreground text-balance">
              Frequently asked questions
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-muted-foreground">
              Key details about finding spaces, submitting booking requests, and hosting on Venuo.
            </p>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 text-left text-[14.5px] font-semibold text-foreground hover:bg-muted/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                          isOpen && "rotate-180 text-primary"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: VENUO_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 sm:px-6 sm:pb-5 text-[13.5px] leading-[1.6] text-muted-foreground max-w-prose">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
