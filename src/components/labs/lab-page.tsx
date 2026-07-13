"use client";

import React, { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionChip } from "@/components/shared/section-chip";
import { SectionTransition } from "@/components/layout/section-transition";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { LabSidebar } from "./lab-sidebar";
import { LabTransition } from "@/components/layout/lab-flash-transition";
import type { LabData } from "@/data/labs";
import dynamic from "next/dynamic";

const UnleashYourDreamSection = dynamic(() => import("@/components/sections/unleash-your-dream").then(m => m.UnleashYourDreamSection));
const NuroneFooterSection = dynamic(() => import("@/components/nurone-footer-section").then(m => m.NuroneFooterSection));

function getTechIconSvg(icon: string) {
  const name = icon.toLowerCase();
  if (name.includes("figma") || name.includes("miro") || name.includes("linear") || name.includes("notion") || name.includes("airtable")) {
    return <img loading="lazy" src="/svgs/Frame%20(2).png" width={20} height={20} alt="" />;
  }
  if (name.includes("framer") || name.includes("spline") || name.includes("lovable")) {
    return <img loading="lazy" src="/svgs/Frame%20(1).png" width={20} height={20} alt="" />;
  }
  if (name.includes("next") || name.includes("react") || name.includes("node")) {
    return <img loading="lazy" src="/svgs/2921829994.png" width={20} height={20} alt="" />;
  }
  if (name.includes("supabase") || name.includes("postgresql") || name.includes("prisma") || name.includes("firebase")) {
    return <img loading="lazy" src="/svgs/Frame.png" width={20} height={20} alt="" />;
  }
  if (name.includes("cursor") || name.includes("bubble") || name.includes("claude")) {
    return <img loading="lazy" src="/svgs/Frame%20(2).png" width={20} height={20} alt="" />;
  }
  if (name.includes("stripe") || name.includes("resend") || name.includes("posthog") || name.includes("sentry") || name.includes("vercel")) {
    return <img loading="lazy" src="/svgs/Frame.png" width={20} height={20} alt="" />;
  }
  if (name.includes("github") || name.includes("sonarqube") || name.includes("jest")) {
    return <img loading="lazy" src="/svgs/Frame%20(2).png" width={20} height={20} alt="" />;
  }
  if (name.includes("typescript") || name.includes("docker") || name.includes("terraform") || name.includes("redis")) {
    return <img loading="lazy" src="/svgs/2921829994.png" width={20} height={20} alt="" />;
  }
  if (name.includes("aws")) {
    return <img loading="lazy" src="/svgs/2921829994.png" width={20} height={20} alt="" />;
  }
  if (name.includes("openai") || name.includes("anthropic") || name.includes("langchain") || name.includes("pinecone") || name.includes("n8n") || name.includes("make") || name.includes("zapier") || name.includes("webhooks")) {
    return <img loading="lazy" src="/svgs/Frame%20(1).png" width={20} height={20} alt="" />;
  }
  if (name.includes("datadog") || name.includes("metabase") || name.includes("power") || name.includes("bigquery")) {
    return <img loading="lazy" src="/svgs/Frame.png" width={20} height={20} alt="" />;
  }
  if (name.includes("retool") || name.includes("appsmith") || name.includes("hubspot") || name.includes("rive")) {
    return <img loading="lazy" src="/svgs/Frame%20(2).png" width={20} height={20} alt="" />;
  }
  if (name.includes("jira")) {
    return <img loading="lazy" src="/svgs/2921829994.png" width={20} height={20} alt="" />;
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(213,219,230,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

function SectionHeader({ pill, headline, subline }: { pill: string; headline: string; subline: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "48px" }}>
      <SectionChip label={pill} />
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "center", gap: "0 8px", marginTop: "14px", marginBottom: "8px" }}>
        <span className="whyus-gradient-left" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "clamp(28px, 4vw, 44px)", lineHeight: "1.2" }}>
          {headline}
        </span>
      </div>
      <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "14px", color: "rgba(255,255,255,0.55)", maxWidth: "620px", marginTop: "10px" }}>
        {subline}
      </p>
    </div>
  );
}

function ProcessCard({ text, description, isMobile }: {
  text: string;
  description: string;
  isMobile: boolean;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: isMobile ? "345px" : "650px",
        borderRadius: isMobile ? "7px" : "18px",
        border: `1px solid ${hovered ? "rgba(85,123,255,0.35)" : "rgba(255,255,255,0.12)"}`,
        background: hovered
          ? "rgba(85,123,255,0.07)"
          : "rgba(0,0,0,0.40)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        boxShadow: hovered
          ? "0 10px 40px rgba(85,123,255,0.12), inset 0 1px 0 rgba(255,255,255,0.15)"
          : "0 10px 30px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
        padding: hovered
          ? (isMobile ? "16px 24px" : "20px 28px")
          : (isMobile ? "0 24px" : "0 28px"),
        height: hovered ? "auto" : (isMobile ? "48px" : "72px"),
        minHeight: isMobile ? "48px" : "72px",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Title — always visible */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
      }}>
        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 500,
          fontSize: isMobile ? "14px" : "16px",
          color: hovered ? "#FFFFFF" : "rgba(255,255,255,0.85)",
          margin: 0,
          transition: "color 0.3s ease",
          lineHeight: 1.4,
        }}>
          {text}
        </p>
        {/* Arrow indicator */}
        <svg
          style={{
            flexShrink: 0,
            transform: hovered ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
            opacity: hovered ? 1 : 0.3,
          }}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M5 12H19M19 12L13 6M19 12L13 18"
            stroke={hovered ? "#557BFF" : "#FFFFFF"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Description — only visible on hover */}
      <div style={{
        opacity: hovered ? 1 : 0,
        maxHeight: hovered ? "200px" : "0",
        overflow: "hidden",
        transition: "opacity 0.35s ease 0.05s, max-height 0.4s ease",
        marginTop: hovered ? "12px" : "0",
      }}>
        <div style={{
          width: "32px",
          height: "1px",
          background: "rgba(85,123,255,0.5)",
          marginBottom: "10px",
        }} />
        <p style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 400,
          fontSize: isMobile ? "13px" : "14px",
          color: "rgba(213,219,230,0.75)",
          margin: 0,
          lineHeight: 1.65,
          letterSpacing: "-0.01em",
        }}>
          {description}
        </p>
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: { title: string; description: string; techStack: string[]; highlight?: boolean } }) {
  return (
    <div style={{
      position: "relative",
      borderRadius: "25px",
      background: "url(/svgs/card.png) center/cover no-repeat",
      padding: "72px 30px 32px 30px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: "100%",
      maxWidth: "365px",
      height: "378px",
      overflow: "hidden",
      flexShrink: 0,
    }}>
      <div style={{ position: "relative", zIndex: 1 }}>
        <h3 style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 500,
          fontSize: "24px",
          backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          display: "inline-block",
          margin: "0 0 24px 0",
          lineHeight: "1.1",
          letterSpacing: "-0.5px",
        }}>
          {service.title}
        </h3>
        <p style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: 400,
          fontSize: "16px",
          lineHeight: "25.6px",
          letterSpacing: "-0.32px",
          color: "#D5DBE6",
          margin: 0,
        }}>
          {service.description}
        </p>
      </div>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "14px",
        position: "relative",
        zIndex: 1,
        marginTop: "auto",
      }}>
        {service.techStack.map((icon) => (
          <div key={icon} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {getTechIconSvg(icon)}
            </div>
            <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.60)", whiteSpace: "nowrap", letterSpacing: "0.01em" }}>
              {icon}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LabPage({ data }: { data: LabData }) {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const finalCtaRef = useRef<HTMLElement>(null);
  const nextLabPath = data.meta?.nextLabPath ?? null;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const S = data.services.items.length;
  const prevService = () => setActiveServiceIdx((i) => (i - 1 + S) % S);
  const nextService = () => setActiveServiceIdx((i) => (i + 1) % S);
  const toggleFaq = (i: number) => setOpenFaqIdx(openFaqIdx === i ? null : i);

  return (
    <>
      <style>{labsStyles}</style>
      <Navbar alwaysVisible />
      <main style={{ background: "#000000", minHeight: "100vh", overflowX: "hidden" }}>
        {/* ── Hero ───────────────────────────────────────────────────── */}
        <section style={{ position: "relative", width: "100%", paddingTop: "140px", paddingBottom: "0", overflow: "hidden" }}>
          <img loading="lazy" src="/svgs/sky_lights.svg" alt="" aria-hidden style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", opacity: 0.5, mixBlendMode: "screen", objectFit: "cover" }} />
          <div aria-hidden className="hero-stars-mask" style={{ position: "absolute", inset: 0, backgroundImage: "url('/svgs/stars_texture.svg')", backgroundRepeat: "repeat", backgroundSize: "auto", pointerEvents: "none", zIndex: 1 }} />
          <div aria-hidden style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "800px", height: "600px", background: "radial-gradient(50% 50% at 50% 30%, rgba(23,70,234,0.35) 0%, transparent 100%)", zIndex: 1, pointerEvents: "none" }} />

          <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 24px" }}>
            <span style={{ fontFamily: '"MGN Humble", serif', fontWeight: 400, fontSize: "clamp(20px, 3vw, 32px)", color: "#FFFFFF", opacity: 0.9, marginBottom: "8px" }}>
              {data.hero.eyebrow}
            </span>
            <h1 className="doors-foundation-gradient" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "clamp(52px, 8vw, 96px)", lineHeight: "1.1", letterSpacing: "-1px", margin: "0 0 16px" }}>
              {data.hero.headline}
            </h1>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "clamp(14px, 1.5vw, 16px)", lineHeight: "1.6", color: "rgba(255,255,255,0.75)", maxWidth: "560px", margin: "0 0 28px", whiteSpace: "pre-line" }}>
              {data.hero.subline}
            </p>
            <div style={{ position: "relative" }}>
              <div aria-hidden style={{ position: "absolute", top: "-5px", left: "10%", width: "35%", height: "10px", background: "rgba(255,255,255,0.5)", filter: "blur(6px)", borderRadius: "50%", zIndex: 1, pointerEvents: "none" }} />
              <button onClick={() => { window.location.href = '/the-system'; }} className="enter-system-btn" aria-label={data.hero.cta}>
                {data.hero.cta}
              </button>
            </div>
          </div>

          <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center", alignItems: "center", gap: isMobile ? "12px" : "clamp(32px, 8vw, 100px)", padding: "40px 24px 32px", flexWrap: "nowrap" }}>
            {data.hero.stats.map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: isMobile ? "4px" : "10px" }}>
                <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: isMobile ? "16px" : "clamp(28px, 4vw, 56px)", lineHeight: 1, background: "linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {stat.value}
                </span>
                <span style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: isMobile ? "8px" : "clamp(12px, 1.2vw, 16px)", color: "#ADB0B7", lineHeight: 1.3, whiteSpace: "nowrap" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Who Is This For ─────────────────────────────────────────── */}
        <section style={{ position: "relative", width: "100%", background: "#000000", padding: "80px 24px 120px", overflow: "hidden", minHeight: "700px" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80vw 60vh at 50% 50%, rgba(64,107,254,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />
          {isMobile && (
            <img loading="lazy" src="/svgs/line1mob.png" alt="" style={{ position: "absolute", left: "50%", top: "55%", transform: "translate(-50%, -50%)", width: "120vw", height: "auto", pointerEvents: "none", zIndex: 0 }} />
          )}
          <div style={{ position: "relative", zIndex: 3, maxWidth: "1100px", margin: "0 auto 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <SectionChip label={data.whoFor.pill} />
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "center", gap: "0 8px", marginTop: "14px", marginBottom: "8px" }}>
              <span className="whyus-gradient-left" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "clamp(28px, 4vw, 44px)", lineHeight: "1.2" }}>
                {data.whoFor.headline}
              </span>
            </div>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "14px", color: "rgba(255,255,255,0.55)", marginTop: "6px", textAlign: "center" }}>
              {data.whoFor.subline}
            </p>
          </div>

          {!isMobile && (
            <img loading="lazy" src="/svgs/gradient-line 2.png" alt="" aria-hidden style={{ position: "absolute", left: 0, top: "80%", transform: "translateY(-50%)", width: "100%", height: "auto", zIndex: 1, pointerEvents: "none", opacity: 0.85 }} />
          )}

          <div aria-hidden style={{ position: "absolute", left: isMobile ? "50%" : "-10px", top: isMobile ? "80%" : "65%", transform: isMobile ? "translate(-50%, -50%) rotate(10deg)" : "translateY(-50%) rotate(10deg)", transformOrigin: "center center", width: isMobile ? "360px" : "clamp(696px, 72vw, 744px)", zIndex: 2, pointerEvents: "none" }}>
            <div style={{ WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}>
              <img loading="lazy" src="/svgs/Group 2147203884.png" alt="" style={{ width: "100%", height: "auto", display: "block", maskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)" }} />
            </div>
          </div>

          <div style={{ position: "relative", zIndex: 3, maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", gap: "60px", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 300px", minWidth: 0, maxWidth: "650px", marginLeft: "auto" }}>
              <div style={{ position: isMobile ? "relative" : undefined, zIndex: isMobile ? 1 : undefined, display: "flex", flexDirection: "column", gap: "12px" }}>
                {data.whoFor.cards.map((card, i) => (
                  <ProcessCard
                    key={i}
                    text={card.title}
                    description={card.description}
                    isMobile={isMobile}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ────────────────────────────────────────────────── */}
        <section style={{ position: "relative", width: "100%", background: "#000000", padding: "80px 24px 140px", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90vw 50vh at 50% 40%, rgba(64,107,254,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
          {isMobile ? (
            <img loading="lazy" src="/svgs/line2mob.png" alt="" style={{ position: "absolute", right: "0", top: "0", height: "100%", width: "auto", pointerEvents: "none", zIndex: 0 }} />
          ) : (
            <img loading="lazy" src="/svgs/gradient-line.png" alt="" aria-hidden style={{ position: "absolute", left: "0", top: "45%", transform: "translateY(-50%)", width: "100%", height: "auto", zIndex: 0, pointerEvents: "none", opacity: 0.85 }} />
          )}

          <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto" }}>
            <SectionHeader pill={data.services.pill} headline={data.services.headline} subline={data.services.subline} />

            <div style={{ position: "relative", width: "100%" }}>
              {isMobile ? (
                <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <ServiceCard service={data.services.items[activeServiceIdx]} />
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "24px" }}>
                    <button type="button" onClick={prevService} aria-label="Previous service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px", transform: "scaleX(-1)" }} />
                    </button>
                    {data.services.items.map((_, i) => (
                      <button key={i} type="button" onClick={() => setActiveServiceIdx(i)} aria-label={`Service ${i + 1}`} style={{ width: 8, height: 8, borderRadius: 999, background: "#ffffff", opacity: activeServiceIdx === i ? 1 : 0.3, border: "none", padding: 0, cursor: "pointer", transition: "opacity 0.2s" }} />
                    ))}
                    <button type="button" onClick={nextService} aria-label="Next service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px" }} />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ display: "flex", flexDirection: "row", gap: "20px", alignItems: "stretch", justifyContent: "center", width: "100%" }}>
                    {[0, 1, 2].map((offset) => {
                      const idx = (activeServiceIdx + offset) % S;
                      return <ServiceCard key={data.services.items[idx].title} service={data.services.items[idx]} />;
                    })}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "32px" }}>
                    <button type="button" onClick={prevService} aria-label="Previous service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px", transform: "scaleX(-1)" }} />
                    </button>
                    {data.services.items.map((_, i) => (
                      <button key={i} type="button" onClick={() => setActiveServiceIdx(i)} aria-label={`Service ${i + 1}`} style={{ width: 8, height: 8, borderRadius: 999, background: "#ffffff", opacity: activeServiceIdx === i ? 1 : 0.3, border: "none", padding: 0, cursor: "pointer", transition: "opacity 0.2s" }} />
                    ))}
                    <button type="button" onClick={nextService} aria-label="Next service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px" }} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Process / How It Works ──────────────────────────────────── */}
        <section style={{ position: "relative", width: "100%", background: "#000000", padding: isMobile ? "40px 16px" : "40px 24px 120px", overflow: "hidden", boxSizing: "border-box" }}>
          <div aria-hidden style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "800px", height: "600px", background: "radial-gradient(50% 50% at 50% 50%, rgba(23,70,234,0.18) 0%, transparent 100%)", zIndex: 0, pointerEvents: "none" }} />
          <div aria-hidden style={{ position: "absolute", top: isMobile ? "40%" : "20%", left: isMobile ? "50%" : "77%", transform: "translate(-50%, -50%)", width: isMobile ? "500px" : "640px", height: isMobile ? "500px" : "640px", zIndex: 0, pointerEvents: "none", WebkitMaskImage: "linear-gradient(to left, transparent 0%, black 30%)", maskImage: "linear-gradient(to left, transparent 0%, black 30%)" }}>
            <img loading="lazy" src="/svgs/labs-rings.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "screen" }} />
          </div>

          <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "60px" }}>
              <div style={{ marginBottom: "16px" }}><SectionChip label="Process" /></div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0 10px", lineHeight: "53px" }}>
                <span className="whyus-gradient-left" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "44px", lineHeight: "53px", display: "inline-flex", alignItems: "center" }}>
                  {data.process.headline.split(" ").slice(0, -1).join(" ")}{" "}
                </span>
                <span className="whyus-gradient-right" style={{ fontFamily: '"MGN Humble", Georgia, serif', fontWeight: 400, fontSize: "44px", lineHeight: "53px", display: "inline-flex", alignItems: "center" }}>
                  {data.process.headline.split(" ").slice(-1)}
                </span>
              </div>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "25.6px", letterSpacing: "-0.32px", color: "#D5DBE6", textAlign: "center", marginTop: "5.16px", maxWidth: "620px", marginRight: "auto", marginLeft: "auto" }}>
                {data.process.subline}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? "8px" : "0px", alignItems: "flex-start" }}>
              {isMobile ? (
                <>
                  {data.process.steps.map((step, idx) => {
                    const isActive = activeProcessStep === idx;
                    return (
                      <div key={step.title}>
                        <button onClick={() => setActiveProcessStep(idx)} className={`process-nav-item ${isActive ? "active" : ""}`}>
                          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                            <span className={isActive ? "active-step-gradient" : ""} style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "24px" }}>
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className={isActive ? "active-step-gradient" : ""} style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: "24px", whiteSpace: "normal" }}>
                              {step.title}
                            </span>
                          </div>
                          {isActive && (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#557BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>
                        {isActive && (
                          <div style={{ position: "relative" }}>
                            <img loading="lazy" src="/svgs/labs-rings.png" alt="" style={{ position: "absolute", top: "-20px", right: "-20px", width: "140px", height: "140px", objectFit: "contain", zIndex: 0, opacity: 0.6, pointerEvents: "none" }} />
                            <div style={{ position: "relative", zIndex: 2, width: "100%", borderRadius: "20px", background: "rgba(255,255,255,0.02)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 4px 30px rgba(0,0,0,0.1)", padding: "20px", display: "flex", flexDirection: "column", height: "auto", marginBottom: "0" }}>
                              <h3 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500, fontSize: "28px", lineHeight: "30.8px", letterSpacing: "-0.56px", color: "#E2E1DF", margin: "0 0 8px 0", whiteSpace: "normal" }}>{step.title}</h3>
                              <p style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500, fontSize: "16px", lineHeight: "22.4px", letterSpacing: "0%", color: "#9E9E9E", margin: "0 0 16px 0", whiteSpace: "normal" }}>{step.subtitle}</p>
                              <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginBottom: "20px" }} />
                              <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                                {step.bullets.map((b, i) => (
                                  <li key={i} className="process-bullet-item"><span className="process-bullet-dot" /><span>{b}</span></li>
                                ))}
                              </ul>
                              <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "13px", lineHeight: "1.5", color: "rgba(255,255,255,0.5)", marginTop: "16px" }}>{step.bottomNote}</p>
                              <button onClick={() => { window.location.href = '/the-system'; }} className="enter-system-btn" style={{ marginTop: "16px", width: "100%" }}>{step.cta}</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "24px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <img loading="lazy" src="/svgs/box.png" width={49} height={49} alt="" />
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <h4 style={{ fontFamily: '"MGN Humble", Georgia, serif', fontSize: data.id === "foundation" ? "16px" : "24px", lineHeight: "1.4", letterSpacing: data.id === "foundation" ? "-0.8px" : "-1.44px", backgroundImage: "linear-gradient(90deg, #7F9CFF 0%, #557BFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", color: "transparent", whiteSpace: "normal", margin: 0 }}>
                        + {data.process.calloutLabel}
                      </h4>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: data.id === "foundation" ? "11px" : "13px", lineHeight: "1.5", letterSpacing: data.id === "foundation" ? "-0.2px" : "-0.3px", color: data.id === "foundation" ? "rgba(213,219,230,0.6)" : "#E2E1DF", margin: 0 }}>
                        {data.process.calloutText}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ flex: "0 0 480px", minWidth: "480px", maxWidth: "480px" }}>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {data.process.steps.map((step, idx) => {
                        const isActive = activeProcessStep === idx;
                        return (
                          <button key={step.title} onClick={() => setActiveProcessStep(idx)} className={`process-nav-item ${isActive ? "active" : ""}`}>
                            <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                              <span className={isActive ? "active-step-gradient" : ""} style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "24px" }}>
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className={isActive ? "active-step-gradient" : ""} style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: "24px", whiteSpace: "nowrap" }}>
                                {step.title}
                              </span>
                            </div>
                            {isActive && (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#557BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "24px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <img loading="lazy" src="/svgs/box.png" width={49} height={49} alt="" />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <h4 style={{ fontFamily: '"MGN Humble", Georgia, serif', fontSize: data.id === "foundation" ? "16px" : "24px", lineHeight: "1.4", letterSpacing: data.id === "foundation" ? "-0.8px" : "-1.44px", backgroundImage: "linear-gradient(90deg, #7F9CFF 0%, #557BFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", color: "transparent", whiteSpace: "nowrap", margin: 0 }}>
                          + {data.process.calloutLabel}
                        </h4>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: data.id === "foundation" ? "11px" : "13px", lineHeight: "1.5", letterSpacing: data.id === "foundation" ? "-0.2px" : "-0.3px", color: data.id === "foundation" ? "rgba(213,219,230,0.6)" : "#E2E1DF", margin: 0 }}>
                          {data.process.calloutText}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ position: "relative", zIndex: 2, marginLeft: "40px", flex: "1", maxWidth: "680px" }}>
                    <div style={{ position: "relative", zIndex: 2, width: "100%", borderRadius: "20px", background: "rgba(255,255,255,0.02)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 4px 30px rgba(0,0,0,0.1)", padding: "40px 32px", display: "flex", flexDirection: "column", minHeight: "381px", justifyContent: "space-between" }}>
                      <div>
                        <h3 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500, fontSize: "28px", lineHeight: "30.8px", letterSpacing: "-0.56px", color: "#E2E1DF", margin: "0 0 8px 0", whiteSpace: "normal" }}>
                          {data.process.steps[activeProcessStep].title}
                        </h3>
                        <p style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500, fontSize: "16px", lineHeight: "22.4px", letterSpacing: "0%", color: "#9E9E9E", margin: "0 0 24px 0" }}>
                          {data.process.steps[activeProcessStep].subtitle}
                        </p>
                        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginBottom: "28px" }} />
                        <div style={{ minHeight: "180px" }}>
                          <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                            {data.process.steps[activeProcessStep].bullets.map((b, i) => (
                              <li key={i} className="process-bullet-item"><span className="process-bullet-dot" /><span>{b}</span></li>
                            ))}
                          </ul>
                          <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "14px", lineHeight: "1.5", color: "rgba(255,255,255,0.5)", marginTop: "20px" }}>
                            {data.process.steps[activeProcessStep].bottomNote}
                          </p>
                        </div>
                      </div>
                      <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginTop: "24px" }} />
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "32px", flexWrap: "wrap", gap: "16px" }}>
                        <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "20px", lineHeight: "48px", letterSpacing: "-1.44px", backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", display: "inline-block" }}>
                          *Only 5 spots per month*
                        </span>
                        <button onClick={() => { window.location.href = '/the-system'; }} className="enter-system-btn" style={{ width: "290px", height: "39px", margin: 0 }}>
                          {data.process.steps[activeProcessStep].cta}
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section id="faq" className="relative w-full py-32" style={{ background: "#000000", overflow: "clip", marginTop: "160px" }}>
          <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
            <div className="flex flex-col items-center">
              <div className="flex flex-col items-center text-center">
                <SectionChip label={data.faq.pill} onClick={() => {}} />
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0 10px", marginTop: "24px" }}>
                  <span className="doors-foundation-gradient" style={{ fontFamily: "Poppins,sans-serif", fontWeight: 400, fontSize: "44px", lineHeight: "52.8px", letterSpacing: 0, textAlign: "center" }}>
                    {data.faq.headline}
                  </span>
                </div>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "25.6px", letterSpacing: "-0.32px", color: "#D5DBE6", textAlign: "center", maxWidth: "620px", margin: "5.16px 0 0" }}>
                  {data.faq.subline}
                </p>
              </div>

              <div className="relative w-full max-w-4xl mt-12">
                {data.faq.items.map((item, i) => (
                  <div key={i} className="group relative overflow-hidden" style={{ borderRadius: "12px", background: openFaqIdx === i ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.00)", boxShadow: "inset 0 2px 0 0 rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.08)", marginTop: i > 0 ? "20px" : "0" }}>
                    <div className="relative z-20">
                      <button onClick={() => toggleFaq(i)} aria-expanded={openFaqIdx === i} className="w-full min-h-20 px-7 flex items-center justify-between gap-5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_rgba(85,123,255,0.5)] focus-visible:rounded-[10px]">
                        <span className="text-white" style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 500, fontSize: "20px", lineHeight: "32px" }}>
                          {item.question}
                        </span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`shrink-0 transition-transform duration-300 ${openFaqIdx === i ? "rotate-180" : ""}`}>
                          <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {openFaqIdx === i && (
                        <div className="overflow-hidden">
                          <p className="px-7 pt-3 pb-7" style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "28px", color: "rgba(213,219,230,0.65)" }}>
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SectionTransition from="#000000" to="#000000" />
      <TestimonialsSection />
      <SectionTransition from="#05050D" to="#000000" />

      {/* ── Final CTA (faq.webp background) ─────────────────── */}
      <section ref={finalCtaRef} style={{ position: "relative", width: "100%", background: "#000000", overflow: "hidden" }}>
        <div style={{ position: "relative", width: "100%", paddingLeft: isMobile ? "20px" : "50px", paddingRight: isMobile ? "20px" : "50px", boxSizing: "border-box" }}>
          <img
            src={isMobile ? "/svgs/mobil.png" : "/svgs/faq.webp"}
            alt=""
            loading="lazy"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
          {isMobile ? (
            <>
              <div style={{ position: "absolute", top: 0, left: "20px", right: "20px", bottom: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "center", textAlign: "center", paddingTop: "8%", pointerEvents: "none" }}>
                <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400, fontSize: "20px", lineHeight: "1.15", color: "#FFFFFF", display: "block", marginBottom: "2px", whiteSpace: "pre-line" }}>
                  {data.finalCTA.headline.split('\n')[0]}
                </span>
                <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 400, fontSize: "20px", lineHeight: "1.15", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "10px", whiteSpace: "pre-line" }}>
                  {data.finalCTA.headline.split('\n')[1]}
                </span>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "10px", lineHeight: "1.4", color: "rgba(213,219,230,0.85)", margin: "0 0 12px 0", textAlign: "center", maxWidth: "260px" }}>
                  {data.finalCTA.rightText}
                </p>
                <span style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 600, fontSize: "7px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#FFFFFF", alignSelf: "flex-start", marginLeft: "36px", marginTop: "114px" }}>
                  {data.finalCTA.cta}
                </span>
              </div>
              <p style={{ position: "absolute", top: "45%", left: 0, right: 0, textAlign: "center", fontFamily: "DM Sans, sans-serif", fontSize: "9px", color: "rgba(255,255,255,0.35)", margin: 0 }}>
                {data.finalCTA.microline}
              </p>
            </>
          ) : (
            <>
              <div style={{ position: "absolute", top: 20, left: "50px", right: "50px", bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", textAlign: "left", pointerEvents: "none", maxWidth: "60%" }}>
                <span style={{ fontFamily: '"MGN Humble", serif', fontWeight: 400, fontSize: "clamp(28px, 3vw, 44px)", lineHeight: "1.2", color: "#FFFFFF", display: "block", whiteSpace: "pre-line" }}>
                  {data.finalCTA.headline.split('\n')[0]}
                </span>
                <span style={{ fontFamily: '"MGN Humble", serif', fontWeight: 400, fontSize: "clamp(28px, 3vw, 44px)", lineHeight: "1.2", color: "rgba(255,255,255,0.4)", display: "block", whiteSpace: "pre-line" }}>
                  {data.finalCTA.headline.split('\n')[1]}
                </span>
              </div>
              <div style={{ position: "absolute", top: 0, right: "180px", bottom: 0, width: "317px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", pointerEvents: "none" }}>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "1.5", color: "rgba(213,219,230,0.85)", margin: "0 0 16px 0", textAlign: "left", maxWidth: "520px" }}>
                  {data.finalCTA.rightText}
                </p>
                <div
                  onClick={() => { window.location.href = '/the-system'; }}
                  role="button"
                  aria-label={data.finalCTA.cta}
                  style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto", cursor: "pointer", width: "300px", marginTop: "-20px" }}
                >
                  <img src="/svgs/request access.png" alt="" loading="lazy" style={{ display: "block", height: "70px", width: "100%", objectFit: "fill" }} />
                  <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingRight: "30px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "9px", color: "#FFFFFF", letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    {data.finalCTA.cta}
                  </span>
                </div>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.35)", margin: "8px 0 0" }}>
                  {data.finalCTA.microline}
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      <SectionTransition from="#000000" to="#000000" />
      <Footer />
      <SectionTransition from="#000000" to="#000000" />
      <NuroneFooterSection />
    </>
  );
}

const labsStyles = `
  .doors-foundation-gradient {
    background: linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .enter-system-btn {
    position: relative;
    z-index: 2;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: rgba(85, 123, 255, 0.09);
    box-shadow: 1px -2px 11.5px 0 rgba(64, 107, 254, 0.49) inset;
    display: flex;
    width: 290px;
    height: 39px;
    padding: 6px 12px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-weight: 400;
    font-size: 14px;
    color: #FFFFFF;
    letter-spacing: 0.02em;
    transition: filter 0.2s;
  }
  .enter-system-btn::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 8px;
    padding: 1px;
    background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 50%, rgba(155,177,255,0.3) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
  .enter-system-btn:hover { filter: brightness(1.15); }
  .labs-arrow-btn {
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.15s;
    opacity: 0.7;
  }
  .labs-arrow-btn:hover { opacity: 1; transform: scale(1.08); }
  .process-nav-item {
    background: none;
    border: none;
    padding: 24px 0;
    text-align: left;
    width: 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    outline: none;
    transition: all 0.2s ease;
  }
  .process-nav-item span:first-child, .process-nav-item span:last-child { color: rgba(255,255,255,0.4); transition: color 0.2s ease, opacity 0.2s ease; }
  .process-nav-item:hover span:first-child, .process-nav-item:hover span:last-child { color: #FFFFFF; }
  .process-nav-item.active span:first-child, .process-nav-item.active span:last-child { color: #6B8EFF; }
  .process-nav-item:hover { padding-left: 8px; }
  .process-nav-item.active { border-bottom-color: rgba(85,123,255,0.4); }
  .process-bullet-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #C7C7C7;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    font-size: 20px;
    line-height: 39px;
    letter-spacing: -1.44px;
  }
  .process-bullet-item span { transition: color 0.2s ease; cursor: default; }
  .process-bullet-item:hover span { color: #FFFFFF; }
  .process-bullet-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #FFFFFF;
    flex-shrink: 0;
  }
  .active-step-gradient {
    background: linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: inline-block;
  }
  @keyframes float {
    0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
    50% { transform: translate(15px, -20px) rotate(2deg) scale(1.02); }
    100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
  }
  .floating-bg { animation: float 10s ease-in-out infinite; }
`;
