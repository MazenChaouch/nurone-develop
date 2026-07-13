"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionChip } from "@/components/shared/section-chip";
import { useContact } from "@/context/contact-context";
import { SectionTransition } from "@/components/layout/section-transition";
import { FAQSection } from "@/components/sections/faq";
import dynamic from "next/dynamic";

const UnleashYourDreamSection = dynamic(() => import("@/components/sections/unleash-your-dream").then(m => m.UnleashYourDreamSection));
const NuroneFooterSection = dynamic(() => import("@/components/nurone-footer-section").then(m => m.NuroneFooterSection));

const TRANSFORMATION_CARDS = [
  {
    title: "Simplified User Workflows",
    desc: "We redesigned key workflows to reduce friction and help users complete their tasks faster. Reorganizing information, improving navigation, and reducing steps made the platform intuitive for everyone.",
    bullets: ["Clearer navigation structure", "Faster access to important actions", "Reduced workflow complexity"],
    imgSide: "right" as const,
    imgSrc: "/svgs/transform1.png",
    accent: "rgba(64,107,254,0.25)",
  },
  {
    title: "Improved Visibility & Control",
    desc: "Critical information was previously difficult to find. We redesigned dashboards and reporting to surface data that mattered most, giving users greater visibility and letting them act with confidence.",
    bullets: ["Better information hierarchy", "More actionable dashboards", "Improved data visibility"],
    imgSide: "left" as const,
    imgSrc: "/svgs/transform2.png",
    accent: "rgba(85,123,255,0.22)",
  },
  {
    title: "Built for Growth",
    desc: "Nurone strengthened the product architecture and improved the overall reliability of the platform — a solution that supports future features, growing customer demand, and long-term evolution.",
    bullets: ["Stronger security controls", "Improved scalability", "Better maintainability"],
    imgSide: "right" as const,
    imgSrc: "/svgs/transform3.png",
    accent: "rgba(120,80,255,0.20)",
  },
];

function ApproachCard({ approach }: { approach: { number: string; label: string; title: string; bullets: string[] } }) {
  const [hovered, setHovered] = React.useState(false);
  const easeCustom = [0.25, 1, 0.5, 1] as const;
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ width: hovered ? "595px" : "348px" }}
      transition={{ duration: 0.45, ease: easeCustom }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#05050D]/90 flex flex-col cursor-pointer flex-shrink-0"
      style={{ height: "800px", boxShadow: "0px 4px 4px rgba(0,0,0,0.4)" }}
    >
      {/* Active gradient background */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.45 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, #0a0f1e 0%, #1a3a8f 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full px-6 pt-8 pb-8">
        {/* Number + Arrow */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <motion.span
            animate={{ color: hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.15)" }}
            transition={{ duration: 0.35 }}
            style={{ fontSize: "64px", lineHeight: "1", fontWeight: "bold" }}
          >
            {approach.number}
          </motion.span>
          <motion.div
            animate={{ rotate: hovered ? -45 : 0, opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.45, ease: easeCustom }}
            className="text-white"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {hovered ? (
                <>
                  <path d="M7 7h10v10" />
                  <path d="M17 7 7 17" />
                </>
              ) : (
                <>
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </>
              )}
            </svg>
          </motion.div>
        </div>

        {/* Separator line */}
        <div className="h-[1px] bg-white/20 flex-shrink-0" style={{ width: "60px", marginTop: "16px" }} />

        {/* Content - only visible on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-2 flex-shrink-0"
          style={{ marginTop: "16px" }}
        >
          <p className="text-base font-semibold text-white font-sans leading-snug">{approach.title}</p>
          <ul className="flex flex-col gap-1">
            {approach.bullets.map((b) => (
              <li key={b} className="flex items-center gap-1 text-sm text-white/70 font-normal">
                <span>·</span>
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Spacer */}
        <div className="flex-1 min-h-0" />

        {/* Bottom label - always visible */}
        <span
          className="flex-shrink-0"
          style={{
            fontFamily: "'MGN Humble', sans-serif",
            fontSize: "40px",
            fontWeight: 400,
            lineHeight: "29.4px",
            letterSpacing: "-1.05px",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          {approach.label}
        </span>
      </div>
    </motion.div>
  );
}

function FeatureCard({ card, idx }: { card: typeof TRANSFORMATION_CARDS[number]; idx: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
  const textRight = card.imgSide === "left";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        height: "480px",
        width: "100%",
      }}
    >
      <img
        src={card.imgSrc}
        alt={card.title}
        loading="lazy"
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          [textRight ? "right" : "left"]: 0,
          height: "100%",
          width: "45%",
          padding: textRight ? "48px 40px 48px 0px" : "48px 40px",
          
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <h3
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
            fontSize: "28px",
            lineHeight: 1.3,
            letterSpacing: "-0.99px",
            color: "#FFFFFF",
            margin: 0,
          }}
        >
          {card.title}
        </h3>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: 1.6,
            color: textRight ? "#FFFFFF" : "#B4B4B4",
            opacity: textRight ? 0.7 : 1,
            marginTop: textRight ? "12px" : "16px",
          }}
        >
          {card.desc}
        </p>
        <ul style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "10px", padding: 0, listStyle: "none" }}>
          {card.bullets.map((b) => (
            <li
              key={b}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                fontWeight: textRight ? 400 : 500,
                color: "#FFFFFF",
                fontFamily: "Inter, sans-serif",
              }}
            >
              <span>✓</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function BeforeAfterSlider() {
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = React.useState(50);
  const isDragging = React.useRef(false);

  React.useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!isDragging.current || !sliderRef.current) return;
      const rect = sliderRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      setSliderPos(Math.min(Math.max((x / rect.width) * 100, 0), 100));
    };
    const handleUp = () => { isDragging.current = false; };
    document.addEventListener('pointermove', handleMove);
    document.addEventListener('pointerup', handleUp);
    return () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerup', handleUp);
    };
  }, []);

  return (
    <div
      ref={sliderRef}
      onPointerDown={(e) => {
        isDragging.current = true;
        const rect = sliderRef.current!.getBoundingClientRect();
        setSliderPos(Math.min(Math.max(((e.clientX - rect.left) / rect.width) * 100, 0), 100));
      }}
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', cursor: 'ew-resize', touchAction: 'none' }}
    >
      <img loading="lazy" src="/svgs/after.png" alt="After" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", clipPath: `inset(0 ${100 - sliderPos}% 0 0)`, WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`, pointerEvents: "none" }}>
        <img loading="lazy" src="/svgs/before.png" alt="Before" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <div style={{ position: 'absolute', top: 0, left: `${sliderPos}%`, width: '2px', height: '100%', background: 'rgba(255,255,255,0.8)', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: `${sliderPos}%`, transform: 'translate(-50%, -50%)', background: 'white', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', fontSize: '18px', color: '#1a1a1a' }}>⇔</div>
    </div>
  );
}

export default function CaseStudiesPage() {
  const { openContact } = useContact();
  const [isMobile, setIsMobile] = useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useGSAP(() => {
    if (isMobile || !scrollContainerRef.current) return;
    const parent = scrollContainerRef.current;
    const wrappers = gsap.utils.toArray<HTMLElement>(".transf-card-wrapper");
    const cards = gsap.utils.toArray<HTMLElement>(".transf-card-inner");
    wrappers.forEach((wrapper, i) => {
      const scale = i === wrappers.length - 1 ? 1 : 0.9 + 0.025 * i;
      const rotation = i === wrappers.length - 1 ? 0 : -8;
      gsap.to(cards[i], {
        scale, rotationX: rotation, transformOrigin: "top center", ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: `top ${80 + 10 * i}px`,
          end: "bottom bottom",
          endTrigger: parent,
          scrub: true,
          pin: true,
          pinSpacing: false,
        }
      });
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, { scope: scrollContainerRef, dependencies: [isMobile] });

  return (
    <>
      <Navbar alwaysVisible />

      <main className="relative min-h-screen bg-black text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
        {/* Top decorative glow — same as blog page */}
        <div
          className="overflow-hidden"
          style={{
            display: "flex",
            width: "100%",
            maxWidth: "1440px",
            padding: "0 80px",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "10px",
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          <img loading="lazy"
            src="/img/Group 698 (1) 1 (1).png"
            alt=""
            fetchPriority="high"
            decoding="sync"
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        {/* Sky lights background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src="/svgs/sky_lights.svg"
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="absolute top-0 left-0 w-full h-[1200px] object-cover opacity-45 mix-blend-screen"
          />
          <div
            aria-hidden
            className="hero-stars-mask absolute inset-0 opacity-25"
            style={{
              backgroundImage: "url('/svgs/stars_texture.svg')",
              backgroundRepeat: "repeat",
            }}
          />
          <div
            aria-hidden
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-40"
            style={{
              background: "radial-gradient(50% 50% at 50% 30%, rgba(23,70,234,0.25) 0%, transparent 100%)",
            }}
          />
        </div>

        {/* ── HERO IMAGE ──────────────────────────────────────────────── */}
        <section className="relative z-10 pt-[140px] pb-12 px-4 max-w-[1280px] mx-auto">
          <div style={{ position: "relative", width: "100%", maxWidth: "1312px", margin: "0 auto" }}>
            <img loading="lazy"
              src="/svgs/study.jpg"
              alt="Case study"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-auto rounded-[32px]"
              style={{ aspectRatio: "1312 / 580" }}
            />
            {/* Overlay text */}
            <div style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              padding: "180px 48px 48px 48px",
              pointerEvents: "none",
            }}>
              {/* Subtitle */}
              <span style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: "20px",
                lineHeight: "1.4",
                color: "#FFFFFF",
                maxWidth: "320px",
              }}>
                From AI-Built MVP to Production-Ready SaaS
              </span>
            </div>
            {/* Right side pills */}
            <div style={{
              position: "absolute",
              right: "48px",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              alignItems: "flex-end",
              pointerEvents: "none",
            }}>
            </div>
          </div>
        </section>

        {/* ── QUOTE SECTION ────────────────────────────────────────────── */}
        <section className="relative z-10">
          <style>{`
            @media (max-width: 767px) {
              .quote-container {
                padding: 10px 24px !important;
              }
              .quote-text {
                font-size: 20px !important;
              }
            }
          `}</style>
          <div
            className="quote-container w-full flex flex-col"
            style={{
              padding: "10px 118px",
              gap: "10px",
              background: "transparent",
              overflow: "hidden",
            }}
          >
            <p
              className="quote-text"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 500,
                fontSize: "50px",
                lineHeight: "119.1%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                maxWidth: "1311px",
              }}
            >
              &ldquo;We had a working product, but every new feature created uncertainty. We weren&apos;t sure what could scale, what was risky, or what would break once real customers started using it&rdquo;
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  verticalAlign: "middle",
                  marginLeft: "12px",
                }}
              >
                <img
                  src="/img/person.png"
                  alt="Lara"
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "55px",
                    height: "55px",
                    borderRadius: "50%",
          objectFit: "contain",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Montserrat'",
                    fontWeight: 500,
                    fontSize: "20px",
                    lineHeight: "119.1%",
                    letterSpacing: "0%",
                    color: "#AEAEAE",
                  }}
                >
                  Lara, Co-Founder @trucking88
                </span>
              </span>
            </p>
          </div>
        </section>

        {/* ── THE CHALLENGE SECTION ────────────────────────────────────── */}
        <section
          className="relative z-10 px-4 max-w-[1280px] mx-auto"
          style={{
            position: "relative",
            overflow: "hidden",
            paddingTop: "120px",
            paddingBottom: "60px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "100vw",
                height: "160px",
                pointerEvents: "none",
                zIndex: 0,
                WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)",
                maskImage: "linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)",
              }}
            >
              <img
                src="/svgs/wave.png"
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
            <h2 style={{ fontFamily: "'MGN Humble', sans-serif", fontSize: "3rem", color: "#fff", textAlign: "center", margin: "40px 0 0 0", position: "relative", zIndex: 1 }}>
              The Challenge
            </h2>
            <p
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: "28px",
                lineHeight: "119.1%",
                letterSpacing: "0%",
                color: "#AEAEAE",
                textAlign: "center",
                position: "relative",
                zIndex: 1,
              }}
            >
              Although the product was functional, several underlying issues were slowing growth and creating uncertainty around scalability.
            </p>
          </div>
        </section>

        {/* ── CHALLENGE CARDS ─────────────────────────────────────────── */}
        <section className="relative z-10 py-20 px-4 max-w-[1280px] mx-auto">
          <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "nowrap" }}>
            {[
              { title: "Security & Permissions", text: "Access control, permissions, and data protection needed stronger foundations before onboarding real customers.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> },
              { title: "Technical Foundation", text: "The product architecture, deployment process, monitoring, and maintainability needed improvements to support future growth.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg> },
              { title: "User Experience", text: "Important workflows lacked clarity, making some actions harder to understand and complete.", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
            ].map((card) => (
              <div key={card.title} style={{
                width: "408px",
                height: "484px",
                flexShrink: 0,
                borderRadius: "24px",
                position: "relative",
                overflow: "hidden",
              }}>
                <img
                  src="/svgs/card11.png"
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "fill",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />
                <div style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "90px 36px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  height: "100%",
                  boxSizing: "border-box",
                  justifyContent: "flex-start",
                }}>
                  {card.title === "Security & Permissions" ? <img src="/svgs/icon1.png" alt="" loading="lazy" decoding="async" style={{ width: "62px", height: "60px", objectFit: "contain", marginBottom: "16px", marginTop: "-8px" }} /> :
                   card.title === "Technical Foundation" ? <img src="/svgs/icon2.png" alt="" loading="lazy" decoding="async" style={{ width: "60px", height: "30px", objectFit: "contain", marginBottom: "16px" }} /> :
                   <img src="/svgs/icon3.png" alt="" loading="lazy" decoding="async" style={{ width: "60px", height: "28px", objectFit: "contain", marginBottom: "16px" }} />}
                  <h3 style={{ color: "#fff", fontSize: "18px", fontWeight: 600, margin: 0 }}>{card.title}</h3>
                  <p style={{ color: "rgba(213,219,230,0.6)", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── OUR APPROACH SECTION ─────────────────────────────────────── */}
        <section
          className="relative z-10 px-4 max-w-[1280px] mx-auto"
          style={{ paddingTop: "120px", paddingBottom: "60px" }}
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center" style={{ gap: "16px", marginBottom: "64px" }}>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-white" style={{ fontFamily: "'MGN Humble', sans-serif", margin: "40px 0 0 0" }}>Our Approach</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: "28px", lineHeight: "119.1%", letterSpacing: "0%", color: "#AEAEAE", textAlign: "center" }}>
              Rather than rebuilding everything from scratch, we focused on preserving what worked, improving what created friction, and strengthening the product for long-term growth.
            </p>
          </div>

          {/* 3 Approach Cards with interactive animations */}
          <div className="flex gap-6 w-full" style={{ height: "800px" }}>
            {[
              { number: "01", label: "Preserve", title: "Keep valuable parts of the product.", bullets: ["Existing workflows", "Product knowledge", "Validated business logic"] },
              { number: "02", label: "Improve", title: "Improve what created friction.", bullets: ["User flows", "Performance bottlenecks", "Code quality gaps"] },
              { number: "03", label: "Strengthen", title: "Strengthen the product.", bullets: ["System scalability", "Platform security", "Code maintainability"] }
            ].map((approach) => (
              <ApproachCard key={approach.number} approach={approach} />
            ))}
          </div>
        </section>

        {/* ── THE TRANSFORMATION SECTION ────────────────────────────────── */}
        <section
          className="relative z-10 px-4 max-w-[1280px] mx-auto"
          style={{ paddingTop: "120px", paddingBottom: "60px" }}
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center" style={{ gap: "16px", marginBottom: "64px" }}>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-white" style={{ fontFamily: "'MGN Humble', sans-serif", margin: "40px 0 0 0" }}>The Transformation</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: "28px", lineHeight: "119.1%", letterSpacing: "0%", color: "#AEAEAE", textAlign: "center" }}>
              The goal wasn&apos;t simply to fix technical issues. We wanted to create a platform that felt more reliable, easier to use, and ready to support future growth.
            </p>
          </div>

          {isMobile ? (
            /* Mobile: simple vertical stack */
            <div className="flex flex-col gap-8 pb-12">
              {[
                {
                  title: "Simplified User Workflows",
                  desc: "We redesigned key workflows to reduce friction and help users complete their tasks faster. By reorganizing information, improving navigation, and reducing unnecessary steps, the platform became more intuitive for both new and existing users.",
                  bullets: ["Clearer navigation structure", "Faster access to important actions", "Reduced workflow complexity"],
                  imgSide: "right",
                  imgSrc: "/svgs/Phone.svg",
                },
                {
                  title: "Improved Visibility & Control",
                  desc: "Critical information was previously difficult to find and understand. We redesigned dashboards and reporting experiences to surface the data that mattered most, giving users greater visibility into their operations and allowing them to take action with confidence.",
                  bullets: ["Better information hierarchy", "More actionable dashboards", "Improved data visibility"],
                  imgSide: "left",
                  imgSrc: "/svgs/Lab_station.svg",
                },
                {
                  title: "Built for Growth",
                  desc: "Behind the scenes, Nurone strengthened the product architecture and improved the overall reliability of the platform. The result was a solution that could support future features, growing customer demand, and long-term product evolution.",
                  bullets: ["Stronger security controls", "Improved scalability", "Better maintainability"],
                  imgSide: "right",
                  imgSrc: "/svgs/Phone.svg",
                }
              ].map((row, idx) => (
                <div
                  key={row.title}
                  className="flex flex-col items-stretch gap-8 rounded-[32px] border border-white/5 bg-[#07070F] p-6 min-h-[400px] relative overflow-hidden"
                  style={{
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                  }}
                >
                  <div className="flex flex-col justify-center text-left">
                    <h3 className="text-xl font-medium text-white mb-4 font-sans">{row.title}</h3>
                    <p className="text-[#D5DBE6]/65 leading-relaxed font-body mb-6 text-sm font-light">{row.desc}</p>
                    <ul className="flex flex-col gap-3">
                      {row.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-3 text-xs text-[#D5DBE6]/80 font-body font-light">
                          <span className="text-brand-400 font-bold">✓</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-full flex items-center justify-center relative min-h-[200px] rounded-2xl bg-neutral-950/80 border border-white/5 overflow-hidden p-6">
                    <img
                      src={row.imgSrc}
                      alt={row.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full max-w-[260px] h-auto object-contain relative z-10"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Desktop: GSAP ScrollTrigger card stacking */
            <div ref={scrollContainerRef}>
              {TRANSFORMATION_CARDS.map((card, idx) => (
                <div key={card.title} className="transf-card-wrapper w-full flex items-center justify-center px-4" style={{ height: "100vh" }}>
                  <div className="transf-card-inner w-full max-w-[1040px]">
                    <FeatureCard card={card} idx={idx} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ── THE OUTCOME SECTION ──────────────────────────────────────── */}
        <section
          className="relative z-10 px-4 max-w-[1280px] mx-auto"
          style={{ paddingTop: "120px", paddingBottom: "60px" }}
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center" style={{ gap: "16px", marginBottom: "64px" }}>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-white" style={{ fontFamily: "'MGN Humble', sans-serif", margin: "40px 0 0 0" }}>The Outcome</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: "28px", lineHeight: "119.1%", letterSpacing: "0%", color: "#AEAEAE", textAlign: "center" }}>
              The platform evolved from a fragile MVP into a product ready to support real customers and future growth.
            </p>
          </div>

          {/* Grid Layout of Outcome Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1: Large Box Left (MVP to SaaS text) */}
            <div
              className="md:col-span-6 overflow-hidden rounded-2xl border border-white/5 p-8 flex flex-col justify-between min-h-[500px] relative"
            >
              <img
                src="/svgs/outcome1.png"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
              />
              <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                <div>
                  <h4 style={{ fontFamily: "'MGN Humble', sans-serif", fontWeight: 400, fontSize: "40px", lineHeight: "48px", letterSpacing: "-0.8px", color: "#FFFFFF", marginBottom: "16px" }}>From Fragile MVP to<br />Scalable SaaS</h4>
                  <p style={{ fontFamily: "'Geist', sans-serif", fontWeight: 300, fontSize: "24px", lineHeight: "48px", letterSpacing: "-0.8px", color: "#AEAEAE", maxWidth: "56ch" }}>
                    The platform evolved from a promising MVP into a product ready for real customers, future growth, and long-term development.
                  </p>
                </div>

                {/* Bottom blue glow */}
                <div className="absolute bottom-0 left-0 right-0 h-[100px] pointer-events-none bg-gradient-to-t from-brand-900/15 to-transparent" />
              </div>
            </div>

            {/* Card 2: Small Box Right (12 Critical Issues) */}
            <div
              className="md:col-span-6 rounded-2xl border border-white/5 bg-[#05050D]/90 p-8 flex flex-col min-h-[500px]"
              style={{
                boxShadow: "0px 10px 40px rgba(0,0,0,0.6)",
              }}
            >
              <div style={{ fontFamily: "'MGN Humble', sans-serif", fontSize: "140px", lineHeight: "112px", letterSpacing: "-7px", color: "#FFFFFF", paddingTop: "16px" }}>
                12
              </div>
              <div style={{ flex: 1 }} />
              <div className="w-full h-[1px] bg-white/10" />
              <p style={{ fontFamily: "'Geist', sans-serif", fontWeight: 300, fontSize: "24px", lineHeight: "48px", letterSpacing: "-0.8px", color: "#AEAEAE", margin: "16px 0 0 0" }}>Critical Issues Resolved</p>
            </div>

            {/* Card 3: Wide Middle — Before / After Slider */}
            <div
              className="md:col-span-12 rounded-2xl border border-white/5 relative overflow-hidden"
              style={{
                maxWidth: "1320px",
                width: "100%",
                minHeight: "600px",
                padding: "30px",
                margin: "0 auto",
                backgroundColor: "transparent",
                backgroundImage: "url(/svgs/background.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <BeforeAfterSlider />
            </div>

            {/* Card 4: Small Box Bottom Left (88% Architecture Score) */}
            <div
              className="md:col-span-6 rounded-2xl border border-white/5 p-8 flex flex-col justify-between min-h-[500px] relative overflow-hidden"
            >
              <img
                src="/svgs/outcome1.png"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
              />
              <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ fontFamily: "'MGN Humble', sans-serif", fontSize: "140px", lineHeight: "112px", letterSpacing: "-7px", color: "#FFFFFF", paddingTop: "16px" }}>
                  88%
                </div>
                <div style={{ flex: 1 }} />
                <div className="w-full h-[1px] bg-white/10" />
                <p style={{ fontFamily: "'Geist', sans-serif", fontWeight: 300, fontSize: "24px", lineHeight: "48px", letterSpacing: "-0.8px", color: "#AEAEAE", margin: "16px 0 0 0" }}>Architecture Health Score</p>
              </div>
            </div>

            {/* Card 5: Large Box Bottom Right (Founder feedback quote) */}
            <div
              className="md:col-span-6 rounded-2xl border border-white/5 bg-brand-500/5 p-8 flex flex-col justify-between min-h-[500px] relative overflow-hidden"
              style={{
                boxShadow: "inset 0 1px 20px rgba(85, 123, 255, 0.1)",
              }}
            >
              <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300, fontSize: "32px", lineHeight: "38.4px", letterSpacing: "-0.64px", color: "#FFFFFF", position: "relative", zIndex: 10 }}>
                &ldquo;Nurone helped us understand what was worth keeping, what needed improvement, and what had to be rebuilt. The product finally feels ready for real customers.&rdquo;
              </p>

              {/* Author details */}
              <div className="flex items-center gap-3 relative z-10">
                <img src="/img/person.png" alt="Lara" loading="lazy" decoding="async" className="w-6 h-6 rounded-full object-cover border border-white/10" />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300, fontSize: "14px", color: "#FFFFFF" }}>LARA</span>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300, fontSize: "14px", color: "#FFFFFF" }}>CO-FOUNDER @TRUCKING88</span>
              </div>

              {/* Bottom blue light */}
              <div className="absolute -bottom-16 -right-16 w-[160px] h-[160px] rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
            </div>
          </div>
        </section>

        {/* ── HEAR IT FROM THE FOUNDER SECTION ─────────────────────────── */}
        <section
          className="relative z-10 px-4 max-w-[1280px] mx-auto text-center"
          style={{ paddingTop: "120px", paddingBottom: "60px" }}
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center" style={{ gap: "16px", marginBottom: "64px" }}>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-white" style={{ fontFamily: "'MGN Humble', sans-serif", margin: "40px 0 0 0" }}>Hear It From The Founder</h2>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: "28px", lineHeight: "119.1%", letterSpacing: "0%", color: "#AEAEAE", textAlign: "center" }}>
              Every project tells a different story. Here&apos;s how Trucking88 experienced the transformation firsthand.
            </p>
          </div>

          {/* Video Thumbnail Container */}
          <div className="relative max-w-[640px] mx-auto aspect-video rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 group cursor-pointer flex items-center justify-center">
            {/* Ambient blue background shadow glow */}
            <div className="absolute inset-0 pointer-events-none bg-radial from-brand-600/10 via-transparent to-transparent z-0 blur-3xl" />
            
            {/* Mock Founder video static frame */}
              <img
              src="/img/person.png"
              alt="Founder Portrait Video Thumbnail"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-80 filter brightness-[0.75] group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Dark tint overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 z-10" />

            {/* Play Button Overlay */}
            <div className="relative z-20 w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>

            {/* User profile float icon at the bottom center */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 w-12 h-12 rounded-full border border-brand-500 bg-black/80 flex items-center justify-center shadow-lg">
              <img src="/img/person.png" alt="Lara Avatar" loading="lazy" decoding="async" className="w-8 h-8 rounded-full object-cover" />
            </div>
          </div>
        </section>

        {/* ── FAQ SECTION ──────────────────────────────────────────────── */}
        <FAQSection />

        {/* ── SECTION TRANSITION & FOOTERS ─────────────────────────────── */}
        <SectionTransition from="#05050D" to="#000000" />
        <UnleashYourDreamSection />
        <SectionTransition from="#000000" to="#000000" />
        <Footer />
        <SectionTransition from="#000000" to="#000000" />
        <NuroneFooterSection />

        {/* -- MOBILE RESPONSIVE OVERRIDES -- */}
        <style>{`@media (max-width: 767px) {
            main {
              overflow-x: hidden !important;
            }

            /* 4. Hero section - reduce padding-top from 140px */
            main > section:nth-of-type(1) {
              padding-top: 90px !important;
              padding-left: 8px !important;
              padding-right: 8px !important;
            }
            main > section:nth-of-type(1) img {
              border-radius: 16px !important;
            }
            main > section:nth-of-type(1) [style*="position:absolute"][style*="inset:0"] {
              padding: 40px 16px 16px 16px !important;
            }
            main > section:nth-of-type(1) [style*="position:absolute"][style*="inset:0"] span {
              font-size: 16px !important;
            }
            main > section:nth-of-type(1) [style*="right:48px"] {
              display: none !important;
            }

            /* Quote section */
            .quote-container {
              padding: 10px 16px !important;
            }
            .quote-text {
              font-size: 20px !important;
            }

            /* 5. The Challenge section - heading (3rem->2rem) and paragraph (28px->18px) */
            main > section:nth-of-type(3) h2 {
              font-size: 2rem !important;
            }
            main > section:nth-of-type(3) p {
              font-size: 18px !important;
            }

            /* 1. Challenge cards - stack vertically, reduce dimensions */
            main > section:nth-of-type(4) > div {
              flex-direction: column !important;
              flex-wrap: wrap !important;
              align-items: center !important;
            }
            main > section:nth-of-type(4) > div > div {
              width: 100% !important;
              max-width: 400px !important;
              height: auto !important;
              min-height: 350px !important;
              flex-shrink: 1 !important;
            }
            main > section:nth-of-type(4) [style*="padding:90"] {
              padding-top: 60px !important;
              padding-right: 16px !important;
            }
            main > section:nth-of-type(4) > div > div:nth-child(1) [style*="padding:90"] {
              padding-left: 34px !important;
              padding-top: 65px !important;
            }
            main > section:nth-of-type(4) > div > div:nth-child(2) [style*="padding:90"],
            main > section:nth-of-type(4) > div > div:nth-child(3) [style*="padding:90"] {
              padding-left: 44px !important;
            }
            main > section:nth-of-type(4) > div > div:nth-child(1) [style*="padding:90"] > img {
              width: 46px !important;
              height: auto !important;
            }
            main > section:nth-of-type(4) > div > div:nth-child(2) [style*="padding:90"] > img,
            main > section:nth-of-type(4) > div > div:nth-child(3) [style*="padding:90"] > img {
              width: 26px !important;
              height: auto !important;
            }

            /* 6. Our Approach section - paragraph font, header margin, card layout */
            main > section:nth-of-type(5) > div:first-child p {
              font-size: 18px !important;
            }
            main > section:nth-of-type(5) > div:first-child {
              margin-bottom: 32px !important;
            }
            main > section:nth-of-type(5) > div:last-child {
              height: auto !important;
              flex-direction: column !important;
              gap: 24px !important;
            }
            main > section:nth-of-type(5) > div:last-child > div {
              width: 100% !important;
              height: auto !important;
              min-height: 400px !important;
            }

            /* 7. The Transformation section - paragraph font */
            main > section:nth-of-type(6) > div:first-child p {
              font-size: 18px !important;
            }
            main > section:nth-of-type(6) > div:first-child {
              margin-bottom: 32px !important;
            }

            /* 8. The Outcome section */
            main > section:nth-of-type(7) > div:first-child p {
              font-size: 18px !important;
            }
            main > section:nth-of-type(7) > div:first-child {
              margin-bottom: 32px !important;
            }
            /* Numbers (12 and 88%) - reduce from 140px to 60px */
            main > section:nth-of-type(7) [style*="140px"] {
              font-size: 60px !important;
              line-height: 1.1 !important;
            }
            /* Cards with min-h-[500px] -> 300px */
            main > section:nth-of-type(7) .min-h-\[500px\] {
              min-height: 300px !important;
            }
            /* "From Fragile MVP..." heading (40px -> 24px) */
            main > section:nth-of-type(7) h4 {
              font-size: 24px !important;
              line-height: 1.3 !important;
            }
            /* Description at 24px / 48px lineHeight -> 16px / 1.5 */
            main > section:nth-of-type(7) p[style*="24px"] {
              font-size: 16px !important;
              line-height: 1.5 !important;
            }
            /* Founder quote (32px -> 20px) */
            main > section:nth-of-type(7) p[style*="32px"] {
              font-size: 20px !important;
              line-height: 1.4 !important;
            }
            /* Before/after slider (minHeight 600px -> 300px, padding 30px -> 16px) */
            main > section:nth-of-type(7) [style*="600px"] {
              min-height: 300px !important;
              padding: 16px !important;
            }

            /* 9. Hear It From The Founder - subtitle (28px -> 18px) */
            main > section:nth-of-type(8) > div:first-child p {
              font-size: 18px !important;
            }

            /* Hero overlay text */
            main > section:nth-of-type(1) [style*="position:absolute"][style*="inset:0"] {
              padding-top: 40px !important;
              padding-left: 24px !important;
              padding-right: 24px !important;
              padding-bottom: 24px !important;
            }
            main > section:nth-of-type(1) [style*="inset:0"] span {
              font-size: 16px !important;
            }
            main > section:nth-of-type(1) [style*="right:48px"] {
              right: 16px !important;
              gap: 8px !important;
            }
            main > section:nth-of-type(1) [style*="right:48px"] span {
              font-size: 11px !important;
              padding: 6px 12px !important;
            }
          }`}</style>
      </main>
    </>
  );
}
