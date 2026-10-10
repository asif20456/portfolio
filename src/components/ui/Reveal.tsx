"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds of delay — used to stagger grids and lists. */
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  /** Adds a blur-to-sharp transition alongside the fade/rise. */
  blur?: boolean;
}

/**
 * Scroll-triggered entrance for a single block.
 *
 * `data-reveal` is targeted by the <noscript> rule in the root layout, so the
 * content is never left invisible when JavaScript is unavailable.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.65,
  once = true,
  blur = false,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={
        blur ? { opacity: 0, y, filter: "blur(8px)" } : { opacity: 0, y }
      }
      whileInView={
        blur ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 1, y: 0 }
      }
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
