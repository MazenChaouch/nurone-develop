/**
 * NURONE — Motion Tokens
 * Stack: Framer Motion + ReactBits
 */

import type { Variants, Transition } from "framer-motion";

export const duration = {
  xfast:    0.08,
  fast:     0.15,
  normal:   0.25,
  moderate: 0.35,
  slow:     0.5,
  xslow:    0.7,
} as const;

export const easing = {
  smooth:   [0.22, 1, 0.36, 1]    as [number,number,number,number],
  snappy:   [0.45, 0, 0.15, 1]    as [number,number,number,number],
  gentle:   [0.16, 1, 0.3, 1]     as [number,number,number,number],
  easeOut:  [0, 0, 0.2, 1]        as [number,number,number,number],
  easeInOut:[0.4, 0, 0.2, 1]      as [number,number,number,number],
  bounce:   [0.34, 1.56, 0.64, 1] as [number,number,number,number],
} as const;

export const springs = {
  stiff:   { type: "spring" as const, stiffness: 500, damping: 30, mass: 1 },
  default: { type: "spring" as const, stiffness: 280, damping: 24, mass: 1 },
  gentle:  { type: "spring" as const, stiffness: 160, damping: 20, mass: 1 },
  micro:   { type: "spring" as const, stiffness: 700, damping: 40, mass: 0.5 },
} as const;

export const transitions: Record<string, Transition> = {
  fadeIn:          { duration: duration.normal,   ease: easing.easeOut },
  slideIn:         { duration: duration.moderate, ease: easing.smooth },
  springBounce:    springs.default,
  quick:           { duration: duration.fast,     ease: easing.snappy },
  staggerChildren: { staggerChildren: 0.08, delayChildren: 0.1 },
  staggerFast:     { staggerChildren: 0.05, delayChildren: 0 },
};

// ─── Reusable Variants ───────────────────────────────────────────────────────

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.moderate, ease: easing.smooth } },
};

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.normal, ease: easing.easeOut } },
};

export const fadeDown: Variants = {
  hidden:  { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.moderate, ease: easing.smooth } },
};

export const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.moderate, ease: easing.smooth } },
};

export const slideRight: Variants = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.moderate, ease: easing.smooth } },
};

export const scaleUp: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: springs.default },
};

export const staggerContainer: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: transitions.staggerChildren },
};

export const staggerContainerFast: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: transitions.staggerFast },
};

export const lightBeamPulse: Variants = {
  initial: { opacity: 0.4, scaleY: 0.96 },
  animate: {
    opacity:  [0.4, 0.8, 0.4],
    scaleY:   [0.96, 1.02, 0.96],
    transition: { duration: 3, ease: easing.easeInOut, repeat: Infinity, repeatType: "mirror" },
  },
};

export const glowPulse: Variants = {
  initial: { opacity: 0.3 },
  animate: {
    opacity: [0.3, 0.65, 0.3],
    transition: { duration: 4, ease: easing.easeInOut, repeat: Infinity, repeatType: "mirror" },
  },
};

export const buttonHover = {
  whileHover: { scale: 1.02, transition: springs.micro },
  whileTap:   { scale: 0.97, transition: springs.micro },
};

export const cardHover = {
  whileHover: {
    y: -4,
    transition: { duration: duration.fast, ease: easing.snappy },
  },
};

export const viewportOnce   = { viewport: { once: true,  margin: "-80px" } };
export const viewportRepeat = { viewport: { once: false, margin: "-80px" } };
