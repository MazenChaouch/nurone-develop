/**
 * NURONE — Effect Presets
 * Tailwind class strings for glass, gradients, beams, dots, chips.
 * All values trace directly to Figma nodes.
 */

export const glass = {
  base:   "bg-[rgba(10,10,24,0.60)] backdrop-blur-md border border-[rgba(255,255,255,0.10)]",
  strong: "bg-[rgba(5,5,13,0.80)]  backdrop-blur-lg  border border-[rgba(255,255,255,0.15)]",
  subtle: "bg-[rgba(15,15,34,0.40)] backdrop-blur-sm  border border-[rgba(255,255,255,0.06)]",
  // Figma "Ellipse Button" / section chip glass
  button: "bg-[rgba(85,123,255,0.09)] border border-[rgba(255,255,255,0.12)] shadow-[inset_1px_-2px_11.5px_0px_rgba(64,107,254,0.49)] backdrop-blur-sm",
} as const;

export const gradients = {
  heroFade:    "bg-gradient-to-b from-transparent to-[#05050D]",
  radialBlue:  "bg-[radial-gradient(ellipse_at_center,rgba(64,107,254,0.25)_0%,transparent_70%)]",
  radialBlueLg:"bg-[radial-gradient(ellipse_80%_50%_at_center,rgba(64,107,254,0.20)_0%,transparent_100%)]",
  topBeam:     "bg-[radial-gradient(ellipse_at_top,rgba(64,107,254,0.30)_0%,transparent_70%)]",
  meshCard:    "bg-[radial-gradient(at_40%_20%,rgba(85,123,255,0.12)_0px,transparent_50%),radial-gradient(at_80%_0%,rgba(64,107,254,0.08)_0px,transparent_50%)]",
  noiseOverlay:"bg-[url('/images/noise.png')] bg-repeat bg-[length:256px_256px] opacity-[0.04]",
} as const;

// Figma "Light Beam" — vertical glowing column between sections
export const lightBeam = {
  line:   "w-px bg-gradient-to-b from-transparent via-[#557BFF] to-transparent opacity-60",
  capTop: "w-[242px] h-[128px] rounded-full bg-[rgba(64,107,254,0.30)] blur-[32px]",
  capBot: "w-[178px] h-[100px] rounded-full bg-[rgba(64,107,254,0.20)] blur-[24px]",
} as const;

// Figma "Rounded Rectangles Container" — decorative dot particles
export const dots = {
  particle:  "w-[3px] h-[3px] rounded-sm bg-[#6A6A80] opacity-60",
  grid:      "bg-[radial-gradient(circle,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:32px_32px]",
  gridFine:  "bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:20px_20px]",
} as const;

// Figma "New Section Title" — pill above every section heading
export const sectionChip = {
  wrapper: "relative inline-flex items-center",
  pill:    "bg-[rgba(85,123,255,0.09)] border border-[rgba(255,255,255,0.15)] shadow-[inset_1px_-2px_11.5px_0px_rgba(64,107,254,0.49)] backdrop-blur-sm rounded-full px-3 py-1",
  label:   "font-sans text-sm font-normal text-white",
  // Corner accent square (Figma node 275:230)
  corner:  "absolute -bottom-1 -right-2 w-[17px] h-[15px] rounded-[3px] bg-[rgba(85,123,255,0.09)] border border-white shadow-[inset_1px_-2px_11.5px_0px_rgba(64,107,254,0.49)]",
} as const;

export const shimmer = {
  base:  "animate-[shimmer_3s_linear_infinite] bg-[linear-gradient(90deg,transparent_25%,rgba(85,123,255,0.15)_50%,transparent_75%)] bg-[length:400%_100%]",
  white: "animate-[shimmer_3s_linear_infinite] bg-[linear-gradient(90deg,transparent_25%,rgba(255,255,255,0.08)_50%,transparent_75%)] bg-[length:400%_100%]",
} as const;
