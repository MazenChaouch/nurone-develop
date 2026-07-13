/**
 * NURONE — Color Tokens
 * Source: Figma "Landing Page Light" (node 275:131)
 * Theme: Dark premium SaaS — deep-space navy + electric blue
 */

export const colors = {
  background: {
    base:     "#05050D",
    surface:  "#0A0A18",
    elevated: "#0F0F22",
    overlay:  "#12122A",
  },
  primary: {
    50:  "#EEF2FF",
    100: "#E0E7FF",
    200: "#C7D2FE",
    300: "#A5B4FC",
    400: "#818CF8",
    500: "#557BFF",  // brand — rgba(85,123,255)
    600: "#406BFE",  // CTA  — rgba(64,107,254)
    700: "#3B5CE8",
    800: "#2D47C4",
    900: "#1E309A",
    950: "#0F1B6B",
  },
  neutral: {
    0:   "#FFFFFF",
    50:  "#F8F8FC",
    100: "#EDEDF5",
    200: "#D8D8E8",
    300: "#B8B8CC",
    400: "#8E8EA0",
    500: "#6A6A80",
    600: "#4A4A60",
    700: "#2E2E44",
    800: "#1C1C2E",
    900: "#0F0F1E",
    950: "#07070F",
  },
  semantic: {
    success: "#22C55E",
    warning: "#F59E0B",
    error:   "#EF4444",
    info:    "#557BFF",
  },
  glow: {
    blue:      "rgba(64,  107, 254, 0.49)",
    blueSoft:  "rgba(85,  123, 255, 0.09)",
    blueHaze:  "rgba(64,  107, 254, 0.15)",
    white:     "rgba(255, 255, 255, 0.49)",
    whiteSoft: "rgba(255, 255, 255, 0.08)",
  },
  border: {
    default: "rgba(255,255,255,0.10)",
    subtle:  "rgba(255,255,255,0.06)",
    strong:  "rgba(255,255,255,0.20)",
    primary: "rgba(85,123,255,0.30)",
    focus:   "#557BFF",
  },
  text: {
    primary:   "#FFFFFF",
    secondary: "rgba(255,255,255,0.70)",
    muted:     "rgba(255,255,255,0.45)",
    disabled:  "rgba(255,255,255,0.25)",
    accent:    "#557BFF",
    invert:    "#05050D",
  },
} as const;

export type ColorToken = typeof colors;
