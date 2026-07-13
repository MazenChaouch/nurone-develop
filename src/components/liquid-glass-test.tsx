"use client";

import { GlassCard } from "@developer-hub/liquid-glass";

export function LiquidGlassTest() {
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 9999,
      }}
    >
      <GlassCard
        cornerRadius={16}
        displacementScale={200} /* Warp strength — 0 (none) → 200 (extreme) */
        blurAmount={0} /* Glass blur — 0 (clear) → 1 (frosted) */
        /* chromaticAberration — always on, hardcoded inside the SVG filter (not adjustable) */
      >
        {/* Empty div sets the 400×400 size — glass__warp fills it via inset:0 */}
        <div style={{ width: 400, height: 400 }} />
      </GlassCard>
    </div>
  );
}
