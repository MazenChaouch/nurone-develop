"use client";

import React, { useRef } from "react";
import { useContact } from "@/context/contact-context";
import { SectionChip } from "@/components/shared/section-chip";

type Step = {
  num: string;
  title: string;
  accent: string | null;
  side: "left" | "right" | "center";
  top: string;
  body: string;
  highlight: string | null;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Fit",
    accent: "Check",
    side: "right",
    top: "28%",
    body: "Before we sell anything, we look at your idea, MVP, product, workflow, or growth system. We identify what is real, what is risky, what is blocking progress, and whether NURONE is the right team to move it forward.",
    highlight: "This protects both sides.",
  },
  {
    num: "02",
    title: "Choose",
    accent: "The Right Lab",
    side: "left",
    top: "42%",
    body: "You enter the Lab that matches your current stage. Prototype, launch, scale, operations, talent, or growth — each path is built for a specific bottleneck, not a generic service package. No wrong team. No wasted motion.",
    highlight: null,
  },
  {
    num: "03",
    title: "Build With",
    accent: "Visibility",
    side: "right",
    top: "65%",
    body: "Execution runs on a clear weekly rhythm. You see what was done, what is next, what is blocked, who worked on what, and how every hour was used. No black box. No blind trust.",
    highlight: null,
  },
  {
    num: "04",
    title: "Stay",
    accent: "Accountable",
    side: "left",
    top: "70%",
    body: "You own the code, the assets, the systems, and the progress. If we underestimate a scoped build, we finish the agreed work. If a talent is not the right fit, we replace them fast. Accountability is built into the model.",
    highlight: null,
  },
  {
    num: "05",
    title: "Scale Or",
    accent: "Exit Cleanly",
    side: "center",
    top: "92%",
    body: "When the stage is complete, you decide what happens next. Continue with the team, unlock growth, scale the system, or leave with everything in hand. No dependency. No pressure. No messy handoff.",
    highlight: null,
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openContact } = useContact();


  return (
    <>
      {/* ── Mobile layout ─────────────────────────────────────────────── */}
      <div className="block md:hidden">
        <section
          ref={sectionRef}
          style={{
            width: "100%",
            background: "#000000",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            overflow: "hidden",
            padding: "60px 20px 80px",
          }}
        >
          {/* Heading */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              position: "relative",
              zIndex: 10,
              marginBottom: "40px",
            }}
          >
            <SectionChip label="How it works" onClick={() => {}} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "center",
                gap: "0 10px",
                marginTop: "7px",
              }}
            >
                <span
                className="whyus-gradient-left"
                style={{
                  fontFamily: "Poppins,sans-serif",
                  fontWeight: 400,
                  fontSize: "clamp(34px,9vw,44px)",
                  lineHeight: 1.15,
                }}
              >
                A Clear Path From Ambition To Execution.
              </span>
              </div>
              <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                textAlign: "center",
                maxWidth: "500px",
                margin: "10px 0 0",
              }}
            >
              First we understand where you stand. Then we choose the right Lab,<br />assemble the right team, and execute with full visibility.
            </p>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", width: "100%", position: "relative", zIndex: 10 }}>
            {STEPS.map((step, idx) => (
              <div
                key={step.num}
                style={{
                  width: "100%",
                  padding: "24px 20px",
                  borderTop: idx === 0 ? "1px solid rgba(85,123,255,0.15)" : "none",
                  borderBottom: "1px solid rgba(85,123,255,0.15)",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
                  <h3 style={{ display: "flex", alignItems: "baseline", gap: "8px", margin: 0 }}>
                    <span
                      style={{
                        background: "linear-gradient(90deg, #FFFFFF 0%, #557BFF 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        display: "inline-flex",
                        alignItems: "baseline",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Poppins,sans-serif",
                          fontWeight: 600,
                          fontSize: "28px",
                          letterSpacing: "0.02em",
                          flexShrink: 0,
                        }}
                      >
                        {step.num}.
                      </span>
                      <span
                        style={{
                          fontFamily: "Poppins,sans-serif",
                          fontWeight: 400,
                          fontSize: "28px",
                          lineHeight: 1.15,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        {step.title}{" "}
                        {step.accent && (
                          <span style={{ fontFamily: '"MGN Humble",Georgia,serif', fontStyle: "italic" }}>
                            {step.accent}
                          </span>
                        )}
                      </span>
                    </span>
                  </h3>
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans,sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "1.72",
                    color: "#969696",
                    margin: 0,
                  }}
                >
                  {step.body}{" "}
                  {step.highlight && (
                    <span style={{ color: "#FFFFFF", fontWeight: 700, fontStyle: "italic" }}>
                      {step.highlight}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={openContact}
            aria-label="Get Started"
            style={{
              marginTop: "40px",
              padding: "14px 40px",
              borderRadius: "9999px",
              background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.5) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow: "0 0 20px rgba(85,123,255,0.3), 1px -2px 11.5px 0 rgba(255,255,255,0.3) inset",
              cursor: "pointer",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              color: "#FFFFFF",
              position: "relative",
              zIndex: 10,
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 0 30px rgba(85,123,255,0.5), 1px -2px 15px 0 rgba(255,255,255,0.5) inset";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(85,123,255,0.3), 1px -2px 11.5px 0 rgba(255,255,255,0.3) inset";
            }}
          >
            Get Started
          </button>
        </section>
      </div>

      {/* ── Desktop layout ─────────────────────────────────────────────── */}
      <div className="hidden md:block" style={{ border: "none", outline: "none" }}>
        <section
          id="how-it-works"
          ref={sectionRef}
          className="relative w-full bg-black"
            style={{ height: "1600px", overflow: "visible", border: "none", outline: "none" }}
        >
          {/* Radial background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              zIndex: 0,
              background:
                "radial-gradient(ellipse 60vw 55vh at 50% 50%, rgba(64,107,254,0.1) 0%, transparent 72%)",
            }}
          />

          {/* DNA image — full height, centered horizontally, with soft edge fade */}
          <img loading="lazy"
            src="/svgs/Group 2147203914.webp"
            alt=""
            className="pointer-events-none absolute"
            style={{
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              height: "100%",
              width: "auto",
              objectFit: "contain",
              opacity: 0.7,
              zIndex: 1,
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 85% at 50% 50%, black 40%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 60% 85% at 50% 50%, black 40%, transparent 100%)",
            }}
          />

          {/* Top fade — sits above image but below heading */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20"
            style={{
              background: "linear-gradient(to bottom,#000000 0%,transparent 100%)",
            }}
          />

          {/* Bottom fade — sits above image but below heading */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
            style={{
              background: "linear-gradient(to top,#000000 0%,transparent 100%)",
            }}
          />

          {/* Extra clip to hide DNA bleed at section boundary */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
            style={{
              height: "2px",
              background: "#000000",
            }}
          />

          {/* Heading — pinned at top center above everything */}
          <div
            style={{
              position: "relative",
              zIndex: 20,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              textAlign: "center",
              paddingTop: "100px",
            }}
          >
            <SectionChip label="How it works" onClick={() => {}} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "0 10px",
                marginTop: "7px",
              }}
            >
              <span
                className="whyus-gradient-left"
                style={{
                  fontFamily: "Poppins,sans-serif",
                  fontWeight: 400,
                  fontSize: "44px",
                  lineHeight: "52.8px",
                  textAlign: "center",
                }}
              >
                A Clear Path From Ambition To Execution.
              </span>
            </div>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                textAlign: "center",
                maxWidth: "500px",
                margin: "5.16px 0 0",
              }}
            >
              First we understand where you stand. Then we choose the right Lab,<br />assemble the right team, and execute with full visibility.
            </p>
          </div>

          {/* Card connectors — Arrow 6.png */}
          {/* Card 01 connector — right side */}
          <img loading="lazy"
            src="/svgs/Arrow 6.png"
            style={{
              position: 'absolute',
              top: '26%',
              left: '34%',
              width: '34%',
              height: 'auto',
              objectFit: 'contain',
              pointerEvents: 'none',
              zIndex: 5,
              transform: 'translateY(-50%)',
              opacity: 0.9,
            }}
            alt=""
          />

          {/* Steps container — absolutely positioned to fill whole section,
              so step top % values are relative to the full 1600px height */}
          <div
            className="absolute inset-0 mx-auto pointer-events-none"
            style={{ width: "1400px", zIndex: 15 }}
          >
            {STEPS.map((step) => {
              const isRight = step.side === "right";
              const isCenter = step.side === "center";
              const CARD_W: Record<string, number> = {
                "01": 480, "02": 601, "03": 495, "04": 535, "05": 535,
              };
              const CARD_H: Record<string, number> = {
                "02": 233, "03": 257, "04": 255, "05": 231,
              };

              return (
                <React.Fragment key={step.num}>
                  <div
                    style={{
                      position: step.num === "02" ? "relative" : "absolute",
                      top: step.top,
                      ...(isCenter
                        ? { left: "50%" }
                        : isRight
                          ? { right: step.num === "03" ? "8%" : "3%" }
                          : step.num === "02"
                            ? { left: "8%" }
                            : { left: "2%" }),
                      ...(step.num === "05" ? { marginLeft: "-80px" } : {}),
                      ...(step.num === "02" || step.num === "03" || step.num === "04" || step.num === "05" ? { overflow: "visible" } : {}),
                      transform: isCenter
                        ? "translateX(-50%) translateY(-50%)"
                        : "translateY(-50%)",
                      width: `${CARD_W[step.num]}px`,
                      ...(CARD_H[step.num] ? { height: `${CARD_H[step.num]}px` } : {}),
                      zIndex: 10,
                      textAlign: isCenter ? "center" : "left",
                      userSelect: "text",
                      cursor: "default",
                      pointerEvents: "auto",
                      display: "flex",
                      flexDirection: "column",
                      gap: "11px",
                      backgroundColor: "rgba(0, 57, 255, 0.03)",
                      border: "1px solid transparent",
                      boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.12)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      padding: "20px 18px",
                    }}
                  >
                    {step.num === "02" && (
                      <img loading="lazy"
                        src="/svgs/Arrow 10.png"
                        style={{
                          position: 'absolute',
                          bottom: '100%',
                          left: '35%',
                          width: 'auto',
                          height: '80px',
                          objectFit: 'contain',
                          zIndex: 20,
                          transform: 'translateX(-50%)',
                          pointerEvents: 'none',
                        }}
                        alt=""
                      />
                    )}
                    {step.num === "03" && (
                      <img loading="lazy"
                        src="/svgs/Arrow 7.png"
                        style={{
                        position: 'absolute',
                        bottom: '100%',
                          left: '33%',
                        width: 'auto',
                        height: '220px',
                        objectFit: 'contain',
                        zIndex: 20,
                        transform: 'translateX(-50%)',
                        pointerEvents: 'none',
                        }}
                        alt=""
                      />
                    )}
                    {step.num === "04" && (
                      <img loading="lazy"
                        src="/svgs/Arrow 8.png"
                        alt=""
                        style={{
                          position: 'absolute',
                          top: '-50px',
                          right: '-120px',
                          width: '120px',
                          height: 'auto',
                          objectFit: 'contain',
                          zIndex: 20,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    {step.num === "05" && (
                      <img loading="lazy"
                        src="/svgs/Arrow 9.png"
                        alt=""
                        style={{
                          position: 'absolute',
                          bottom: '100%',
                          left: '50%',
                          width: 'auto',
                          height: '120px',
                          objectFit: 'contain',
                          zIndex: 20,
                          transform: 'translateX(-50%)',
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    {step.num === "05" && (
                      <img loading="lazy"
                        src="/svgs/Arrow 9 (1).png"
                        alt=""
                        style={{
                          position: 'absolute',
                          bottom: '65px',
                          right: '-210px',
                          width: '210px',
                          height: 'auto',
                          objectFit: 'contain',
                          zIndex: 10,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    <h3
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "baseline",
                        gap: "6px",
                        justifyContent: isCenter ? "center" : "flex-start",
                        marginBottom: "12px",
                      }}
                    >
                      <span className="gradient-title" style={{ display: "flex", flexDirection: "row", alignItems: "baseline", gap: "6px" }}>
                        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "32px", lineHeight: 0.87, letterSpacing: "-1.28px", flexShrink: 0 }}>
                          {step.num}.
                        </span>
                        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "32px", lineHeight: 0.87, letterSpacing: "-1.28px" }}>
                          {step.title}{" "}
                        </span>
                        {step.accent && (
                          <span style={{ fontFamily: '"MGN Humble", Georgia, serif', fontWeight: 400, fontSize: "32px", lineHeight: 0.87 }}>
                            {step.accent}
                          </span>
                        )}
                      </span>
                    </h3>

                    <p
                      style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 400,
                        fontSize: '20px',
                        lineHeight: '24px',
                        letterSpacing: '-0.32px',
                        color: "#969696",
                        margin: 0,
                      }}
                    >
                      {step.body}{" "}
                      {step.highlight && (
                        <span
                          style={{
                            color: "#FFFFFF",
                            fontWeight: 700,
                            fontStyle: "italic",
                            display: "block",
                          }}
                        >
                          {step.highlight}
                        </span>
                      )}
                    </p>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* CTA */}
          <div
            style={{
              position: "absolute",
              bottom: "-80px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 30,
            }}
          >
            <span
              onClick={openContact}
              role="button"
              aria-label="Get Started"
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                lineHeight: 0,
              }}
            >
              <img
                loading="lazy"
                src="/svgs/get started.png"
                alt=""
                style={{
                  width: "400px",
                  height: "44px",
                  display: "block",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  color: "#FFFFFF",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                GET STARTED
              </span>
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
