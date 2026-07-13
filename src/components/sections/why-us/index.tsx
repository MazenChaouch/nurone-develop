"use client";

import { useState, useEffect } from "react";
import { formatMillions } from "@/components/motion/count-up";
import { SectionChip } from "@/components/shared/section-chip";

/* ── Feature cards data ──────────────────────────────────────────────── */
interface FeatureCard {
  title: string;
  body: [string, string] | [string];
  imgSrc: string;
}

const FEATURE_CARDS: FeatureCard[] = [
  {
    title: "Technical Backbone",
    body: ["We build and rebuild products with the architecture, code quality,", "and delivery discipline needed to scale."],
    imgSrc: "/svgs/Group%202147203909.svg",
  },
  {
    title: "Agentic Operations",
    body: ["We combine AI systems, automations, and expert operators", "to remove bottlenecks and accelerate execution."],
    imgSrc: "/svgs/Card%202.svg",
  },
  {
    title: "Growth Infrastructure",
    body: ["We turn positioning, outbound, inbound, and ads", "into repeatable systems for leads, pipeline, and revenue."],
    imgSrc: "/svgs/Card%203.svg",
  },
];

function FeatureCardView({ card, showTopImage }: { card: FeatureCard; showTopImage?: boolean }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        background: "#0A0A0A",
        borderRadius: "16px",
        border: "1px solid rgba(213, 213, 213, 0.08)",
        padding: "50px 50px 50px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        userSelect: "text",
        cursor: "default",
      }}
    >
      {/* Left border line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "24px",
          width: "1px",
          height: "280px",
          background: "linear-gradient(180deg, rgba(213,213,213,0) 0%, rgba(213,213,213,0.24) 29.4%, rgba(213,213,213,0.84) 72.35%, rgba(213,213,213,0) 100%)",
        }}
      />
      {/* Right border line */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: "24px",
          width: "1px",
          height: "280px",
          background: "linear-gradient(180deg, rgba(213,213,213,0) 0%, rgba(213,213,213,0.49) 29.4%, rgba(213,213,213,0.22) 72.35%, rgba(213,213,213,0) 100%)",
        }}
      />

      {showTopImage ? (
        <img
          src={card.imgSrc}
          alt=""
          loading="lazy"
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "227px",
            height: "auto",
            pointerEvents: "none",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "227px",
            height: "57px",
            background: "linear-gradient(180deg, rgba(0,57,255,0.3) 0%, rgba(85,123,255,0.3) 100%)",
            filter: "blur(9px)",
            borderRadius: "0 0 50% 50%",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Card image — icon area */}
      <div
        style={{
          width: "100%",
          height: "80px",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          marginBottom: "16px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <img
          src={card.imgSrc}
          alt=""
          loading="lazy"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            objectFit: "cover",
            objectPosition: "center top",
          }}
        />
      </div>

      {/* Title */}
      <h4
        style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 600,
          fontSize: "20px",
          lineHeight: "33px",
          color: "#FFFFFF",
          margin: "0 0 8px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {card.title}
      </h4>

      {/* Body text */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {card.body.map((line, i) => (
          <p
            key={i}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "27px",
              color: "#92969F",
              margin: 0,
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export function WhyUsSection() {

  return (
    <>
      {/* ── Mobile layout (< 768 px) ─────── */}
      <div className="block md:hidden w-full">
        <section
          style={{
            width: "100%",
            background: "#000000",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "84px 20px 72px",
            gap: "0",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Heading */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                marginBottom: "25px",
              }}
            >
              <SectionChip label="The NURONE Difference" onClick={() => {}} />
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  justifyContent: "center",
                  gap: "0 10px",
                }}
              >
                <span
                  className="whyus-gradient-left"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(28px,8vw,40px)",
                    lineHeight: 1.2,
                  }}
                >
                  Not another agency.
                </span>
                <span
                  className="whyus-gradient-right"
                  style={{
                    fontFamily: '"MGN Humble", Georgia, serif',
                    fontWeight: 400,
                    fontSize: "clamp(28px,8vw,40px)",
                    lineHeight: 1.2,
                  }}
                >
                  An execution system.
                </span>
              </div>
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "25.6px",
                  letterSpacing: "-0.32px",
                  color: "#D5DBE6",
                  textAlign: "center",
                  marginTop: "5.16px",
                  maxWidth: "620px",
                }}
              >
                Built for founders who want speed, technical depth, AI leverage,
                and revenue growth in one team.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "100%",
                maxWidth: "480px",
                marginBottom: "36px",
              }}
            >
              {FEATURE_CARDS.map((card, index) => (
                <FeatureCardView key={card.title} card={card} showTopImage />
              ))}
            </div>

            {/* ── Stats row */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "28px",
                width: "100%",
              }}
            >
              {[
                {
                  value: "72h",
                  label: "Prototype Sprint",
                },
                {
                  value: "100%",
                  label: "Tracked Execution",
                },
                {
                  value: "€10M+",
                  label: "Revenue Pipeline",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <div
                    className="stat-number-gradient"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 700,
                      fontSize: "clamp(40px,12vw,56px)",
                      lineHeight: 1,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {stat.value}
                  </div>
                  <span
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 500,
                      fontSize: "clamp(13px,3.5vw,15px)",
                      color: "#D5DBE6",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── Desktop layout (>= 768 px) ─────── */}
      <div className="hidden md:block w-full">
        <div style={{ position: "relative" }}>
          <section
            style={{
              position: "relative",
              width: "100%",
              background: "#000000",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "160px 40px",
              overflow: "hidden",
            }}
          >
            {/* Top seam fade */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "80px",
                background:
                  "linear-gradient(to bottom, #000000 0%, transparent 100%)",
                pointerEvents: "none",
                zIndex: 12,
              }}
            />
            {/* Bottom seam fade */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "80px",
                background: "linear-gradient(to top, #000000 0%, transparent 100%)",
                pointerEvents: "none",
                zIndex: 12,
              }}
            />
            {/* Ambient echo */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "-80px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "900px",
                height: "300px",
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(64,107,254,0.18) 0%, rgba(64,107,254,0.06) 50%, transparent 75%)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            {/* ── Title block ─────────── */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative",
                zIndex: 10,
              }}
            >
              <SectionChip label="The NURONE Difference
" onClick={() => {}} className="mb-6" />
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0 10px",
                  lineHeight: "53px",
                }}
              >
                <span
                  className="whyus-gradient-left"
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "44px",
                    lineHeight: "53px",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  Not another agency.
                </span>
                <span
                  className="whyus-gradient-right"
                  style={{
                    fontFamily: '"MGN Humble", Georgia, serif',
                    fontWeight: 400,
                    fontSize: "44px",
                    lineHeight: "53px",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                >
                  An execution system.
                </span>
              </div>
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "25.6px",
                  letterSpacing: "-0.32px",
                  color: "#D5DBE6",
                  textAlign: "center",
                  marginTop: "5.16px",
                  maxWidth: "620px",
                }}
              >
                Built for founders who want speed, technical depth, AI leverage,
                and revenue growth in one team.
              </p>
            </div>

            {/* ── Feature cards grid ──────── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
                width: "100%",
                maxWidth: "1200px",
                marginTop: "30px",
                position: "relative",
                zIndex: 5,
              }}
            >
              {FEATURE_CARDS.map((card, index) => (
                <FeatureCardView key={card.title} card={card} showTopImage />
              ))}
            </div>

            {/* ── Stats row ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
                width: "100%",
                maxWidth: "1200px",
                marginTop: "1px",
                position: "relative",
                zIndex: 5,
              }}
            >
              {[
                { end: "72h", label: "Prototype Sprint" },
                { end: "100%", label: "Tracked Execution" },
                { end: "€10M+", label: "Revenue Pipeline" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "12px",
                    paddingTop: "20px",
                  }}
                >
                  <div
                    className="stat-number-gradient"
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 700,
                      fontSize: "55.3px",
                      lineHeight: "70px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {stat.end}
                  </div>
                  <span
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 500,
                      fontSize: "16px",
                      lineHeight: "27px",
                      color: "#ADB0B7",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
