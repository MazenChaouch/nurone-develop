"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionChip } from "@/components/shared/section-chip";
import { useContact } from "@/context/contact-context";
import { SectionTransition } from "@/components/layout/section-transition";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQSection } from "@/components/sections/faq";
import dynamic from "next/dynamic";

const UnleashYourDreamSection = dynamic(() => import("@/components/sections/unleash-your-dream").then(m => m.UnleashYourDreamSection));
const NuroneFooterSection = dynamic(() => import("@/components/nurone-footer-section").then(m => m.NuroneFooterSection));

/* ─── Data ───────────────────────────────────────────────────────────────── */
const LABS = [
  {
    entrance: "Entrance 01",
    title: "Foundation",
    subtitle:
      "Turn your idea into a real product. Built to survive real users. For ideas, prototypes, and vibe-coded MVPs that need real technical foundations.",
    stats: [
      { value: "76%", label: "Satisfied Users" },
      { value: "12M+", label: "Founders' Revenue" },
      { value: "600+", label: "Projects Launched" },
    ],
    whoFor: [
      "You have an idea but don't know how to build it properly",
      "You built a vibe-coded or no-code MVP that feels fragile",
      "You hired freelancers and got stuck at 70–80%",
    ],
    services: [
      {
        title: "Backend",
        desc: "MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code)",
        icons: ["AWS", "Supabase", "Flynet", "Nuron"],
      },
      {
        title: "MVP Build",
        desc: "MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code)",
        icons: ["FAQ", "Numfield", "Engine", "Athila"],
        highlight: true,
      },
      {
        title: "Cloud",
        desc: "MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code) MVP built from scratch (production-ready code)",
        icons: ["AWS", "Supabase", "Flyner", "Nuron"],
      },
    ],
  },
  {
    entrance: "Entrance 02",
    title: "Growth Lab",
    subtitle:
      "Scale what's working. AI-powered features, faster iterations, and clear roadmaps. For founders who have traction and need to move faster.",
    stats: [
      { value: "3x", label: "Average Growth" },
      { value: "50+", label: "AI Features Built" },
      { value: "90%", label: "Retention Rate" },
    ],
    whoFor: [
      "You have users or revenue but growth has stalled",
      "You need AI-powered features built fast",
      "You're building without a clear roadmap",
    ],
    services: [
      {
        title: "AI Features",
        desc: "Custom AI integrations (production-ready code) built from scratch with real data pipelines and model fine-tuning for your use case.",
        icons: ["OpenAI", "Anthropic", "Replicate", "Nuron"],
      },
      {
        title: "Scale Stack",
        desc: "Infrastructure scaling (production-ready) built from scratch for high load, caching, queues and performance bottleneck elimination.",
        icons: ["Redis", "Kafka", "CDN", "Athila"],
        highlight: true,
      },
      {
        title: "Analytics",
        desc: "Data pipelines and dashboards (production-ready) built from scratch to give you actionable insights and growth metrics.",
        icons: ["Mixpanel", "Segment", "Metabase", "Nuron"],
      },
    ],
  },
  {
    entrance: "Entrance 03",
    title: "Go-to-Market",
    subtitle:
      "Launch with traction. Positioning, messaging, and technical GTM systems. For founders who are ready to launch and need day-one momentum.",
    stats: [
      { value: "2x", label: "Faster Launch" },
      { value: "40+", label: "GTM Playbooks" },
      { value: "85%", label: "Launch Success" },
    ],
    whoFor: [
      "You are ready to launch but don't know where to start",
      "You need a positioning strategy that actually converts",
      "You want traction from day one, not month six",
    ],
    services: [
      {
        title: "Positioning",
        desc: "Market positioning and messaging systems (production-ready) built from scratch with competitive analysis and ICP definition.",
        icons: ["Research", "Strategy", "Copy", "Nuron"],
      },
      {
        title: "Launch Stack",
        desc: "Technical GTM stack (production-ready) built from scratch — landing pages, waitlists, analytics, and conversion funnels.",
        icons: ["Next.js", "Stripe", "Analytics", "Athila"],
        highlight: true,
      },
      {
        title: "Acquisition",
        desc: "Growth channels and acquisition systems (production-ready) built from scratch to drive consistent, scalable inbound leads.",
        icons: ["SEO", "Ads", "Email", "Nuron"],
      },
    ],
  },
  {
    entrance: "Entrance 04",
    title: "Scale Engine",
    subtitle:
      "Systematize growth. Elite operators and proven playbooks. For post-revenue founders who want to remove themselves from daily execution.",
    stats: [
      { value: "5x", label: "Revenue Growth" },
      { value: "30+", label: "Operators Placed" },
      { value: "99%", label: "Uptime SLA" },
    ],
    whoFor: [
      "You are post-revenue and want to systematize growth",
      "You need elite operators, not more contractors",
      "You want to exit the day-to-day without losing control",
    ],
    services: [
      {
        title: "Operations",
        desc: "Operational systems (production-ready) built from scratch — SOPs, KPIs, team structure, and accountability frameworks.",
        icons: ["Notion", "Linear", "Slack", "Nuron"],
      },
      {
        title: "Growth Ops",
        desc: "Growth operations stack (production-ready) built from scratch with automated pipelines, reporting, and decision-making systems.",
        icons: ["HubSpot", "Zapier", "Metabase", "Athila"],
        highlight: true,
      },
      {
        title: "Elite Team",
        desc: "Fractional elite operators (production-ready) assembled from scratch — CTOs, growth leads, and senior engineers on demand.",
        icons: ["CTO", "Growth", "Dev", "Nuron"],
      },
    ],
  },
];

/* ─── Process / How It Works Steps Data ────────────────────────────────────── */
const CubeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, filter: "drop-shadow(0 0 8px rgba(85, 123, 255, 0.6))" }}>
    {/* Top Face */}
    <path d="M14 3L23 8L14 13L5 8L14 3Z" fill="url(#cube-top)" />
    {/* Left Face */}
    <path d="M5 8V18L14 23V13L5 8Z" fill="url(#cube-left)" />
    {/* Right Face */}
    <path d="M14 13V23L23 18V8L14 13Z" fill="url(#cube-right)" />
    <defs>
      <linearGradient id="cube-top" x1="14" y1="3" x2="14" y2="13" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A5BFFF" />
        <stop offset="1" stopColor="#6C8DFF" />
      </linearGradient>
      <linearGradient id="cube-left" x1="5" y1="8" x2="14" y2="23" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4A75FF" />
        <stop offset="1" stopColor="#1E3EA8" />
      </linearGradient>
      <linearGradient id="cube-right" x1="14" y1="13" x2="23" y2="23" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6C8DFF" />
        <stop offset="1" stopColor="#2B4EB3" />
      </linearGradient>
    </defs>
  </svg>
);

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Scope & Recommendation",
    subtitle: "This is how the process starts",
    content: (
      <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>You share your idea or MVP</span>
        </li>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>We review it and define the real scope</span>
        </li>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>We recommend Scoped Project or Fractional Team</span>
        </li>
      </ul>
    ),
  },
  {
    num: "02",
    title: "Engagement Options",
    subtitle: "You can choose from two engagement options",
    content: (
      <div className="process-options-grid">
        <div className="process-option-column">
          <h4 className="process-option-title">Option A</h4>
          <ul className="process-option-list">
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Fixed scope</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Fixed Timeline</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Fixed price</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>We deliver until it&apos;s done</span>
            </li>
            <li style={{
              color: "rgba(255, 255, 255, 0.85)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              lineHeight: "1.4",
              listStyle: "none",
            }}>
              <span>Talents involved: Product Owner / PM • Full-stack engineers • DevOps • UX/UI • QA • AI/Security</span>
            </li>
          </ul>
        </div>
        <div className="process-option-column">
          <h4 className="process-option-title">Option B</h4>
          <ul className="process-option-list">
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Starts at €1,000 / month → 80h/month</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Weekly planning & delivery</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Scale hours or talents anytime</span>
            </li>
            <li className="process-option-item">
              <span className="process-checkmark">
  <img loading="lazy" src="/svgs/Checklist.png" alt="" style={{ width: 14, height: 14, borderRadius: 999, background: "#fff", flexShrink: 0 }} />
</span>
              <span>Shared product team capacity</span>
            </li>
            <li style={{
              color: "rgba(255, 255, 255, 0.85)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              lineHeight: "1.4",
              listStyle: "none",
            }}>
              <span>Hours used for: Development • Devops • UX/UI • QA • AI/LLM</span>
            </li>
          </ul>
            </div>
          </div>
    ),
  },
  {
    num: "03",
    title: "Guarantees",
    subtitle: "These are your guarantees",
    content: (
      <ul style={{ listStyleType: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>You own 100% of the code</span>
        </li>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>Weekly progress & task logs</span>
        </li>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>If we underestimate, we finish the scope</span>
        </li>
        <li className="process-bullet-item">
          <span className="process-bullet-dot" />
          <span>Talent replacement if needed</span>
        </li>
      </ul>
    ),
  },
];

/* ─── Glass Service Card ─────────────────────────────────────────────────── */
function getTechIconSvg(icon: string) {
  const name = icon.toLowerCase();
  
  // AWS / FAQ → cloud icon
  if (name.includes("aws") || name.includes("faq")) {
    return (
      <img loading="lazy" src="/svgs/2921829994.png" width={20} height={20} alt="" />
    );
  }
  
  // Supabase → layered/stack icon
  if (name.includes("supabase")) {
    return (
      <img loading="lazy" src="/svgs/Frame.png" width={20} height={20} alt="" />
    );
  }

  // Framer / Flynet / Flyner → F-shape icon
  if (name.includes("framer") || name.includes("flynet") || name.includes("flyner")) {
    return (
      <img loading="lazy" src="/svgs/Frame%20(1).png" width={20} height={20} alt="" />
    );
  }

  // Notion / Nuron / Athila / Engine / Numfield → N-logo icon
  if (name.includes("notion") || name.includes("nuron") || name.includes("athila") || name.includes("engine") || name.includes("numfield")) {
    return (
      <img loading="lazy" src="/svgs/Frame%20(2).png" width={20} height={20} alt="" />
    );
  }

  // Next.js (N letter)
  if (name.includes("next")) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(213, 219, 230, 0.85)" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8l4 8M8 8v8" />
      </svg>
    );
  }

  // Stripe (S / card logo)
  if (name.includes("stripe")) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(213, 219, 230, 0.85)" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }

  // Default / general cloud/layers icon for other services
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(213, 219, 230, 0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

function ServiceCard({
  service,
}: {
  service: (typeof LABS)[0]["services"][0];
}) {
  return (
    <div
      style={{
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
      }}
    >

      {/* Top container to group Title and Description */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h3
          style={{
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
          }}
        >
          {service.title}
        </h3>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "25.6px",
            letterSpacing: "-0.32px",
            color: "#D5DBE6",
            margin: 0,
          }}
        >
          {service.desc}
        </p>
      </div>

      {/* Tech icons row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "14px",
          position: "relative",
          zIndex: 1,
          marginTop: "auto",
        }}
      >
        {service.icons.map((icon) => (
          <div
            key={icon}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {getTechIconSvg(icon)}
            </div>
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "10px",
                color: "rgba(255, 255, 255, 0.60)",
                whiteSpace: "nowrap",
                letterSpacing: "0.01em",
              }}
            >
              {icon}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ProcessCard ─────────────────────────────────────────────────────────── */
function ProcessCard({ number, text, isMobile }: { number: number; text: string; isMobile: boolean }) {
  return (
    <div
      style={{
        width: isMobile ? "345px" : "650px",
        height: isMobile ? "48px" : "99px",
        borderRadius: isMobile ? "7px" : "18px",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        background: "rgba(0, 0, 0, 0.40)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.15)",
        display: "flex",
        alignItems: "center",
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      <p className="text-white text-base">
        {number}. {text}
      </p>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function LabsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  const { openContact } = useContact();
  const lab = LABS[activeIndex];
  const N = LABS.length;

  const prev = () => { setActiveIndex((i) => (i - 1 + N) % N); setActiveServiceIdx(0); };
  const next = () => { setActiveIndex((i) => (i + 1) % N); setActiveServiceIdx(0); };
  const S = lab.services.length;
  const prevService = () => setActiveServiceIdx((i) => (i - 1 + S) % S);
  const nextService = () => setActiveServiceIdx((i) => (i + 1) % S);

  return (
    <>
      <style>{labsStyles}</style>
      <Navbar alwaysVisible />

      <main
        style={{
          background: "#000000",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        {/* ── Hero Section ─────────────────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            width: "100%",
            paddingTop: "140px",
            paddingBottom: "0",
            overflow: "hidden",
          }}
        >
          {/* Background sky lights */}
          <img loading="lazy"
            src="/svgs/sky_lights.svg"
            alt=""
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
              pointerEvents: "none",
              opacity: 0.5,
              mixBlendMode: "screen",
              objectFit: "cover",
            }}
          />

          {/* Stars texture */}
          <div
            aria-hidden
            className="hero-stars-mask"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('/svgs/stars_texture.svg')",
              backgroundRepeat: "repeat",
              backgroundSize: "auto",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* Blue radial glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "800px",
              height: "600px",
              background:
                "radial-gradient(50% 50% at 50% 30%, rgba(23,70,234,0.35) 0%, transparent 100%)",
              zIndex: 1,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              padding: "0 24px",
            }}
          >
            {/* Entrance label */}
            <span
              style={{
                fontFamily: '"MGN Humble", serif',
                fontWeight: 400,
                fontSize: "clamp(20px, 3vw, 32px)",
                color: "#FFFFFF",
                opacity: 0.9,
                marginBottom: "8px",
              }}
            >
              {lab.entrance}
            </span>

            {/* Title */}
            <h1
              className="doors-foundation-gradient"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(52px, 8vw, 96px)",
                lineHeight: "1.1",
                letterSpacing: "-1px",
                margin: "0 0 16px",
              }}
            >
              {lab.title}
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(14px, 1.5vw, 16px)",
                lineHeight: "1.6",
                color: "rgba(255,255,255,0.75)",
                maxWidth: "560px",
                margin: "0 0 28px",
              }}
            >
              {lab.subtitle}
            </p>

            {/* Enter The System button */}
            <div style={{ position: "relative" }}>
              {/* Button glow */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: "-5px",
                  left: "10%",
                  width: "35%",
                  height: "10px",
                  background: "rgba(255,255,255,0.5)",
                  filter: "blur(6px)",
                  borderRadius: "50%",
                  zIndex: 1,
                  pointerEvents: "none",
                }}
              />
              <button
                onClick={() => { window.location.href = '/the-system'; }}
                className="enter-system-btn"
                aria-label="Enter The System"
              >
                Enter The System
              </button>
            </div>
          </div>

          {/* ── Stats Bar ────────────────────────────────────────────────── */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "clamp(32px, 8vw, 100px)",
              padding: "40px 24px 32px",
            }}
          >
            {lab.stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {/* Value — gradient text, no pill */}
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 700,
                    fontSize: "clamp(28px, 4vw, 56px)",
                    lineHeight: 1,
                    background: "linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </span>
                {/* Label — no wrap */}
                <span
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(12px, 1.2vw, 16px)",
                    color: "#ADB0B7",
                    lineHeight: 1.3,
                    whiteSpace: "nowrap",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Who Is This For ─────────────────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            width: "100%",
            background: "#000000",
            padding: "80px 24px 120px",
            overflow: "hidden",
            minHeight: "700px",
          }}
        >
          {/* Background glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 80vw 60vh at 50% 50%, rgba(64,107,254,0.10) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {isMobile && (
            <img loading="lazy"
              src="/svgs/line1mob.png"
              alt=""
              style={{
                position: "absolute",
                left: "50%",
                top: "55%",
                transform: "translate(-50%, -50%)",
                width: "120vw",
                height: "auto",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />
          )}

          {/* Centered header — badge + title */}
          <div
            style={{
              position: "relative",
              zIndex: 3,
              maxWidth: "1100px",
              margin: "0 auto 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <SectionChip label="Target" />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "center",
                gap: "0 8px",
                marginTop: "14px",
                marginBottom: "8px",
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
                Who is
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
                this for ?
              </span>
            </div>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                color: "rgba(255,255,255,0.55)",
                marginTop: "6px",
                textAlign: "center",
              }}
            >
              This is for you if...
            </p>
          </div>

          {!isMobile && (
            <img loading="lazy"
              src="/svgs/gradient-line 2.png"
              alt=""
              aria-hidden
              style={{
                position: "absolute",
                left: 0,
                top: "70%",
                transform: "translateY(-50%)",
                width: "100%",
                height: "auto",
                zIndex: 1,
                pointerEvents: "none",
                opacity: 0.85,
              }}
            />
          )}

          {/* Hand image — absolute, vertically centered */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: isMobile ? "50%" : "-10px",
              top: isMobile ? "80%" : "55%",
              transform: isMobile
                ? "translate(-50%, -50%) rotate(10deg)"
                : "translateY(-50%) rotate(10deg)",
              transformOrigin: "center center",
              width: isMobile ? "360px" : "clamp(696px, 72vw, 744px)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
              }}
            >
              <img loading="lazy"
                src="/svgs/Group 2147203884.png"
                alt=""
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
                }}
              />
            </div>
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 3,
              maxWidth: "1100px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              gap: "60px",
              flexWrap: "wrap",
            }}
          >
            {/* Right content — cards */}
            <div style={{ flex: "1 1 300px", minWidth: 0, maxWidth: "650px", marginLeft: "auto" }}>
              {/* Cards */}
              <div
                style={{
                  position: isMobile ? "relative" : undefined,
                  zIndex: isMobile ? 1 : undefined,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {lab.whoFor.map((point, i) => (
                  <ProcessCard key={i} number={i + 1} text={point} isMobile={isMobile} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── What We Do Here ─────────────────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            width: "100%",
            background: "#000000",
            padding: "80px 24px 140px",
            overflow: "hidden",
          }}
        >
          {/* Background glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 90vw 50vh at 50% 40%, rgba(64,107,254,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {isMobile ? (
            <img loading="lazy"
              src="/svgs/line2mob.png"
              alt=""
              style={{
                position: "absolute",
                right: "0",
                top: "0",
                height: "100%",
                width: "auto",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />
          ) : (
            <img loading="lazy"
              src="/svgs/gradient-line.png"
              alt=""
              aria-hidden
              style={{
                position: "absolute",
                left: "0",
                top: "45%",
                transform: "translateY(-50%)",
                width: "100%",
                height: "auto",
                zIndex: 0,
                pointerEvents: "none",
                opacity: 0.85,
              }}
            />
          )}

          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            {/* Section header */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                marginBottom: "48px",
              }}
            >
              <SectionChip label="Services" />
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
                  What we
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
                  do here
                </span>
              </div>
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.55)",
                  maxWidth: "420px",
                  marginTop: "10px",
                }}
              >
                What we build at the {lab.title} stage. We don&apos;t
                experiment. We build the first real version of your business.
              </p>
            </div>

            {/* Glass service cards wrapper */}
            <div style={{ position: "relative", width: "100%" }}>
              {/* Glass service cards */}
              {isMobile ? (
                <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <ServiceCard service={lab.services[activeServiceIdx]} />
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "24px" }}>
                    <button type="button" onClick={prevService} aria-label="Previous service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px", transform: "scaleX(-1)" }} />
                    </button>
                    {lab.services.map((_, i) => (
                      <button key={i} type="button" onClick={() => setActiveServiceIdx(i)} aria-label={`Service ${i + 1}`} style={{ width: 8, height: 8, borderRadius: 999, background: "#ffffff", opacity: activeServiceIdx === i ? 1 : 0.3, border: "none", padding: 0, cursor: "pointer", transition: "opacity 0.2s" }} />
                    ))}
                    <button type="button" onClick={nextService} aria-label="Next service" className="labs-arrow-btn">
                      <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px" }} />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    flexDirection: "row",
                    gap: "20px",
                    flexWrap: "wrap",
                    alignItems: "stretch",
                    justifyContent: "center",
                  }}
                >
                  {lab.services.map((service) => (
                    <ServiceCard key={service.title} service={service} />
                  ))}
                </div>
              )}
            </div>

            {/* Carousel nav dots */}
            {!isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                marginTop: "48px",
              }}
            >
              <button
                type="button"
                onClick={prev}
                aria-label="Previous lab"
                className="labs-arrow-btn"
              >
                <img loading="lazy"
                  src="/svgs/Next Arrow.svg"
                  alt=""
                  aria-hidden
                  style={{ width: "28px", height: "28px", transform: "scaleX(-1)" }}
                />
              </button>

              {LABS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { setActiveIndex(i); setActiveServiceIdx(0); }}
                  aria-label={`Lab ${i + 1}`}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: "#ffffff",
                    opacity: activeIndex === i ? 1 : 0.3,
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "opacity 0.2s",
                  }}
                />
              ))}

              <button
                type="button"
                onClick={next}
                aria-label="Next lab"
                className="labs-arrow-btn"
              >
                <img loading="lazy"
                  src="/svgs/Next Arrow.svg"
                  alt=""
                  aria-hidden
                  style={{ width: "28px", height: "28px" }}
                />
              </button>
            </div>
            )}
          </div>
        </section>

        {/* ── Process / How It Works Section ─────────────────────────────── */}
        <section
          style={{
            position: "relative",
            width: "100%",
            background: "#000000",
            padding: isMobile ? "40px 16px" : "40px 24px 120px",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* Background blue radial glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "800px",
              height: "600px",
              background: "radial-gradient(50% 50% at 50% 50%, rgba(23,70,234,0.18) 0%, transparent 100%)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "20%",
              left: "77%",
              transform: "translate(-50%, -50%)",
              width: "640px",
              height: "640px",
              zIndex: 0,
              pointerEvents: "none",
              WebkitMaskImage: isMobile ? undefined : "linear-gradient(to left, transparent 0%, black 30%)",
              maskImage: isMobile ? undefined : "linear-gradient(to left, transparent 0%, black 30%)",
              display: isMobile ? "none" : "block",
            }}
          >
            <img loading="lazy"
              src="/svgs/labs-rings.png"
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                mixBlendMode: "screen",
              }}
            />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
            {/* Section Header */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                marginBottom: "60px",
              }}
            >
              <div style={{ marginBottom: "16px" }}>
                <SectionChip label="Process" />
              </div>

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
                  How it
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
                  works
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
                  marginRight: "auto",
                  marginLeft: "auto",
                }}
              >
                This is how it works
              </p>
            </div>

            {/* Grid Container */}
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: isMobile ? "8px" : "0px",
                alignItems: "flex-start",
              }}
            >
              {isMobile ? (
                <>
                  {PROCESS_STEPS.map((step, idx) => {
                    const isActive = activeProcessStep === idx;
                    return (
                      <div key={step.num}>
                        <button
                          onClick={() => setActiveProcessStep(idx)}
                          className={`process-nav-item ${isActive ? "active" : ""}`}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                            <span
                              className={isActive ? "active-step-gradient" : ""}
                              style={{
                                fontFamily: "Poppins, sans-serif",
                                fontWeight: 600,
                                fontSize: "24px",
                              }}
                            >
                              {step.num}
                            </span>
                              <span
                                className={isActive ? "active-step-gradient" : ""}
                                style={{
                                  fontFamily: "Poppins, sans-serif",
                                  fontWeight: 500,
                                  fontSize: "24px",
                                  whiteSpace: isMobile ? "normal" : "nowrap",
                                }}
                              >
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
                            <img loading="lazy"
                              src="/svgs/labs-rings.png"
                              alt=""
                              style={{
                                position: "absolute",
                                top: "-20px",
                                right: "-20px",
                                width: "140px",
                                height: "140px",
                                objectFit: "contain",
                                zIndex: 0,
                                opacity: 0.6,
                                pointerEvents: "none",
                              }}
                            />
                            <div
                              style={{
                                position: "relative",
                                zIndex: 2,
                                width: "100%",
                                borderRadius: "20px",
                                background: "rgba(255, 255, 255, 0.02)",
                                backdropFilter: "blur(8px)",
                                WebkitBackdropFilter: "blur(8px)",
                                border: "1px solid rgba(255, 255, 255, 0.15)",
                                boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
                                padding: "20px",
                                display: "flex",
                                flexDirection: "column",
                                height: "auto",
                                marginBottom: "0",
                              }}
                            >
                              <div style={{ wordBreak: "break-word", overflow: "hidden" }}>
                                <h3
                                  style={{
                                    fontFamily: "Manrope, sans-serif",
                                    fontWeight: 500,
                                    fontSize: "28px",
                                    lineHeight: "30.8px",
                                    letterSpacing: "-0.56px",
                                    color: "#E2E1DF",
                                    margin: "0 0 8px 0",
                                    whiteSpace: "normal",
                                  }}
                                >
                                  {step.title}
                                </h3>
                                <p
                                  style={{
                                    fontFamily: "Manrope, sans-serif",
                                    fontWeight: 500,
                                    fontSize: "16px",
                                    lineHeight: "22.4px",
                                    letterSpacing: "0%",
                                    color: "#9E9E9E",
                                    margin: "0 0 16px 0",
                                    whiteSpace: "normal",
                                  }}
                                >
                                  {step.subtitle}
                                </p>
                                <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.1)", marginBottom: "20px" }} />
                                {step.content}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {/* Free Code Review Card */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "24px 0",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <img loading="lazy" src="/svgs/box.png" width={49} height={49} alt="" />
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <h4
                          style={{
                            fontFamily: '"MGN Humble", Georgia, serif',
                            fontSize: "24px",
                            lineHeight: "1.4",
                            letterSpacing: "-1.44px",
                            backgroundImage: "linear-gradient(90deg, #7F9CFF 0%, #557BFF 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            color: "transparent",
                            whiteSpace: isMobile ? "normal" : "nowrap",
                            margin: 0,
                          }}
                        >
                          + Free Code Review &amp; Build Plan
                        </h4>
                        <p
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontWeight: 400,
                            fontSize: "13px",
                            lineHeight: "1.5",
                            letterSpacing: "-0.3px",
                            color: "#E2E1DF",
                            whiteSpace: "nowrap",
                            margin: 0,
                          }}
                        >
                          We review what you have and tell you exactly what to fix, rebuild, or ignore.
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                <>
                  <div style={{ flex: "0 0 480px", minWidth: "480px", maxWidth: "480px" }}>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {PROCESS_STEPS.map((step, idx) => {
                        const isActive = activeProcessStep === idx;
                        return (
                          <button
                            key={step.num}
                            onClick={() => setActiveProcessStep(idx)}
                            className={`process-nav-item ${isActive ? "active" : ""}`}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                              <span
                                className={isActive ? "active-step-gradient" : ""}
                                style={{
                                  fontFamily: "Poppins, sans-serif",
                                  fontWeight: 600,
                                  fontSize: "24px",
                                }}
                              >
                                {step.num}
                              </span>
                              <span
                                className={isActive ? "active-step-gradient" : ""}
                                style={{
                                  fontFamily: "Poppins, sans-serif",
                                  fontWeight: 500,
                                  fontSize: "24px",
                                  whiteSpace: "nowrap",
                                }}
                              >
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

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        padding: "24px 0",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <img loading="lazy" src="/svgs/box.png" width={49} height={49} alt="" />
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <h4
                          style={{
                            fontFamily: '"MGN Humble", Georgia, serif',
                            fontSize: "24px",
                            lineHeight: "1.4",
                            letterSpacing: "-1.44px",
                            backgroundImage: "linear-gradient(90deg, #7F9CFF 0%, #557BFF 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            color: "transparent",
                            whiteSpace: "nowrap",
                            margin: 0,
                          }}
                        >
                          + Free Code Review &amp; Build Plan
                        </h4>
                        <p
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontWeight: 400,
                            fontSize: "13px",
                            lineHeight: "1.5",
                            letterSpacing: "-0.3px",
                            color: "#E2E1DF",
                            whiteSpace: "nowrap",
                            margin: 0,
                          }}
                        >
                          We review what you have and tell you exactly what to fix, rebuild, or ignore.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ position: "relative", zIndex: 2, marginLeft: "40px", flex: "1", maxWidth: "680px" }}>
                    <div
                      style={{
                        position: "relative",
                        zIndex: 2,
                        width: "100%",
                        borderRadius: "20px",
                        background: "rgba(255, 255, 255, 0.02)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
                        padding: "40px 32px",
                        display: "flex",
                        flexDirection: "column",
                        minHeight: activeProcessStep === 1 ? "484px" : "381px",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontFamily: "Manrope, sans-serif",
                            fontWeight: 500,
                            fontSize: "28px",
                            lineHeight: "30.8px",
                            letterSpacing: "-0.56px",
                            color: "#E2E1DF",
                            margin: "0 0 8px 0",
                            whiteSpace: "normal",
                          }}
                        >
                          {PROCESS_STEPS[activeProcessStep].title}
                        </h3>
                        <p
                          style={{
                            fontFamily: "Manrope, sans-serif",
                            fontWeight: 500,
                            fontSize: "16px",
                            lineHeight: "22.4px",
                            letterSpacing: "0%",
                            color: "#9E9E9E",
                            margin: "0 0 24px 0",
                          }}
                        >
                          {PROCESS_STEPS[activeProcessStep].subtitle}
                        </p>
                        <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.1)", marginBottom: "28px" }} />
                        <div style={{ minHeight: "180px" }}>
                          {PROCESS_STEPS[activeProcessStep].content}
                        </div>
                      </div>
                      <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginTop: "24px" }} />
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginTop: "32px",
                          flexWrap: "wrap",
                          gap: "16px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "DM Sans, sans-serif",
                            fontSize: "20px",
                            lineHeight: "48px",
                            letterSpacing: "-1.44px",
                            backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            display: "inline-block",
                          }}
                        >
                          *Only 5 spots per month*
                        </span>
                        <button
                          onClick={() => { window.location.href = '/the-system'; }}
                          className="enter-system-btn"
                          style={{ width: "290px", height: "39px", margin: 0 }}
                        >
                          Enter The System
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <SectionTransition from="#000000" to="#000000" />
      <TestimonialsSection />
      <SectionTransition from="#05050D" to="#000000" />
      <FAQSection />
      <SectionTransition from="#05050D" to="#000000" />
      <UnleashYourDreamSection />
      <SectionTransition from="#000000" to="#000000" />
      <Footer />
      <SectionTransition from="#000000" to="#000000" />
      <NuroneFooterSection />
    </>
  );
}

/* ─── Styles ─────────────────────────────────────────────────────────────── */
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
  .enter-system-btn:hover {
    filter: brightness(1.15);
  }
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
  .labs-arrow-btn:hover {
    opacity: 1;
    transform: scale(1.08);
  }
  /* Process / How It works section styles */
  .process-section-grid {
    display: grid;
    grid-template-columns: 1fr 757px;
    gap: 60px;
    align-items: start;
  }
  @media (max-width: 991px) {
    .process-section-grid {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }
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
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    outline: none;
    transition: all 0.2s ease;
  }
  .process-nav-item span:first-child,
  .process-nav-item span:last-child {
    color: rgba(255, 255, 255, 0.4);
    transition: color 0.2s ease, opacity 0.2s ease;
  }
  .process-nav-item:hover span:first-child,
  .process-nav-item:hover span:last-child {
    color: #FFFFFF;
  }
  .process-nav-item.active span:first-child,
  .process-nav-item.active span:last-child {
    color: #6B8EFF;
  }
  .process-nav-item:hover {
    padding-left: 8px;
  }
  .process-nav-item.active {
    border-bottom-color: rgba(85, 123, 255, 0.4);
  }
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
  .process-bullet-item span {
    transition: color 0.2s ease;
    cursor: default;
  }
  .process-bullet-item:hover span {
    color: #FFFFFF;
  }
  .process-bullet-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #FFFFFF;
    flex-shrink: 0;
  }
  .process-options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  @media (max-width: 640px) {
    .process-section-grid {
      display: block;
    }
    .process-options-grid {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .process-bullet-item {
      font-size: 16px;
      line-height: 28px;
      letter-spacing: -0.5px;
    }
    .process-option-title {
      font-size: 14px;
    }
  }
  .process-option-column {
    display: flex;
    flex-direction: column;
  }
  .process-option-title {
    font-family: 'Poppins', sans-serif;
    color: #FFFFFF;
    font-size: 16px;
    font-weight: 500;
    margin: 0 0 16px 0;
    letter-spacing: -0.02em;
  }
  .process-option-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .process-option-item {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .process-option-item span:last-child {
    font-family: 'Manrope', sans-serif;
    font-weight: 500;
    font-size: 16px;
    line-height: 14px;
    letter-spacing: -0.28px;
    color: #E2E1DF;
    transition: color 0.2s ease;
    cursor: default;
  }
  .process-option-item:hover span:last-child {
    color: #FFFFFF;
  }
  
  @keyframes float {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1);
    }
    50% {
      transform: translate(15px, -20px) rotate(2deg) scale(1.02);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1);
    }
  }
  .floating-bg {
    animation: float 10s ease-in-out infinite;
  }
  .active-step-gradient {
    background: linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: inline-block;
  }
`;
