"use client";

import { motion } from "framer-motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** How far down (px) to start from — default 28 */
  distance?: number;
  /** Animation duration in seconds — default 0.7 */
  duration?: number;
  /** Optional stagger delay in seconds */
  delay?: number;
}

/**
 * Wraps children in a motion.div that fades + slides up once it enters
 * the viewport. Triggers exactly once (`once: true`).
 */
export function RevealOnScroll({
  children,
  className,
  style,
  distance = 28,
  duration = 0.7,
  delay = 0,
}: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
