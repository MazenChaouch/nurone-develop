"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { SectionChip } from "@/components/shared/section-chip";
import { useContact } from "@/context/contact-context";
import { UnleashYourDreamSection } from "@/components/sections/unleash-your-dream";
import { Footer } from "@/components/layout/footer";
import dynamic from "next/dynamic";

const NuroneFooterSection = dynamic(() =>
  import("@/components/nurone-footer-section").then((m) => m.NuroneFooterSection)
);

/* ─── Team Data ─────────────────────────────────────────────────────────────── */
const TEAM = [
  {
    name: "Oussema",
    role: "Product Architect",
    img: "https://i.pravatar.cc/400?img=11",
  },
  {
    name: "Dina",
    role: "AI Engineer",
    img: "https://i.pravatar.cc/400?img=32",
  },
  {
    name: "Amine",
    role: "Full-Stack Engineer",
    img: "https://i.pravatar.cc/400?img=33",
  },
  {
    name: "Sarah",
    role: "UX/UI Designer",
    img: "https://i.pravatar.cc/400?img=44",
  },
  {
    name: "Youssef",
    role: "Growth Operator",
    img: "https://i.pravatar.cc/400?img=53",
  },
  {
    name: "Leila",
    role: "DevOps Engineer",
    img: "https://i.pravatar.cc/400?img=25",
  },
];

/* ─── How We Work Cards ─────────────────────────────────────────────────────── */
const HOW_CARDS = [
  {
    num: 1,
    img: "/svgs/1.webp",
    title: "Systems > Services",
    body: "We don't sell isolated tasks. We build the product, technical, operational, and growth systems that keep creating value after the sprint ends.",
  },
  {
    num: 2,
    img: "/svgs/2.webp",
    title: "Leverage > Headcount",
    body: "We don't scale by throwing people at problems. We combine expert operators with AI, automation, and sharp execution to do more with less.",
  },
  {
    num: 3,
    img: "/svgs/3.webp",
    title: "Foundations > Firefighting",
    body: "Speed matters. But speed without foundations becomes technical debt, broken workflows, and expensive fixes. We build for what comes next.",
  },
  {
    num: 4,
    img: "/svgs/4.webp",
    title: "Outcomes > Activity",
    body: "We don't confuse meetings, tickets, and dashboards with progress. The work has to move the product, the operations, or the revenue forward.",
  },
];

/* ─── Capabilities ───────────────────────────────────────────────────────────── */
const CAPABILITIES = [
  {
    title: "Product & Applications",
    body: "We design and build digital products that help businesses launch, operate, and grow.. from MVPs and SaaS platforms to mobile apps, portals, dashboards, and internal systems.",
  },
  {
    title: "Engineering",
    body: "Scalable software foundations, clean architecture, backend systems, APIs, databases, and product logic designed to support real users, real growth, and long-term ownership.",
  },
  {
    title: "AI & Automation",
    body: "Practical AI integrations, agents, intelligent workflows, and automation systems that increase capability without adding complexity or turning your business into AI slop.",
  },
  {
    title: "DevOps & Infrastructure",
    body: "Cloud environments, CI/CD pipelines, monitoring, deployment, security basics, and operational foundations built for reliability, visibility, and scale.",
  },
  {
    title: "UX/UI & Premium Design",
    body: "Interfaces that remove friction and make products feel human, premium, and credible. SaaS dashboards, onboarding flows, 3D landing pages, portals, and redesigns built to erase the AI-slop feeling.",
  },
  {
    title: "Quality & Security",
    body: "Testing, code reviews, permissions, documentation, monitoring, and security practices integrated throughout the build — not added as an afterthought.",
  },
];

/* ─── Talent Roles ───────────────────────────────────────────────────────────── */
const TALENT_ROLES = [
  { label: "Product Architect", angle: 210 },
  { label: "Full-Stack Engineer", angle: 180 },
  { label: "Mobile Engineer", angle: 150 },
  { label: "UX/UI Designer", angle: 330 },
  { label: "AI Specialist", angle: 0 },
  { label: "DevOps Engineer", angle: 30 },
  { label: "Growth Operator", angle: 60 },
  { label: "Automation Builder", angle: 90 },
];

/* ─── Technology Data ──────────────────────────────────────────────────────── */
const TECH_DATA = [
  {
    title: "Frontend & Product",
    desc: "Modern interfaces, web apps, dashboards, portals, onboarding flows, and customer-facing product experiences built for clarity and speed.",
    icons: ["React", "Next.js", "TypeScript", "Framer"],
  },
  {
    title: "Backend & Data",
    desc: "APIs, databases, permissions, business logic, data models, and backend foundations designed to survive real users and real growth.",
    icons: ["Node.js", "PostgreSQL", "Supabase", "Prisma"],
  },
  {
    title: "AI & Agents",
    desc: "LLM workflows, AI agents, prompt systems, retrieval, automation loops, memory, context, and guardrails built around real business logic.",
    icons: ["OpenAI", "Anthropic", "LangChain", "Pinecone"],
  },
  {
    title: "Cloud & DevOps",
    desc: "Deployment, infrastructure, CI/CD, environments, monitoring, logging, backups, and performance foundations built for reliable execution.",
    icons: ["AWS", "Docker", "Vercel", "GitHub Actions"],
  },
  {
    title: "Automation & Integrations",
    desc: "Workflow automation, internal systems, API connections, webhooks, CRM flows, and operational logic connecting the tools your business depends on.",
    icons: ["n8n", "Make", "Zapier", "Webhooks"],
  },
  {
    title: "Analytics & Intelligence",
    desc: "Dashboards, event tracking, product analytics, business intelligence, attribution, and visibility systems that help teams understand what is really happening.",
    icons: ["PostHog", "Metabase", "Power BI", "BigQuery"],
  },
];

function TalentOrbit() {
  const cx = 50;
  const cy = 50;
  const rx = 38;
  const ry = 22;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        aspectRatio: "900/427",
      }}
    >
      <img
                src="/svgs/talentt.webp"
        alt="Talent Model"
        loading="lazy"
        decoding="async"
        width={900}
        height={427}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  );
}

export default function TheSystemPage() {
  const { openContact } = useContact();
  const [teamIndex, setTeamIndex] = useState(0);
  const [techIndex, setTechIndex] = useState(0);
  const [capIndex, setCapIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const visibleCount = 4;

  const prevTeam = () =>
    setTeamIndex((i) => (i - 1 + TEAM.length) % TEAM.length);
  const nextTeam = () => setTeamIndex((i) => (i + 1) % TEAM.length);

  const prevCap = () =>
    setCapIndex((i) => (i - 1 + CAPABILITIES.length) % CAPABILITIES.length);
  const nextCap = () => setCapIndex((i) => (i + 1) % CAPABILITIES.length);

  const prevTech = () =>
    setTechIndex((i) => (i - 1 + TECH_DATA.length) % TECH_DATA.length);
  const nextTech = () => setTechIndex((i) => (i + 1) % TECH_DATA.length);

  const visibleTeam = [];
  for (let i = 0; i < Math.min(visibleCount, TEAM.length); i++) {
    visibleTeam.push(TEAM[(teamIndex + i) % TEAM.length]);
  }

  return (
    <>
      <style>{`
        .system-page * { box-sizing: border-box; }
        .how-card {
          border-radius: 16px;
          border: none;
          background: transparent;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 60px 20px 24px;
          gap: 8px;
          position: relative;
          overflow: hidden;
          width: 272.5px;
          height: 298px;
        }
        .how-card > * {
          position: relative;
          z-index: 1;
        }
        .cap-card {
          border-radius: 16px;
          border: none;
          background: transparent;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
          width: 368.67px;
          height: 184px;
          box-sizing: border-box;
        }
        .cap-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url('/svgs/chatgpt-testimonial-1.webp');
          background-size: cover;
          background-position: center;
          border-radius: 16px;
          z-index: 0;
        }
        .cap-card > * {
          position: relative;
          z-index: 1;
        }
        .caps-arrow-btn {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s;
        }
        .caps-arrow-btn:hover {
          background: rgba(255,255,255,0.15);
        }
        .caps-carousel-mobile {
          display: none;
          flex-direction: row;
          align-items: stretch;
          gap: 12px;
          position: relative;
          z-index: 1;
        }
        .caps-grid-desktop {
          display: grid !important;
        }
        .team-card {
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
          width: 230px;
          height: 300px;
        }
        .team-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .team-card-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 16px;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
        }
        @media (max-width: 767px) {
          /* ----------------------------------------------------------
             1. HERO
             ---------------------------------------------------------- */
          .system-page > section:nth-of-type(1) {
            padding-top: 105px !important;
            padding-bottom: 40px !important;
          }
          .system-page > section:nth-of-type(1) h1 {
            font-size: 36px !important;
          }
          .system-page > section:nth-of-type(1) p:first-of-type {
            font-size: 20px !important;
          }

          /* ----------------------------------------------------------
             2. WHO WE ARE (ABOUT)
             ---------------------------------------------------------- */
          /* Grid ? single column */
          .system-page > section:nth-of-type(2) > div:first-of-type {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          /* Kill negative right margin on image wrapper */
          .system-page > section:nth-of-type(2) [style*="margin-right:-100"] {
            margin-right: 0 !important;
          }
          /* Reset image mask so it does not clip on small screens */
          .system-page > section:nth-of-type(2) img[alt="The System"] {
            -webkit-mask-image: none !important;
            mask-image: none !important;
            margin-top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }
          /* Shrink the blue glow sphere */
          .system-page > section:nth-of-type(2) [style*="width:700"][style*="height:700"] {
            width: 300px !important;
            height: 300px !important;
          }

          /* ----------------------------------------------------------
             3. THE LAB (TEAM)
             ---------------------------------------------------------- */
          .team-card {
            width: 150px !important;
            height: 200px !important;
          }
          .system-page > section:nth-of-type(3) h2,
          .system-page > section:nth-of-type(3) h2 span {
            font-size: 32px !important;
            line-height: 1.2 !important;
          }
          /* Allow the "compact group" subtitle to wrap */
          .system-page > section:nth-of-type(3) p[style*="white-space:nowrap"] {
            white-space: normal !important;
            font-size: 14px !important;
            max-width: 90% !important;
          }
          /* Hide the edge fade overlays */
          .system-page > section:nth-of-type(3) [style*="max-width:980"] > [style*="position:absolute"]:not([style*="z-index:10"]) {
            display: none !important;
          }
          /* Reposition arrows inside the cards container on mobile */
          .system-page > section:nth-of-type(3) button[aria-label*="Previous"] {
            left: 4px !important;
          }
          .system-page > section:nth-of-type(3) button[aria-label*="Next"] {
            right: 4px !important;
          }

          /* ----------------------------------------------------------
             4. HOW WE WORK
             ---------------------------------------------------------- */
          .how-card {
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            min-height: 240px !important;
            padding: 40px 16px 20px !important;
          }

          /* ----------------------------------------------------------
             5. CAPABILITIES
             ---------------------------------------------------------- */
          .caps-grid-desktop {
            display: none !important;
          }
          .caps-carousel-mobile {
            display: flex !important;
          }
          .cap-card {
            width: 100% !important;
            height: auto !important;
            min-height: 140px !important;
            padding: 24px 20px !important;
          }

          /* ----------------------------------------------------------
             6. TALENT MODEL
             ---------------------------------------------------------- */
          .system-page > section:nth-of-type(5) h2,
          .system-page > section:nth-of-type(5) h2 span {
            font-size: 28px !important;
            line-height: 1.2 !important;
          }
          .system-page > section:nth-of-type(5) p[style*="font-size:24"] {
            font-size: 18px !important;
            line-height: 26px !important;
          }
          .system-page > section:nth-of-type(5) [style*="margin-top:-140"] {
            margin-top: -30px !important;
            margin-bottom: -30px !important;
          }
          .system-page > section:nth-of-type(5) [style*="max-width:1444"] {
            max-width: 100% !important;
          }
          .system-page > section:nth-of-type(5) {
            padding-bottom: 60px !important;
          }

          /* ----------------------------------------------------------
             7. TECHNOLOGY
             ---------------------------------------------------------- */
          .system-page > section:nth-of-type(6) [style*="flex-direction:row"][style*="gap:20"] {
            flex-direction: column !important;
            align-items: center !important;
          }
          .system-page > section:nth-of-type(6) [style*="flex-direction:row"][style*="gap:20"] > [style*="max-width:365"] {
            max-width: 100% !important;
            width: 100% !important;
            flex-shrink: 1 !important;
            height: auto !important;
            padding: 50px 20px 24px !important;
          }

          /* ----------------------------------------------------------
             8. THE DIFFERENCE
             ---------------------------------------------------------- */
          .system-page > section:nth-of-type(7) [style*="display:flex"][style*="width:100"] > [style*="z-index:1"] {
            flex-direction: column !important;
          }
          .system-page > section:nth-of-type(7) [style*="display:flex"][style*="width:100"] [style*="padding:36"] {
            padding: 24px 16px !important;
          }

          /* ----------------------------------------------------------
             9. FAQ
             ---------------------------------------------------------- */
          .system-page > div:nth-of-type(3) section {
            padding: 60px 16px 80px !important;
          }
          .system-page > div:nth-of-type(3) h2 {
            font-size: 28px !important;
          }
          .system-page > div:nth-of-type(3) button > span:first-child {
            font-size: 15px !important;
          }
        }
        .enter-system-btn {
          position: relative;
          z-index: 2;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(85, 123, 255, 0.09);
          box-shadow: 1px -2px 11.5px 0 rgba(64, 107, 254, 0.49) inset;
          display: flex;
          width: 204px;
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
        .enter-system-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(to right, rgba(85, 123, 255, 0.35) 0%, transparent 100%);
          border-radius: 8px;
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
        .labs-arrow-btn:hover { opacity: 1; transform: scale(1.08); }
      `}</style>

      <Navbar alwaysVisible />

      <main
        className="system-page"
        style={{
          background: "#000",
          minHeight: "100vh",
          color: "#fff",
          overflowX: "hidden",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        {/* ── Background Sky ─────────────────────────────── */}
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <img
            src="/svgs/sky_lights.svg"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100vh",
              objectFit: "cover",
              opacity: 0.4,
              mixBlendMode: "screen",
            }}
          />
        </div>

        {/* ── HERO ────────────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: "120px",
            paddingBottom: "80px",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <SectionChip label="The System" />
          </div>

          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "70px",
              lineHeight: "119.1%",
              letterSpacing: "0",
              margin: "0 auto 16px",
              maxWidth: "1200px",
              padding: "0 24px",
              textAlign: "center",
            }}
          >

            <span style={{ fontWeight: 700, color: "#FFFFFF" }}>NURONE </span>
            <span style={{ fontWeight: 400, backgroundImage: "linear-gradient(to right, #FFFFFF 0%, #557BFF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>is not an agency</span>
          </h1>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "40px",
              lineHeight: "119.1%",
              letterSpacing: "0",
              textAlign: "center",
              backgroundImage: "linear-gradient(to right, #FFFFFF 0%, #557BFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: "0 auto",
              maxWidth: "900px",
              padding: "0 24px",
            }}
          >
            It&apos;s an AI-powered operating system for building,
  scaling, and growing ambitious businesses.
          </p>
        </section>

        {/* ── WHO WE ARE ──────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 0",
            overflow: "visible",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: "1fr 1.5fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div>
              <SectionChip label="About us" />
              <h2
                style={{
                  fontFamily: '"MGN Humble", Georgia, serif',
                  fontSize: "clamp(36px,4vw,56px)",
                  fontWeight: 400,
                  margin: "16px 0 24px",
                  color: "#fff",
                }}
              >
                Who We Are
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "15px",
                  lineHeight: "1.7",
                }}
              >
                <p style={{ margin: 0 }}>
                  NURONE is a human-led, AI-augmented operating company built
                  between France and Tunisia. We work with a deliberately
                  focused team of engineers, product architects, designers, AI
                  operators, and growth hackers.
                </p>
                <p style={{ margin: 0 }}>
                  Not to sell more hours. Not to look busy. Not to behave like
                  another agency.
                </p>
                <p style={{ margin: 0 }}>
                  We exist to help ambitious founders and companies turn ideas,
                  products, workflows, and growth problems into systems that can
                  scale.
                </p>
                <p style={{ margin: 0 }}>
                  AI sits at the center of how we work. not as a gimmick, but
                  as leverage. It helps us move faster, think deeper, build
                  cleaner, automate smarter, and give our clients execution
                  power they normally could not access without hiring an entire
                  internal team.
                </p>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginRight: "-100px",
                overflow: "visible",
              }}
            >
              {/* Blue glow behind image */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "700px",
                  height: "700px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(85,123,255,0.08) 0%, transparent 60%)",
                  pointerEvents: "none",
                  filter: "blur(80px)",
                }}
              />
              <img
                src="/svgs/Frame 1321315199 (3).webp"
                alt="The System"
                loading="lazy"
                decoding="async"
                style={{
                  width: "90%",
                  maxWidth: "700px",
                  height: "auto",
                  display: "block",
                  position: "relative",
                  zIndex: 1,
                  marginTop: "-120px",
                  WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 40% 50%, black 50%, transparent 100%)",
                  maskImage: "radial-gradient(ellipse 70% 70% at 40% 50%, black 50%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </section>

        {/* ── THE LAB (TEAM) ───────────────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          {/* Section-wide circular shadow glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "900px",
              height: "900px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(30,50,140,0.55) 0%, rgba(20,40,120,0.25) 40%, transparent 70%)",
              pointerEvents: "none",
              filter: "blur(60px)",
              zIndex: 0,
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <SectionChip label="Team" />
            <h2
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "44px",
                fontWeight: 400,
                lineHeight: "52.8px",
                letterSpacing: "0%",
                margin: "16px 0 8px",
                textAlign: "center",
                color: "#fff",
              }}
            >
              <span
                className="whyus-gradient-left"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: "44px",
                  lineHeight: "52.8px",
                }}
              >
                The{" "}
              </span>
              <span
                style={{
                  background: "linear-gradient(180deg, #D5DBE8 52%, #557BFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: '"MGN Humble", Georgia, serif',
                }}
              >
                Lab
              </span>
            </h2>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                maxWidth: "900px",
                margin: "0 auto 24px",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              A compact group of builders, designers, AI operators, and growth minds creating uncommon leverage for serious businesses.
            </p>
          </div>

          {/* Team Cards */}
          <div style={{ position: "relative", width: "100%", maxWidth: "980px", margin: "0 auto", overflow: "visible", zIndex: 1 }}>
            {/* Prev arrow */}
            <button onClick={prevTeam} aria-label="Previous team member" style={{ position: "absolute", left: "-20px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", padding: 0, cursor: "pointer", zIndex: 10 }}>
              <img src="/svgs/Button - Previous.webp" alt="Previous" style={{ width: "36px", height: "36px" }} />
            </button>

            {/* Cards row */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                justifyContent: "center",
                margin: "0 auto 32px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {visibleTeam.map((member) => (
                <div key={member.name} className="team-card">
                  <img src={member.img} alt={member.name} />
                  <div className="team-card-overlay">
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 600,
                        fontSize: "16px",
                        color: "#fff",
                      }}
                    >
                      {member.name}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12px",
                        color: "rgba(255,255,255,0.6)",
                      }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Next arrow */}
            <button onClick={nextTeam} aria-label="Next team member" style={{ position: "absolute", right: "-20px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", padding: 0, cursor: "pointer", zIndex: 10 }}>
              <img src="/svgs/Button - Next.webp" alt="Next" style={{ width: "36px", height: "36px" }} />
            </button>

            {/* Left fade overlay */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "120px",
                height: "100%",
                background: "linear-gradient(to right, #000000 0%, rgba(0,0,0,0) 100%)",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />
            {/* Right fade overlay */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "120px",
                height: "100%",
                background: "linear-gradient(to left, #000000 0%, rgba(0,0,0,0) 100%)",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />

            {/* Join The Lab button */}
            <div style={{ textAlign: "center", marginTop: "-8px" }}>
              <button className="enter-system-btn" style={{ position: "relative", top: "auto", right: "auto", margin: "0 auto" }}>
                Join The Lab
              </button>
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px",
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "16px" }}>
            <SectionChip label="Our Philosophy" />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "0 10px",
              lineHeight: "53px",
              marginBottom: "16px",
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
              How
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
              we Work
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
              maxWidth: "520px",
              margin: "0 auto 24px",
              textAlign: "center",
            }}
          >
            The way we build is shaped by one belief: real growth
            does not come from more noise. It comes from better systems,
            better people, and better leverage.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            {HOW_CARDS.map((card) => (
              <div
                key={card.num}
                className="how-card"
                style={{
                  backgroundImage: `url('${card.img}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <h3
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    fontSize: "16px",
                    lineHeight: "25.6px",
                    letterSpacing: "0px",
                    color: "#FFFFFF",
                    textAlign: "center",
                    margin: 0,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 300,
                    fontSize: "13px",
                    lineHeight: "20px",
                    letterSpacing: "0px",
                    color: "#FFFFFF",
                    textAlign: "center",
                    margin: 0,
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CAPABILITIES ────────────────────────────────── */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img
            src="/svgs/Ellipse 46755.webp"
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              position: "absolute",
              bottom: "-15%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
              minWidth: "100vw",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
          <img
            src="/svgs/what nurone can build.webp"
            alt=""
            loading="lazy"
            decoding="async"
            style={{
              position: "absolute",
              bottom: "0%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "100vw",
              minWidth: "100vw",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          <section
            style={{
              position: "relative",
              zIndex: 2,
              padding: "80px 24px",
              maxWidth: "1200px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <SectionChip label="Capabilities" />
            <h2
              style={{
                fontFamily: "Poppins, sans-serif",
                fontSize: "44px",
                fontWeight: 400,
                lineHeight: "52.8px",
                letterSpacing: "0%",
                margin: "16px 0 8px",
                textAlign: "center",
                color: "#fff",
              }}
            >
              <span
                className="whyus-gradient-left"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: "44px",
                  lineHeight: "52.8px",
                }}
              >
                What Nurone{" "}
              </span>
              <span
                style={{
                  background: "linear-gradient(180deg, #D5DBE8 52%, #557BFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: '"MGN Humble", Georgia, serif',
                }}
              >
                Can Build
              </span>
            </h2>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                maxWidth: "520px",
                margin: "0 auto 40px",
                textAlign: "center",
              }}
            >
              You don&apos;t hire individual roles. You access a coordinated
  system that assembles the right expertise, tools, and execution
  model for your stage of growth.
            </p>
            {/* Desktop grid (hidden on mobile) */}
            <div
              className="caps-grid-desktop"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "16px",
                textAlign: "left",
                position: "relative",
                zIndex: 1,
              }}
            >
              {CAPABILITIES.map((cap) => (
                <div key={cap.title} className="cap-card">
                  <h3
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 600,
                      fontSize: "17px",
                      color: "#fff",
                      margin: "0 0 12px",
                    }}
                  >
                    {cap.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.55)",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {cap.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile carousel (hidden on desktop) */}
            <div className="caps-carousel-mobile">
              <button type="button" className="caps-arrow-btn" onClick={prevCap} aria-label="Previous capability">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M12 4L6 10L12 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div className="cap-card" style={{ width: "100%", margin: 0 }}>
                <h3 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: "17px", color: "#fff", margin: "0 0 12px" }}>
                  {CAPABILITIES[capIndex].title}
                </h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: 0 }}>
                  {CAPABILITIES[capIndex].body}
                </p>
              </div>
              <button type="button" className="caps-arrow-btn" onClick={nextCap} aria-label="Next capability">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8 4L14 10L8 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </section>
        </div>

        {/* ── TALENT MODEL ────────────────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px 120px",
            textAlign: "center",
          }}
        >
          <SectionChip label="Talent Model" />
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "44px",
              fontWeight: 400,
              lineHeight: "52.8px",
              letterSpacing: "0%",
              margin: "16px 0 8px",
              textAlign: "center",
              color: "#fff",
            }}
          >
            <span
              className="whyus-gradient-left"
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: "44px",
                lineHeight: "52.8px",
              }}
            >
              The People{" "}
            </span>
            <span
              style={{
                background: "linear-gradient(180deg, #D5DBE8 52%, #557BFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: '"MGN Humble", Georgia, serif',
              }}
            >
              Behind The Work
            </span>
          </h2>
          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "25.6px",
              letterSpacing: "-0.32px",
              color: "#D5DBE6",
              maxWidth: "520px",
              margin: "0 auto 24px",
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            Depending on your stage, NURONE assembles the right
            specialists at the right time. You don&apos;t manage
            individuals.. you work with one coordinated execution system.
          </p>

          <div style={{ width: "100%", marginTop: "-140px", marginBottom: "-180px", position: "relative", zIndex: 0 }}>
            <img
                      src="/svgs/talentt.webp"
              alt="Talent Model"
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                maxWidth: "1444px",
                height: "auto",
                display: "block",
                margin: "0 auto",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              alignItems: "center",
              position: "relative",
              zIndex: 1,
              marginTop: "40px",
            }}
          >
            {["You don't hire them.", "You don't manage them.", "You access the system."].map(
              (line) => (
                <p
                  key={line}
                  style={{
                    margin: 0,
                    fontSize: "24px",
                    lineHeight: "32px",
                    letterSpacing: "0px",
                    color: "#D5DBE6",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    textAlign: "center",
                  }}
                >
                  {line}
                </p>
              )
            )}
          </div>

        </section>

        {/* ── TECHNOLOGY WE WORK WITH ──────────────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px 120px",
            background: "#000",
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

          {/* Gradient line decoration */}
          <img
            src="/svgs/gradient-line.webp"
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            style={{
              position: "absolute",
              left: "0",
              top: "45%",
              transform: "translateY(-50%)",
              width: "100%",
              height: "auto",
              zIndex: 0,
              pointerEvents: "none",
              opacity: 0.6,
            }}
          />

          <div style={{ position: "relative", zIndex: 1, maxWidth: "1200px", margin: "0 auto" }}>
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
              <SectionChip label="Technology" />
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
                  Technology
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
                  We Work With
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
                  maxWidth: "520px",
                  margin: "10px auto 0",
                  textAlign: "center",
                }}
              >
                We don&apos;t choose tools because they are trendy. We choose
                the stack that gives your business speed, ownership, scalability,
                and control.
              </p>
            </div>

            {/* Service Cards */}
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "row", gap: "20px", alignItems: "stretch", justifyContent: "center", width: "100%" }}>
                {[0, 1, 2].map((offset) => {
                  const idx = (techIndex + offset) % TECH_DATA.length;
                  const service = TECH_DATA[idx];
                  return (
                    <div
                      key={service.title}
                      style={{
                        position: "relative",
                        borderRadius: "25px",
                        background: "url(/svgs/card.webp) center/cover no-repeat",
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
                        {service.icons.map((icon) => {
                          const name = icon.toLowerCase();
                          let iconEl: React.ReactNode;
                          if (name.includes("aws") || name.includes("docker") || name.includes("vercel")) {
                            iconEl = <img loading="lazy" src="/svgs/2921829994.webp" width={20} height={20} alt="" />;
                          } else if (name.includes("supabase") || name.includes("postgresql") || name.includes("prisma") || name.includes("metabase") || name.includes("bigquery")) {
                            iconEl = <img loading="lazy" src="/svgs/Frame.webp" width={20} height={20} alt="" />;
                          } else if (name.includes("openai") || name.includes("anthropic") || name.includes("langchain") || name.includes("pinecone") || name.includes("n8n") || name.includes("make") || name.includes("zapier") || name.includes("webhooks")) {
                            iconEl = <img loading="lazy" src="/svgs/Frame%20(1).webp" width={20} height={20} alt="" />;
                          } else {
                            iconEl = <img loading="lazy" src="/svgs/Frame%20(2).webp" width={20} height={20} alt="" />;
                          }
                          return (
                            <div key={icon} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                              <div style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                {iconEl}
                              </div>
                              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.60)", whiteSpace: "nowrap", letterSpacing: "0.01em" }}>
                                {icon}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "32px" }}>
                <button type="button" onClick={prevTech} aria-label="Previous technology" className="labs-arrow-btn">
                  <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px", transform: "scaleX(-1)" }} />
                </button>
                {TECH_DATA.map((_, i) => (
                  <button key={i} type="button" onClick={() => setTechIndex(i)} aria-label={`Technology ${i + 1}`} style={{ width: 8, height: 8, borderRadius: 999, background: "#ffffff", opacity: techIndex === i ? 1 : 0.3, border: "none", padding: 0, cursor: "pointer", transition: "opacity 0.2s" }} />
                ))}
                <button type="button" onClick={nextTech} aria-label="Next technology" className="labs-arrow-btn">
                  <img loading="lazy" src="/svgs/Next Arrow.svg" alt="" aria-hidden style={{ width: "28px", height: "28px" }} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY THIS MODEL EXISTS ─────────────────────── */}
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px 100px",
            background: "#000",
            overflow: "hidden",
          }}
        >
          {/* Subtle radial glow */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse 80vw 60vh at 50% 40%, rgba(64,107,254,0.07) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "900px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <SectionChip label="The Difference" />

            <h2
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(32px, 5vw, 56px)",
                lineHeight: 1.15,
                margin: "16px 0 16px",
                color: "#fff",
              }}
            >
              Why{" "}
              <span
                style={{
                  fontFamily: '"MGN Humble", Georgia, serif',
                  background: "linear-gradient(180deg, #D5DBE8 52%, #557BFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                This Model
              </span>{" "}
              Exists
            </h2>

            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                color: "rgba(255,255,255,0.55)",
                maxWidth: "520px",
                lineHeight: 1.65,
                margin: "0 0 56px",
              }}
            >
              The way a company is built determines the quality of the
              work it produces. That is why NURONE was designed as an operating
              system, not another agency layer to manage.
            </p>

            {/* Single image background containing both cards */}
            <div
              style={{
                position: "relative",
                width: "100%",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              {/* Full composite image — left dark card + right blue card */}
              <img
                src="/svgs/chatgpt-testimonial-2.webp"
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              />

              {/* Content grid on top of the image */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  width: "100%",
                }}
              >
                {/* Left — Traditional Agencies */}
                <div
                  style={{
                    flex: 1,
                    padding: "36px 32px",
                    textAlign: "left",
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      color: "#fff",
                      margin: 0,
                    }}
                  >
                    Traditional Agencies
                  </h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                    {[
                      "Sell deliverables and hours",
                      "Add people before fixing the system",
                      "Optimize for volume and retainers",
                      "Treat projects as transactions",
                      "Leave clients dependent",
                    ].map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: "14px",
                          color: "rgba(255,255,255,0.75)",
                        }}
                      >
                        <span
                          style={{
                            flexShrink: 0,
                            width: "22px",
                            height: "22px",
                            borderRadius: "50%",
                            background: "rgba(220,38,38,0.85)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "#fff",
                            lineHeight: 1,
                          }}
                        >
                          ✕
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right — The NURONE System */}
                <div
                  style={{
                    flex: 1,
                    padding: "36px 32px",
                    textAlign: "left",
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      color: "#fff",
                      margin: 0,
                    }}
                  >
                    The NURONE System
                  </h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                    {[
                      "Build systems, not isolated tasks",
                      "Scale through AI leverage and expert operators",
                      "Optimize for long-term business outcomes",
                      "Work as a technical and growth partner",
                      "Leave clients with ownership, visibility, and control",
                    ].map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          fontFamily: "DM Sans, sans-serif",
                          fontSize: "14px",
                          color: "rgba(255,255,255,0.9)",
                        }}
                      >
                        <span
                          style={{
                            flexShrink: 0,
                            width: "22px",
                            height: "22px",
                            borderRadius: "50%",
                            background: "rgba(85,123,255,0.85)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "#fff",
                            lineHeight: 1,
                          }}
                        >
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer tagline */}
            <div style={{ marginTop: "56px", display: "flex", flexDirection: "column", gap: "4px" }}>
              {[
                "Our business only works if our clients keep growing.",
                "So quality is not optional.",
                "Ownership is not optional.",
              ].map((line) => (
                <p
                  key={line}
                  style={{
                    margin: 0,
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(14px, 1.5vw, 18px)",
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: 1.6,
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────── */}
        <div style={{ background: "#000", width: "100vw", marginLeft: "calc(-50vw + 50%)" }}>
        <section
          style={{
            position: "relative",
            zIndex: 1,
            padding: "80px 24px 100px",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <SectionChip label="FAQ" />
            <h2
              style={{
                fontFamily: '"MGN Humble", Georgia, serif',
                fontSize: "clamp(36px, 4vw, 56px)",
                fontWeight: 400,
                margin: "16px 0 8px",
                color: "#fff",
              }}
            >
              Questions about the system.
            </h2>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                maxWidth: "600px",
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              Everything you need to understand before working with an
              AI-augmented operating team instead of another agency, freelancer,
              or internal hire.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              {
                q: "What exactly is NURONE?",
                a: "NURONE is an AI-augmented operating company. We combine software engineering, product architecture, UX/UI design, automation, AI systems, and growth execution into one coordinated team built to help ambitious businesses build, scale, and grow.",
              },
              {
                q: "How is NURONE different from a traditional agency?",
                a: "Agencies usually sell deliverables, hours, or isolated services. NURONE works as an operating system: we diagnose the stage, assemble the right team, execute with full visibility, and build systems the business can actually own.",
              },
              {
                q: "Are you a software company or a growth company?",
                a: "Both \u2014 and that is the point. Software without growth becomes unused infrastructure. Growth without strong systems becomes chaos. NURONE connects product, technology, AI, operations, and revenue execution so the business can scale as one system.",
              },
              {
                q: "What does AI-augmented really mean?",
                a: "It means we use AI to increase execution power, not replace human judgment. AI helps us research, build, automate, analyze, test, and move faster \u2014 while expert operators keep control over strategy, quality, architecture, design, and business logic.",
              },
              {
                q: "Do clients work with one person or a full team?",
                a: "You work with one coordinated system. Depending on the stage, we assemble the right mix of product, engineering, AI, UX/UI, DevOps, automation, and growth talent. You don\u2019t manage scattered freelancers. You get visible execution from one team.",
              },
              {
                q: "How do you keep work transparent?",
                a: "Every project runs with tracked execution, weekly task logs, clear priorities, and visible progress. You know what was done, what is next, what is blocked, who worked on what, and why it matters.",
              },
              {
                q: "Do we own what NURONE builds?",
                a: "Yes. Ownership is part of the model. You own the code, assets, workflows, systems, documentation, and infrastructure we build for you. No lock-in. No dependency by design.",
              },
              {
                q: "Can NURONE work with our existing team?",
                a: "Yes. We can act as the technical and growth team when one does not exist, or plug into an existing team to add senior execution, AI leverage, product clarity, UX/UI, DevOps, automation, or growth capacity.",
              },
              {
                q: "Why do you say you don\u2019t work with everyone?",
                a: "Because the model only works when there is serious ambition, real leverage, and a founder or team ready to move. If we don\u2019t believe we can create meaningful value, we would rather say no than become another vendor wasting your time.",
              },
              {
                q: "Where should we start?",
                a: "Start with your current stage. If you have an idea or fragile MVP, enter Foundation. If you have a working product that needs to scale, enter Scale. If your operations are messy, enter Operations. If your business is ready for performance-based growth, request access to the Growth Layer.",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "20px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 500,
                      fontSize: "17px",
                      color: "#fff",
                    }}
                  >
                    {item.q}
                  </span>
                  <span
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontSize: "20px",
                      color: "rgba(255,255,255,0.5)",
                      transition: "transform 0.3s",
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                      flexShrink: 0,
                      marginLeft: "16px",
                    }}
                  >
                    +
                  </span>
                </button>
                <div
                  style={{
                    maxHeight: openFaq === i ? "300px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.35s ease",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 400,
                      fontSize: "15px",
                      lineHeight: "1.7",
                      color: "rgba(255,255,255,0.6)",
                      margin: "0 0 20px",
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        </div>

        <UnleashYourDreamSection />
        <Footer />
        <NuroneFooterSection />
      </main>
    </>
  );
}
