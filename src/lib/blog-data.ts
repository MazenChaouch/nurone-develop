/* ─────────────────────────────────────────────────────────────────────────
   Shared blog UI constants & types.
   Post data is now fetched from Sanity — see @/sanity/lib/client.ts
   ───────────────────────────────────────────────────────────────────────── */

export const PLACEHOLDERS = [
  // 0 — purple phone
  {
    bg: "linear-gradient(135deg,#1a0533 0%,#3d1080 50%,#6b3de0 100%)",
    label: "Step Forward",
    labelStyle: {
      fontSize: 28,
      color: "rgba(180,160,255,0.85)",
      fontFamily: "Poppins,sans-serif",
      fontWeight: 700,
    },
  },
  // 1 — blue poster
  {
    bg: "linear-gradient(135deg,#001433 0%,#0a2a6b 45%,#1255c8 100%)",
    label: "quem somos",
    labelStyle: {
      fontSize: 32,
      color: "rgba(100,180,255,0.9)",
      fontFamily: "Poppins,sans-serif",
      fontWeight: 700,
    },
  },
  // 2 — dark violet laptop
  {
    bg: "linear-gradient(135deg,#0a0015 0%,#1e0640 50%,#4a0e9e 100%)",
    label: "Dusk",
    labelStyle: {
      fontSize: 40,
      color: "rgba(200,140,255,0.9)",
      fontFamily: "Poppins,sans-serif",
      fontWeight: 800,
    },
  },
  // 3 — sky blue helmet
  {
    bg: "linear-gradient(135deg,#002244 0%,#0066bb 50%,#44aaff 100%)",
    label: "",
    labelStyle: {
      fontSize: 0,
      color: "transparent",
      fontFamily: "",
      fontWeight: 400,
    },
  },
] as const;

export const CATEGORIES = [
  "All",
  "Technology",
  "Artificial Intelligence",
  "Politics",
  "Geography",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type Post = {
  id: number;
  title: string;
  desc: string;
  category: string;
  publishedAt: string;
  readTime: string;
  thumb: number;
  imageUrl?: string;
};

