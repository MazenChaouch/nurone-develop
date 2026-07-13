# Nurone Design System

> Design language for the **Nurone** landing page.  
> Stack: **Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · ReactBits · Shadcn/UI · Ant Design**  
> Source of truth: [Figma — Landing Page Light (node 275:131)](https://www.figma.com/design/RHBjO3FdGEJW7tMq1Zy4GY/Nurone?node-id=275-131)

---

## Folder structure

```
design-system/
├── tokens/
│   ├── colors.ts        # All color tokens (TypeScript)
│   ├── typography.ts    # Font, size, weight, line-height tokens
│   ├── dimensions.ts    # Spacing, radius, shadow, z-index, breakpoints
│   ├── motion.ts        # Framer Motion variants & transitions
│   ├── tokens.css       # All tokens as CSS custom properties
│   └── index.ts         # Barrel re-export
│
├── variants/
│   └── components.ts    # CVA variants: Button, Badge, Card, Input, Section, Text
│
├── utils/
│   ├── cn.ts            # tailwind-merge + clsx helper
│   └── effects.ts       # Glass, gradients, beam, dots, shimmer presets
│
├── tailwind.preset.ts   # Tailwind theme extension (import as preset)
├── index.ts             # Main barrel
└── README.md
```

---

## Design Language

### Visual identity
| Attribute | Value |
|-----------|-------|
| Aesthetic | Premium dark SaaS · deep-space navy |
| Mood | Focused, intelligent, high-trust |
| Motion | Smooth, physics-based, no harsh cuts |
| Density | Spacious — generous whitespace |

---

## Color System

### Backgrounds (darkest → lightest)
| Token | Hex | Use |
|-------|-----|-----|
| `bg.base` | `#05050D` | Page root |
| `bg.surface` | `#0A0A18` | Cards, panels |
| `bg.elevated` | `#0F0F22` | Hover surfaces |
| `bg.overlay` | `#12122A` | Glass overlays |

### Primary — Electric Blue
| Scale | Hex | Use |
|-------|-----|-----|
| `primary.500` | `#557BFF` | Brand color, text accent |
| `primary.600` | `#406BFE` | CTA button, glow fill |

> These two values appear directly in Figma as:  
> `rgba(85, 123, 255, ...)` and `rgba(64, 107, 254, ...)`

### Glow / Effects
```css
--glow-blue:       rgba(64, 107, 254, 0.49)   /* Strong inset glow */
--glow-blue-soft:  rgba(85, 123, 255, 0.09)   /* Glass tint fill */
--glow-blue-haze:  rgba(64, 107, 254, 0.15)   /* Ambient haze */
```

---

## Typography

**Font family:** `Poppins` (all weights used in Figma)

```ts
import { typography } from "@/design-system";

// Text styles
typography.textStyles.heroDisplay  // 72px / bold / -0.03em
typography.textStyles.h1           // 60px / bold
typography.textStyles.h2           // 36px / bold
typography.textStyles.h3           // 30px / semibold
typography.textStyles.body         // 16px / regular / 1.6 line-height
typography.textStyles.chip         // 14px — "How it works" pill
typography.textStyles.cta          // 24px / medium — "Get in Touch"
```

**Google Fonts import in `layout.tsx`:**
```tsx
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets:  ["latin"],
  weight:   ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});
```

---

## Spacing & Layout

- Base unit: **4px** (0.25rem)
- Section vertical rhythm: `64px / 96px / 128px / 160px`
- Max content width: **1280px** (`max-w-content`)
- Canvas width (Figma): **1440px**

---

## Effects & Components

### Glassmorphism
```tsx
import { glass } from "@/design-system";

<div className={glass.base}>...</div>       // standard card glass
<div className={glass.strong}>...</div>     // modal / overlay
<div className={glass.button}>...</div>     // Figma "Ellipse Button" glass
```

### Section Chip (above every section heading)
```tsx
import { sectionChip } from "@/design-system";

<span className={sectionChip.wrapper}>
  <span className={sectionChip.pill}>
    <span className={sectionChip.label}>How it works</span>
  </span>
  <span className={sectionChip.corner} />
</span>
```

### Light Beam
Vertical glow column (Figma "Light Beam" frame — used between sections):
```tsx
import { lightBeam } from "@/design-system";

<div className="relative flex flex-col items-center">
  <div className={lightBeam.capTop} />
  <div className={cn(lightBeam.line, "h-[200px]")} />
  <div className={lightBeam.capBot} />
</div>
```

### Dot Grid Background
```tsx
import { dots } from "@/design-system";

<div className={cn("absolute inset-0 pointer-events-none", dots.grid)} />
```

---

## Component Variants (CVA)

### Button
```tsx
import { buttonVariants, cn } from "@/design-system";

// variant: "primary" | "ghost" | "glass" | "outline" | "link" | "beam"
// size:    "xs" | "sm" | "md" | "lg" | "xl" | "icon-sm" | "icon-md" | "icon-lg"

<button className={cn(buttonVariants({ variant: "beam", size: "lg" }))}>
  Get Started
</button>
```

### Card
```tsx
import { cardVariants, cn } from "@/design-system";

// variant: "default" | "elevated" | "glow" | "glass" | "flat"
// padding: "none" | "sm" | "md" | "lg" | "xl"

<div className={cn(cardVariants({ variant: "glow", padding: "lg" }))}>
  ...
</div>
```

### Badge
```tsx
import { badgeVariants, cn } from "@/design-system";

// variant: "default" | "section" | "success" | "warning" | "error" | "neutral"

<span className={cn(badgeVariants({ variant: "section" }))}>New</span>
```

---

## Motion (Framer Motion)

```tsx
import {
  fadeUp, staggerContainer, glowPulse, lightBeamPulse,
  buttonHover, cardHover, viewportOnce
} from "@/design-system";
import { motion } from "framer-motion";

// Section reveal with staggered children
<motion.div
  variants={staggerContainer}
  initial="hidden"
  whileInView="visible"
  {...viewportOnce}
>
  <motion.h2 variants={fadeUp}>...</motion.h2>
  <motion.p  variants={fadeUp}>...</motion.p>
</motion.div>

// Ambient glow pulse on background ellipses
<motion.div
  variants={glowPulse}
  initial="initial"
  animate="animate"
  className="absolute rounded-full bg-brand-600/25 blur-[80px]"
/>

// Button micro-interaction
<motion.button {...buttonHover} className={cn(buttonVariants({ variant: "beam" }))}>
  Get Started
</motion.button>
```

### ReactBits integration
Use ReactBits components from [reactbits.dev](https://reactbits.dev/) for:
- `<TextReveal>` — hero headline character-by-character reveal
- `<BlurIn>` — section fade-in from blur
- `<CountUp>` — stats counter (76%, 12M+, 500+)
- `<Typewriter>` — subtitle animated typing

---

## Tailwind Setup

```ts
// tailwind.config.ts
import { tailwindPreset } from "./design-system/tailwind.preset";

export default {
  presets: [tailwindPreset],
  content: ["./src/**/*.{ts,tsx}"],
} satisfies Config;
```

---

## CSS Tokens Setup

```css
/* src/styles/globals.css */
@import "../../design-system/tokens/tokens.css";
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

body {
  background-color: var(--color-bg-base);
  color: var(--text-primary);
  font-family: var(--font-sans);
}
```

---

## Component Stack Rules

| Purpose | Library | Rule |
|---------|---------|------|
| Primitive UI | **Shadcn/UI** | Always use Shadcn primitives, override with CVA variants |
| Complex data | **Ant Design** | Only for tables, forms, date pickers; override theme with design tokens |
| Animations | **Framer Motion** | Use exported variants from `motion.ts`, never inline durations |
| Decorative fx | **ReactBits** | For text reveals, particles, counter animations |
| Community | **21st.dev** | Source inspiration; adapt to this token system before use |
| Styling | **Tailwind CSS** | Use `cn()` for all class merging; no inline styles except dynamic values |

---

## Rules & Conventions

1. **Never use raw hex colors** in component code — always reference a token or Tailwind class.
2. **Font size via Tailwind** — use `text-sm`, `text-2xl` etc. from the preset; never `text-[14px]`.
3. **Spacing via Tailwind** — use the scale; never `p-[24px]` unless for an exact pixel-perfect value from Figma.
4. **Shadows for depth** — prefer `shadow-card` and `shadow-glow-blue` over custom box-shadows.
5. **Glass over solid** — for interactive surfaces, prefer glass variants to flat solid backgrounds.
6. **Motion: viewport-triggered** — all scroll animations use `whileInView` + `viewportOnce`, never `onMount` globally.
7. **Stagger children** — lists of 3+ items must use `staggerContainer` + `fadeUp` for each child.
8. **Light beams are decoration** — wrap in `aria-hidden` and `pointer-events-none`.
9. **Section structure** — every section follows: `SectionChip → H2 → Body text → CTA/content`.
10. **Dark-only** — this design system is dark-only; do not add light mode overrides unless explicitly requested.
