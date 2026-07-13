/**
 * NURONE — Component Variants (CVA)
 * Tailwind v4 compatible — uses direct class strings.
 * Install: npm i class-variance-authority (already installed)
 */

import { cva, type VariantProps } from "class-variance-authority";

// ─── Button ──────────────────────────────────────────────────────────────────
export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 shrink-0",
    "font-sans font-medium text-sm leading-[1.4]",
    "rounded-lg transition-all duration-150 select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#557BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05050D]",
    "disabled:pointer-events-none disabled:opacity-40",
    "relative overflow-hidden cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[#406BFE] text-white",
          "hover:bg-[#557BFF]",
          "shadow-[0_0_20px_0px_rgba(64,107,254,0.45)]",
          "hover:shadow-[0_0_40px_0px_rgba(64,107,254,0.35)]",
          "active:bg-[#3B5CE8]",
        ],
        ghost: [
          "bg-transparent text-white",
          "border border-[rgba(255,255,255,0.15)]",
          "hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.30)]",
        ],
        glass: [
          "bg-[rgba(85,123,255,0.09)] text-white",
          "border border-[rgba(255,255,255,0.12)]",
          "shadow-[inset_1px_-2px_11.5px_0px_rgba(64,107,254,0.49)]",
          "hover:bg-[rgba(85,123,255,0.18)] hover:border-[rgba(85,123,255,0.35)]",
          "backdrop-blur-sm",
        ],
        outline: [
          "bg-transparent text-[#557BFF]",
          "border border-[#406BFE]",
          "hover:bg-[rgba(64,107,254,0.10)]",
        ],
        destructive: [
          "bg-[rgba(239,68,68,0.10)] text-red-400",
          "border border-[rgba(239,68,68,0.30)]",
          "hover:bg-[rgba(239,68,68,0.20)]",
        ],
        link: [
          "text-[#557BFF] underline-offset-4",
          "hover:underline hover:text-[#818CF8]",
          "h-auto! p-0!",
        ],
        // Figma "Beam button" — hero CTA
        beam: [
          "bg-[#406BFE] text-white font-semibold",
          "shadow-[0_0_40px_0px_rgba(64,107,254,0.35)]",
          "hover:bg-[#557BFF] hover:shadow-[0_0_80px_0px_rgba(64,107,254,0.25)]",
          "active:scale-[0.97]",
          "after:absolute after:inset-0 after:rounded-[inherit]",
          "after:shadow-[inset_1px_-2px_11.5px_0px_rgba(255,255,255,0.49)]",
          "after:pointer-events-none",
        ],
      },
      size: {
        xs:      "h-7  px-3   text-xs",
        sm:      "h-8  px-4   text-sm",
        md:      "h-10 px-5   text-sm",
        lg:      "h-12 px-6   text-base",
        xl:      "h-14 px-8   text-lg",
        "icon-sm": "h-8  w-8  p-0",
        "icon-md": "h-10 w-10 p-0",
        "icon-lg": "h-12 w-12 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);
export type ButtonVariants = VariantProps<typeof buttonVariants>;

// ─── Badge / Chip ─────────────────────────────────────────────────────────────
export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-sans text-xs font-medium leading-[1.4] rounded-full px-2.5 py-0.5 transition-colors duration-150",
  {
    variants: {
      variant: {
        default:  "bg-[rgba(85,123,255,0.10)] text-[#818CF8] border border-[rgba(85,123,255,0.25)]",
        section:  "bg-[rgba(85,123,255,0.09)] text-white border border-[rgba(255,255,255,0.15)] shadow-[inset_1px_-2px_11.5px_0px_rgba(64,107,254,0.49)] backdrop-blur-sm",
        success:  "bg-[rgba(34,197,94,0.10)] text-green-400 border border-[rgba(34,197,94,0.25)]",
        warning:  "bg-[rgba(245,158,11,0.10)] text-amber-400 border border-[rgba(245,158,11,0.25)]",
        error:    "bg-[rgba(239,68,68,0.10)] text-red-400 border border-[rgba(239,68,68,0.25)]",
        neutral:  "bg-[#1C1C2E] text-[#B8B8CC] border border-[#2E2E44]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
export type BadgeVariants = VariantProps<typeof badgeVariants>;

// ─── Card ─────────────────────────────────────────────────────────────────────
export const cardVariants = cva(
  "relative rounded-2xl transition-all duration-150",
  {
    variants: {
      variant: {
        default:  "bg-[#0A0A18] border border-[rgba(255,255,255,0.08)] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_24px_0_rgba(0,0,0,0.55)] hover:shadow-[0_0_0_1px_rgba(85,123,255,0.30),0_8px_32px_0_rgba(64,107,254,0.20)] hover:border-[rgba(85,123,255,0.30)]",
        elevated: "bg-[#0F0F22] border border-[rgba(255,255,255,0.12)] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_24px_0_rgba(0,0,0,0.55)] hover:shadow-[0_0_0_1px_rgba(85,123,255,0.30),0_8px_32px_0_rgba(64,107,254,0.20)] hover:border-[rgba(85,123,255,0.30)]",
        glow:     "bg-[#0A0A18] border border-[rgba(64,107,254,0.20)] shadow-[0_0_40px_0px_rgba(64,107,254,0.35)] hover:shadow-[0_0_80px_0px_rgba(64,107,254,0.25)] hover:border-[rgba(85,123,255,0.40)]",
        glass:    "bg-[rgba(10,10,24,0.60)] border border-[rgba(255,255,255,0.10)] backdrop-blur-md shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)] hover:bg-[rgba(15,15,34,0.70)] hover:border-[rgba(255,255,255,0.18)]",
        flat:     "bg-[#0A0A18] border border-[rgba(255,255,255,0.06)]",
      },
      padding: {
        none: "",
        sm:   "p-4",
        md:   "p-6",
        lg:   "p-8",
        xl:   "p-10",
      },
    },
    defaultVariants: { variant: "default", padding: "md" },
  }
);
export type CardVariants = VariantProps<typeof cardVariants>;

// ─── Input ────────────────────────────────────────────────────────────────────
export const inputVariants = cva(
  [
    "flex w-full font-sans text-sm text-white rounded-lg border",
    "placeholder:text-[#6A6A80]",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#557BFF]",
    "disabled:cursor-not-allowed disabled:opacity-40",
  ],
  {
    variants: {
      variant: {
        default: "border-[rgba(255,255,255,0.10)] bg-[#0A0A18] hover:border-[rgba(255,255,255,0.20)] focus-visible:border-[#557BFF]",
        glass:   "bg-[rgba(255,255,255,0.04)] border-[rgba(255,255,255,0.08)] backdrop-blur-sm hover:bg-[rgba(255,255,255,0.06)] focus-visible:border-[#557BFF]",
      },
      size: {
        sm: "h-8  px-3 py-1  text-xs",
        md: "h-10 px-4 py-2  text-sm",
        lg: "h-12 px-5 py-3  text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
);
export type InputVariants = VariantProps<typeof inputVariants>;

// ─── Text ─────────────────────────────────────────────────────────────────────
export const textVariants = cva("font-sans", {
  variants: {
    as: {
      display:  "text-[4.5rem]  font-bold    leading-[1.1]  tracking-[-0.03em]  text-white",
      h1:       "text-5xl md:text-[3.75rem]  font-bold    leading-[1.2]  tracking-[-0.025em] text-white",
      h2:       "text-4xl md:text-5xl         font-bold    leading-[1.25] tracking-[-0.02em]  text-white",
      h3:       "text-3xl                     font-semibold leading-[1.3]  tracking-[-0.01em]  text-white",
      h4:       "text-2xl                     font-semibold leading-[1.4]                      text-white",
      h5:       "text-xl                      font-medium   leading-[1.4]                      text-white",
      "body-lg":"text-lg text-[rgba(255,255,255,0.70)] leading-[1.6]",
      body:     "text-base text-[rgba(255,255,255,0.70)] leading-[1.6]",
      "body-sm":"text-sm   text-[rgba(255,255,255,0.45)] leading-[1.6]",
      caption:  "text-xs   text-[rgba(255,255,255,0.45)] leading-[1.4]",
      label:    "text-sm   text-[rgba(255,255,255,0.70)] font-medium leading-[1.4] tracking-[0.01em]",
      muted:    "text-sm   text-[rgba(255,255,255,0.45)] leading-[1.6]",
    },
  },
  defaultVariants: { as: "body" },
});
export type TextVariants = VariantProps<typeof textVariants>;
