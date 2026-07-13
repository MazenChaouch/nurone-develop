"use client";

import {
  TextHoverEffect,
  FooterBackgroundGradient,
} from "@/components/hover-footer";

export function NuroneHoverSection() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: "#000",
        overflow: "hidden",
        height: "220px",
        display: "flex",
        alignItems: "stretch",
      }}
    >
      {/* Branded gradient background */}
      <FooterBackgroundGradient />

      {/* NURONE text hover effect — fills full section */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "100%",
        }}
      >
        <TextHoverEffect text="NURONE" duration={0.15} />
      </div>
    </section>
  );
}
