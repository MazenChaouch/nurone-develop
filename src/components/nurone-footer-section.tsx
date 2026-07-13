"use client";

import dynamic from "next/dynamic";

// Dynamically import Aurora to avoid SSR/WebGL issues
const Aurora = dynamic(
  () => import("@/components/aurora").then((m) => m.Aurora),
  { ssr: false },
);

// Brand-blue aurora colour stops (dark → mid → light blue)
const AURORA_COLORS = ["#0F1B6B", "#406BFE", "#9BB1FF"];

export function NuroneFooterSection() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: "#000000",
        overflow: "hidden",
        /* match the SVG's natural aspect ratio: 1440 × 215 */
        lineHeight: 0,
      }}
    >
      {/*
        NURONE wordmark SVG — full page width (z-index 2).
        Bottom 25% fades to transparent via mask gradient.
      */}
      <img
        src="/svgs/NURONE_footer.svg"
        alt="NURONE"
        loading="lazy"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          position: "relative",
          zIndex: 2,
          pointerEvents: "none",
          // Gradient fade: bottom 25% transparent → top fully opaque
          WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 25%)",
          maskImage: "linear-gradient(to top, transparent 0%, black 25%)",
        }}
      />

      {/*
        Aurora WebGL layer — ON TOP of the SVG (z-index 3).
        Covers the full section so the glow overlays the letterforms,
        giving the wordmark a coloured ambient light effect.
      */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "110%",
          zIndex: 3,
          pointerEvents: "none",
          mixBlendMode: "screen",
        }}
      >
        {/* <Aurora
          colorStops={AURORA_COLORS}
          amplitude={1.2}
          blend={0.8}
          speed={8}
        /> */}
      </div>

      {/* Curved Blue Border with Gradient Fill and Glow at the very bottom */}
      <div
        style={{
          position: "absolute",
          bottom: -1,
          left: 0,
          width: "100%", // Restored to full width
          lineHeight: 0,
          overflow: "visible",
          zIndex: 4,
          pointerEvents: "none",
        }}
      ><img src="/svgs/Footer%20Shadow%20Bottom%20(1).svg" alt="" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} /></div>
    </section>
  );
}

