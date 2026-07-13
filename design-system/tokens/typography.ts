/**
 * NURONE — Typography Tokens
 * Primary: Poppins — all text nodes in Figma use Poppins
 */

export const typography = {
  fonts: {
    sans:   "'Poppins', system-ui, -apple-system, sans-serif",
    humble: "'MGN Humble', 'Playfair Display', Georgia, serif", // Figma accent font — used on "the light", "right."
    mono:   "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  weights: {
    regular:   400,
    medium:    500,
    semibold:  600,
    bold:      700,
    extrabold: 800,
  },
  sizes: {
    "2xs": "0.625rem",  // 10px
    xs:    "0.75rem",   // 12px
    sm:    "0.875rem",  // 14px — chip label, caption
    base:  "1rem",      // 16px — body
    lg:    "1.125rem",  // 18px
    xl:    "1.25rem",   // 20px
    "2xl": "1.5rem",    // 24px — "Get in Touch"
    "3xl": "1.875rem",  // 30px — h3
    "4xl": "2.25rem",   // 36px — h2
    "5xl": "3rem",      // 48px — h1 mobile
    "6xl": "3.75rem",   // 60px — h1 tablet
    "7xl": "4.5rem",    // 72px — hero
    "8xl": "6rem",      // 96px — display
  },
  lineHeights: {
    none:    "1",
    tight:   "1.2",
    snug:    "1.3",
    normal:  "1.4",   // Figma default
    relaxed: "1.6",
    loose:   "1.8",
  },
  letterSpacings: {
    tighter: "-0.04em",
    tight:   "-0.02em",
    normal:  "0em",
    wide:    "0.02em",
    wider:   "0.05em",
    widest:  "0.10em",
  },
  textStyles: {
    // Figma spec: 70px Poppins Regular, line-height 119%, letter-spacing 0%, center
    heroDisplay: { fontSize: "4.375rem", fontWeight: 400, lineHeight: "119%", letterSpacing: "0%", fontFamily: "Poppins" },
    // hero accent spans ("the light", "right.") use MGN Humble at same size
    heroAccent:  { fontSize: "4.375rem", fontWeight: 400, lineHeight: "119%", letterSpacing: "0%", fontFamily: "MGN Humble" },
    h1:          { fontSize: "3.75rem", fontWeight: 700, lineHeight: "1.2",  letterSpacing: "-0.025em" },
    h2:          { fontSize: "2.25rem", fontWeight: 700, lineHeight: "1.25", letterSpacing: "-0.02em" },
    h3:          { fontSize: "1.875rem",fontWeight: 600, lineHeight: "1.3",  letterSpacing: "-0.01em" },
    h4:          { fontSize: "1.5rem",  fontWeight: 600, lineHeight: "1.4" },
    h5:          { fontSize: "1.25rem", fontWeight: 500, lineHeight: "1.4" },
    body:        { fontSize: "1rem",    fontWeight: 400, lineHeight: "1.6" },
    bodySm:      { fontSize: "0.875rem",fontWeight: 400, lineHeight: "1.6" },
    label:       { fontSize: "0.875rem",fontWeight: 500, lineHeight: "1.4", letterSpacing: "0.01em" },
    caption:     { fontSize: "0.75rem", fontWeight: 400, lineHeight: "1.4" },
    chip:        { fontSize: "0.875rem",fontWeight: 400, lineHeight: "1.4" },  // "How it works"
    cta:         { fontSize: "1.5rem",  fontWeight: 500, lineHeight: "1.4" },  // "Get in Touch"
  },
} as const;

export type TypographyToken = typeof typography;
