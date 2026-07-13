"use client";

import { useContact } from "@/context/contact-context";

export function BlogCTAButton() {
  const { openContact } = useContact();
  return (
    <button
      type="button"
      onClick={openContact}
      style={{
        padding: "14px 32px",
        background: "linear-gradient(135deg, #406BFE 0%, #6A8FFF 100%)",
        border: "none",
        borderRadius: "10px",
        fontFamily: "DM Sans, sans-serif",
        fontWeight: 700,
        fontSize: "14px",
        letterSpacing: "0.08em",
        color: "#FFFFFF",
        cursor: "pointer",
        transition: "opacity 0.2s ease, transform 0.2s ease",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.opacity = "0.88";
        el.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }}
    >
      GET IN TOUCH
    </button>
  );
}
