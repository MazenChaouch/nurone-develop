"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const LABS = [
  { label: "Entrance 01", href: "/labs/foundation" },
  { label: "Entrance 02", href: "/labs/scale" },
  { label: "Entrance 03", href: "/labs/operations" },
];

const dot = (color: string) => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="4" cy="4" r="4" fill={color} />
  </svg>
);

export function LabSidebar() {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const currentIndex = LABS.findIndex((l) => l.href === pathname);

  if (isMobile) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          paddingTop: "24px",
          paddingBottom: "24px",
        }}
      >
        {LABS.map((lab, i) => {
          const isActive = i === currentIndex;
          return (
            <Link
              key={lab.href}
              href={lab.href}
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "#557BFF" : "rgba(255,255,255,0.5)",
                textDecoration: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                background: isActive ? "rgba(85,123,255,0.1)" : "transparent",
                border: isActive ? "1px solid rgba(85,123,255,0.3)" : "1px solid transparent",
                transition: "all 0.2s ease",
              }}
            >
              {lab.label}
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <nav
      style={{
        position: "sticky",
        top: "100px",
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        width: "200px",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "DM Sans, sans-serif",
          fontSize: "11px",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          color: "rgba(255,255,255,0.3)",
          marginBottom: "12px",
          paddingLeft: "16px",
        }}
      >
        LABS
      </span>
      {LABS.map((lab, i) => {
        const isActive = i === currentIndex;
        return (
          <Link
            key={lab.href}
            href={lab.href}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 16px",
              borderRadius: "10px",
              textDecoration: "none",
              fontFamily: "DM Sans, sans-serif",
              fontSize: "15px",
              fontWeight: isActive ? 600 : 400,
              color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.5)",
              background: isActive
                ? "linear-gradient(135deg, rgba(85,123,255,0.15) 0%, rgba(85,123,255,0.05) 100%)"
                : "transparent",
              border: isActive ? "1px solid rgba(85,123,255,0.25)" : "1px solid transparent",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.color = "rgba(255,255,255,0.8)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "rgba(255,255,255,0.5)";
              }
            }}
          >
            {dot(isActive ? "#557BFF" : "rgba(255,255,255,0.2)")}
            {lab.label}
          </Link>
        );
      })}
    </nav>
  );
}
