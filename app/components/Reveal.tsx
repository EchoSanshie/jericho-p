"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Vertical travel distance in pixels. */
  y?: number;
  /** Portion of the element that must be visible before it animates. */
  amount?: number;
}

/**
 * Subtle scroll-entry animation: fades in and glides upward once.
 * Automatically disabled for users who prefer reduced motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  amount = 0.25,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -64px 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
