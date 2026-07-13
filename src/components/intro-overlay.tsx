"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useIntro } from "@/context/intro-context";

export function IntroOverlay() {
  const { activated, origin, hoverOrigin } = useIntro();
  const [overlayDone, setOverlayDone] = useState(false);

  // If activated was pre-set to true on mount (non-home page), skip overlay entirely.
  useEffect(() => {
    if (activated && !origin) {
      setOverlayDone(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Activation expand radius ──────────────────────────────────────────────
  const radius = useMotionValue(0);

  const maskImage = useTransform(radius, (r) =>
    origin
      ? `radial-gradient(circle ${r}px at ${origin.x}px ${origin.y}px, transparent 99%, black 100%)`
      : "none",
  );

  useEffect(() => {
    if (!activated || !origin) return;
    animate(radius, 3200, {
      duration: 4.2,
      ease: [0.12, 0.8, 0.2, 1],
      onComplete: () => setOverlayDone(true),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activated]);

  // ── Hover wave radius ─────────────────────────────────────────────────────
  // Keep the last known position in a ref so the exit animation still reads it
  const hoverPos = useRef(hoverOrigin);
  const hoverRadius = useMotionValue(0);

  useEffect(() => {
    if (hoverOrigin) {
      hoverPos.current = hoverOrigin;
      animate(hoverRadius, 200, {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      });
    } else {
      animate(hoverRadius, 0, {
        duration: 0.45,
        ease: [0.55, 0, 1, 0.45],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverOrigin]);

  const hoverMaskImage = useTransform(hoverRadius, (r) => {
    const pos = hoverPos.current;
    if (!pos) return "none";
    return `radial-gradient(circle ${r}px at ${pos.x}px ${pos.y}px, transparent 0%, transparent 55%, black 100%)`;
  });

  if (overlayDone) return null;

  return (
    <>
      {/* Grey saturation overlay — full-screen B&W effect */}
      <motion.div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background: "#808080",
          mixBlendMode: "saturation",
          zIndex: 9998,
          pointerEvents: "none",
          maskImage: activated ? maskImage : hoverMaskImage,
          WebkitMaskImage: activated ? maskImage : hoverMaskImage,
        }}
      />

      {/* Bottom darkness fade — same effect as Hero's "Bottom darkness overlay" */}
      <motion.div
        aria-hidden
        animate={{ opacity: activated ? 0 : 1 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100vw",
          height: "35vh",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.15) 0%, #000000 22%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />
    </>
  );
}
