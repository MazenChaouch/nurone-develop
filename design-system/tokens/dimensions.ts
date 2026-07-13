/**
 * NURONE — Spacing, Radius, Shadows, Z-Index, Breakpoints
 */

export const spacing = {
  px:   "1px",
  0:    "0",
  1:    "0.25rem",
  2:    "0.5rem",
  3:    "0.75rem",
  4:    "1rem",
  5:    "1.25rem",
  6:    "1.5rem",
  8:    "2rem",
  10:   "2.5rem",
  12:   "3rem",
  16:   "4rem",
  20:   "5rem",
  24:   "6rem",
  32:   "8rem",
  sectionSm: "4rem",
  sectionMd: "6rem",
  sectionLg: "8rem",
  sectionXl: "10rem",
} as const;

export const radii = {
  none:  "0",
  xs:    "2px",
  sm:    "3px",    // chip corner accent
  md:    "6px",
  lg:    "8px",    // button, input
  xl:    "12px",
  "2xl": "16px",   // card
  "3xl": "20px",   // modal
  full:  "9999px",
} as const;

export const shadows = {
  // From Figma (exact inset glow values)
  glassBlue:   "inset 1px -2px 11.5px 0px rgba(64,107,254,0.49)",
  glassWhite:  "inset 1px -2px 11.5px 0px rgba(255,255,255,0.49)",
  glassSubtle: "inset 0px 1px 0px 0px rgba(255,255,255,0.08)",
  glowBlue:    "0 0 40px 0px rgba(64,107,254,0.35)",
  glowBlueLg:  "0 0 80px 0px rgba(64,107,254,0.25)",
  glowBlueSm:  "0 0 20px 0px rgba(64,107,254,0.45)",
  card:        "0 0 0 1px rgba(255,255,255,0.08), 0 4px 24px 0 rgba(0,0,0,0.55)",
  cardHover:   "0 0 0 1px rgba(85,123,255,0.30), 0 8px 32px 0 rgba(64,107,254,0.20)",
  sm:          "0 1px 2px 0 rgba(0,0,0,0.60)",
  md:          "0 4px 6px -1px rgba(0,0,0,0.60), 0 2px 4px -2px rgba(0,0,0,0.40)",
  lg:          "0 10px 15px -3px rgba(0,0,0,0.70), 0 4px 6px -4px rgba(0,0,0,0.40)",
  xl:          "0 20px 25px -5px rgba(0,0,0,0.80), 0 8px 10px -6px rgba(0,0,0,0.40)",
} as const;

export const zIndex = {
  hide:      -1,
  base:       0,
  raised:    10,
  dropdown:  20,
  sticky:    30,
  overlay:   40,
  modal:     50,
  popover:   60,
  toast:     70,
  tooltip:   80,
  top:      100,
} as const;

export const breakpoints = {
  sm:    "640px",
  md:    "768px",
  lg:    "1024px",
  xl:    "1280px",
  "2xl": "1440px",
  "3xl": "1920px",
} as const;

export const containers = {
  content: "1280px",
  narrow:  "768px",
  wide:    "1440px",
} as const;
