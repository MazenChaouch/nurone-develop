"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { SectionChip } from "@/components/shared/section-chip";

const LABS = [
  {
    id: "foundation",
    name: "Foundation",
    href: "/labs/foundation",
    description: "For founders with an idea, rough prototype, or fragile MVP who need real technical foundations.",
    keywords: [
      "idea", "prototype", "mvp", "vibe-code", "no-code",
      "lovable", "cursor", "bubble", "freelancer", "first version",
      "build", "launch", "fragile", "early stage", "founder", "scope",
    ],
    question: "idea/build",
    color: "#557BFF",
  },
  {
    id: "scale",
    name: "Scale",
    href: "/labs/scale",
    description: "For products already in motion that need stronger architecture, AI workflows, or senior execution.",
    keywords: [
      "users", "revenue", "traction", "growth", "refactor",
      "performance", "ai features", "architecture", "team",
      "devops", "scaling", "slow", "bottleneck", "technical debt", "codebase",
    ],
    question: "users",
    color: "#22C55E",
  },
  {
    id: "operations",
    name: "Operations",
    href: "/labs/operations",
    description: "For companies running on too many tools and manual workflows who need custom internal systems.",
    keywords: [
      "workflows", "automation", "tools", "manual", "dashboard",
      "internal tools", "crm", "data", "integrations", "n8n",
      "make", "agents", "repetitive tasks", "scattered", "operations",
    ],
    question: "internal workflow",
    color: "#F59E0B",
  },
];

function findBestLab(input: string): string | null {
  const lower = input.toLowerCase();
  const scores = LABS.map((lab) => {
    let score = 0;
    for (const kw of lab.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.split(" ").length;
      }
    }
    return { id: lab.id, score };
  });
  const max = Math.max(...scores.map((s) => s.score));
  if (max === 0) return null;
  const best = scores.filter((s) => s.score === max);
  return best.length === 1 ? best[0].id : null;
}

const labGradients: Record<string, string> = {
  foundation: "linear-gradient(135deg, rgba(85,123,255,0.2) 0%, rgba(85,123,255,0.05) 100%)",
  scale: "linear-gradient(135deg, rgba(34,197,94,0.2) 0%, rgba(34,197,94,0.05) 100%)",
  operations: "linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)",
};

const labBorders: Record<string, string> = {
  foundation: "1px solid rgba(85,123,255,0.3)",
  scale: "1px solid rgba(34,197,94,0.3)",
  operations: "1px solid rgba(245,158,11,0.3)",
};

export function LabSystemSection() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ type: "lab" | "question" | null; labId?: string }>({ type: null });
  const [isMobile, setIsMobile] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const labId = findBestLab(trimmed);
    if (labId) {
      setResult({ type: "lab", labId });
    } else {
      setResult({ type: "question" });
    }
  }, [input]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleSubmit();
    },
    [handleSubmit],
  );

  const handleDirectAnswer = useCallback(
    (answer: string) => {
      const lab = LABS.find((l) => l.question === answer);
      if (lab) {
        setResult({ type: "lab", labId: lab.id });
      }
    },
    [],
  );

  const handleReset = useCallback(() => {
    setResult({ type: null });
    setInput("");
    inputRef.current?.focus();
  }, []);

  const matchedLab = result.type === "lab" ? LABS.find((l) => l.id === result.labId) : null;

  return (
    <section
      id="lab-system"
      style={{
        position: "relative",
        width: "100%",
        background: "#000000",
        padding: isMobile ? "60px 16px" : "80px 24px",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80vw 60vh at 50% 30%, rgba(64,107,254,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <SectionChip label="The Lab System" />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "center",
              gap: "0 8px",
              marginTop: "14px",
            }}
          >
            <span
              className="whyus-gradient-left"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(28px, 4vw, 44px)",
                lineHeight: "1.2",
              }}
            >
              Find your
            </span>
            <span
              className="whyus-gradient-right"
              style={{
                fontFamily: '"MGN Humble", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(28px, 4vw, 44px)",
                lineHeight: "1.2",
              }}
            >
              lab
            </span>
          </div>
          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "14px",
              color: "rgba(255,255,255,0.55)",
              maxWidth: "500px",
              marginTop: "10px",
            }}
          >
            Tell us about your project and we&apos;ll route you to the right lab.
          </p>
        </div>

        {/* Lab cards */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginBottom: "40px",
            flexWrap: isMobile ? "nowrap" : "wrap",
            overflowX: isMobile ? "auto" : "visible",
            paddingBottom: isMobile ? "8px" : "0",
            scrollSnapType: isMobile ? "x mandatory" : "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => router.push(lab.href)}
              style={{
                flex: isMobile ? "0 0 280px" : "1",
                scrollSnapAlign: "start",
                borderRadius: "16px",
                background: labGradients[lab.id],
                border: labBorders[lab.id],
                padding: "24px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                minHeight: "200px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: "20px",
                  color: "#FFFFFF",
                }}
              >
                {lab.name}
              </span>
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  color: "rgba(255,255,255,0.6)",
                  margin: 0,
                }}
              >
                {lab.description}
              </p>
              <span
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "12px",
                  color: lab.color,
                  marginTop: "auto",
                }}
              >
                Click to enter &rarr;
              </span>
            </button>
          ))}
        </div>

        {/* Keyword input */}
        <div
          style={{
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.02)",
            padding: "24px",
          }}
        >
          <label
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.4)",
              display: "block",
              marginBottom: "12px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Describe your situation
          </label>

          <div style={{ display: "flex", gap: "12px" }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='e.g. "I built an MVP with Cursor but it feels fragile"'
              style={{
                flex: 1,
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
                color: "#FFFFFF",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "12px 16px",
                outline: "none",
                minWidth: 0,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(85,123,255,0.5)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            />
            <button
              type="button"
              onClick={handleSubmit}
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#FFFFFF",
                background: "linear-gradient(135deg, #557BFF 0%, #406BFE 100%)",
                border: "none",
                borderRadius: "8px",
                padding: "12px 24px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              Route me
            </button>
          </div>

          {/* Result */}
          {result.type === "lab" && matchedLab && (
            <div
              style={{
                marginTop: "20px",
                padding: "20px",
                borderRadius: "10px",
                background: labGradients[matchedLab.id],
                border: labBorders[matchedLab.id],
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  Best match
                </span>
                <p
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    margin: "4px 0 0",
                  }}
                >
                  {matchedLab.name} Lab
                </p>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.6)",
                    margin: "4px 0 0",
                  }}
                >
                  {matchedLab.description}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => router.push(matchedLab.href)}
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    background: matchedLab.color,
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 20px",
                    cursor: "pointer",
                    transition: "opacity 0.2s",
                  }}
                >
                  Go to {matchedLab.name}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.5)",
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "10px 20px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#FFFFFF"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {result.type === "question" && (
            <div
              style={{
                marginTop: "20px",
                padding: "24px",
                borderRadius: "10px",
                border: "1px solid rgba(85,123,255,0.2)",
                background: "rgba(85,123,255,0.05)",
              }}
            >
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "15px",
                  color: "rgba(255,255,255,0.8)",
                  margin: "0 0 16px",
                }}
              >
                To find the right lab — are you at the <strong>idea/build</strong> stage, already have <strong>users</strong>, or dealing with <strong>internal workflow</strong> issues?
              </p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {[
                  { label: "Idea / Build", value: "idea/build" },
                  { label: "Have Users", value: "users" },
                  { label: "Internal Workflows", value: "internal workflow" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleDirectAnswer(opt.value)}
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: "13px",
                      color: "#FFFFFF",
                      background: "rgba(85,123,255,0.15)",
                      border: "1px solid rgba(85,123,255,0.3)",
                      borderRadius: "8px",
                      padding: "10px 20px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(85,123,255,0.25)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(85,123,255,0.15)"; }}
                  >
                    {opt.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleReset}
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.4)",
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "10px 20px",
                    cursor: "pointer",
                  }}
                >
                  Try again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Direct nav buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "24px",
            flexWrap: "wrap",
          }}
        >
          {LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => router.push(lab.href)}
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "13px",
                color: "rgba(255,255,255,0.4)",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "999px",
                padding: "6px 16px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(85,123,255,0.3)"; e.currentTarget.style.color = "#FFFFFF"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
            >
              {lab.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
