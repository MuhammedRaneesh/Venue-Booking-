"use client";

import React from "react";
import { motion } from "framer-motion";

export const VENUO_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Light scroll-triggered entrance for landing sections.
 * Triggers early and settles quickly so content never lags behind scrolling.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35, delay, ease: VENUO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
