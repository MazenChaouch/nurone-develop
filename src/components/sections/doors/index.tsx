"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SectionChip } from "@/components/shared/section-chip";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Spotlight Card ─────────────────────────────────────────────────────── */
function SpotlightCard({ children, active }: { children: React.ReactNode; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseEnter={() => active && setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      style={{
        position: "relative",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "20px",
        padding: "28px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          opacity, transition: "opacity 0.4s",
          background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgba(85,123,255,0.18), transparent 40%)`,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

/* ─── Light Pillar ───────────────────────────────────────────────────────── */
function LightPillar({ opacity }: { opacity: number }) {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "140px",
        height: "750px",
        background:
          "linear-gradient(to top, rgba(85,123,255,0) 0%, rgba(85,123,255,0.5) 35%, rgba(255,255,255,0.8) 65%, transparent 100%)",
        filter: "blur(40px)",
        opacity,
        transition: "opacity 0.6s ease",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

/* ─── Data ───────────────────────────────────────────────────────────────── */
const DOORS = [
  {
    entrance: "Entrance 01",
    title: "Foundation Lab",
    cta: "Build The First Version",
    route: "/labs/foundation",
    bullets: [
      "Have an idea, expertise, or market insight",
      "Built a rough prototype, no-code app, or vibe-coded MVP",
      "Need real product foundations before showing it to users, clients, or investors",
    ],
    freeEntry: "72h Prototype Sprint or Free MVP Review",
    promise: "We turn raw ambition and fragile MVPs into the first serious product foundation: clear scope, clean user flows, real architecture, launch-ready logic, and code you fully own.",
  },
  {
    entrance: "Entrance 02",
    title: "Scale Lab",
    cta: "Scale Without Breaking",
    route: "/labs/scale",
    bullets: [
      "Have users, revenue, or traction",
      "Feel the product slowing down under growth",
      "Need stronger architecture, AI features, automation, or fractional CTO execution",
    ],
    freeEntry: "Free Scale Diagnosis",
    promise: "We help validated products become scalable systems: stronger infrastructure, cleaner code, faster delivery, smarter AI workflows, better performance, and growth without fear of breaking production.",
  },
  {
    entrance: "Entrance 03",
    title: "Operations Lab",
    cta: "Remove The Waste",
    route: "/labs/operations",
    bullets: [
      "Pay for too many tools that still don't fit",
      "Run workflows manually across spreadsheets, CRMs, docs, and SaaS apps",
      "Need internal tools, automations, dashboards, or AI agents built around their real process",
    ],
    freeEntry: "Free Workflow Prototype",
    promise: "We replace operational chaos with custom internal systems: automations, AI agents, dashboards, approval flows, integrations, and tools designed around how your business actually works.",
  },
  {
    entrance: "Restricted Entrance",
    title: "Growth Layer",
    cta: "Request Growth Access",
    route: "/the-system",
    bullets: [
      "Have something worth selling or scaling",
      "Need qualified leads, pipeline, revenue, or market momentum",
      "Want GTM execution without generic marketing retainers or vanity metrics",
    ],
    freeEntry: "Free GTM Plan for selected businesses",
    promise: "We build revenue systems across positioning, inbound, outbound, ads, lead magnets, funnels, and CRM execution, focused on one thing: qualified pipeline that can turn into revenue.",
  },
] as const;

const N = DOORS.length;
const CARD_GAP_PX = 36;

/* ─── DoorCard ───────────────────────────────────────────────────────────── */
function DoorCard({
  door, active, cardWidth, viewportWidth, doorImgRef, doorX, glowOpacity, doorIndex,
}: {
  door: (typeof DOORS)[number];
  active: boolean;
  cardWidth: number;
  viewportWidth: number;
  doorImgRef?: React.RefObject<HTMLImageElement | null>;
  doorX: number;
  glowOpacity: number;
  doorIndex: number;
}) {
  const isDesktop = viewportWidth >= 1370;
  const scale = isDesktop ? 1 : cardWidth / 1014;
  const DOOR_W = isDesktop ? 560 : 560 * scale;
  const DOOR_H = isDesktop ? 650 : 650 * scale;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 0,
        transform: "translateX(-50%)",
        width: `${cardWidth}px`,
        height: "100%",
        overflow: "visible",
        userSelect: "none",
        pointerEvents: active ? "auto" : "none",
        zIndex: active ? 2 : 1,
      }}
    >
      {/* Left block — upper-third of door */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `min(28%, 300px)`,
          zIndex: 10,
        }}
      >
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={door.entrance}
              initial={{ opacity: 0, filter: "blur(14px)", x: -20 }}
              animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
              exit={{ opacity: 0, filter: "blur(14px)", x: -20 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.08 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0 }}
            >
              <button
                type="button"
                onClick={() => { if (typeof window !== "undefined") window.location.href = door.route; }}
                style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left", display: "block" }}
              >
                <span style={{ fontFamily: '"MGN Humble", serif', fontWeight: 400, fontSize: isDesktop ? "32px" : `${32 * scale}px`, lineHeight: "119.1%", color: "#FFFFFF", whiteSpace: "nowrap", marginBottom: isDesktop ? "-2px" : `${-2 * scale}px`, transition: "opacity 0.2s", display: "block" }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.7"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                >
                  {door.entrance}
                </span>
                <span className="doors-foundation-gradient" style={{ fontFamily: '"MGN Humble", serif', fontWeight: 400, fontSize: isDesktop ? "48px" : `${48 * scale}px`, lineHeight: "119.1%", display: "block", whiteSpace: "nowrap", marginBottom: isDesktop ? "12px" : `${12 * scale}px`, transition: "opacity 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.7"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                >
                  {door.title}
                </span>
              </button>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: isDesktop ? "13px" : `${13 * scale}px`, lineHeight: "1.65", color: "rgba(213,219,230,0.65)", margin: 0, maxWidth: isDesktop ? "300px" : `${300 * scale}px`, marginBottom: isDesktop ? "18px" : `${18 * scale}px` }}>
                {door.promise}
              </p>
              <div style={{ position: "relative" }}>
                <div aria-hidden style={{ position: "absolute", top: "-5px", left: "10%", width: "35%", height: "10px", background: "rgba(255,255,255,0.5)", filter: "blur(6px)", borderRadius: "50%", zIndex: 1, pointerEvents: "none" }} />
                <div aria-hidden style={{ position: "absolute", top: "-8px", left: "5%", width: "50%", height: "20px", background: "rgba(85,123,255,0.3)", filter: "blur(10px)", borderRadius: "50%", zIndex: 0, pointerEvents: "none" }} />
                <button
                  onClick={() => { if (typeof window !== "undefined") window.location.href = "/the-system"; }}
                  style={{ borderRadius: "8px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(85,123,255,0.09)", boxShadow: "1px -2px 11.5px 0 rgba(64,107,254,0.49) inset", display: "flex", width: isDesktop ? "220px" : `${220 * scale}px`, height: isDesktop ? "38px" : `${38 * scale}px`, padding: "6px 12px", justifyContent: "center", alignItems: "center", gap: "10px", cursor: "pointer", flexShrink: 0, position: "relative", zIndex: 2, fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: isDesktop ? "14px" : `${14 * scale}px`, color: "#FFF", letterSpacing: "0.02em" }}
                >
                  <div style={{ position: "absolute", inset: "-1px", borderRadius: "8px", padding: "1px", background: "linear-gradient(135deg,rgba(255,255,255,0.6) 0%,rgba(255,255,255,0) 50%,rgba(155,177,255,0.3) 100%)", WebkitMask: "linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", pointerEvents: "none" }} />
                  {door.cta}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center: door — 30-40% bigger, centered, fills height */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: `${DOOR_W}px`,
          height: `${DOOR_H}px`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "visible",
        }}
      >
        <motion.div
          animate={{ opacity: active ? 1 : 0, x: doorX }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.04 }}
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            height: "100%",
          }}
        >
          <LightPillar opacity={active ? glowOpacity : 0} />
          <Image
            ref={doorImgRef}
            src="/svgs/Door.svg"
            alt=""
            aria-hidden
            width={640}
            height={667}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              position: "relative",
              zIndex: 1,
              objectFit: "contain",
            }}
          />
        </motion.div>
      </div>

      {/* Right block — "For founders who" stays fixed */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: `min(28%, 300px)`,
          height: "100%",
          zIndex: 10,
          overflow: "visible",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {DOORS.map((d, i) => (
            <motion.div
              key={d.entrance + "-right"}
              initial={false}
              animate={{ opacity: i === doorIndex ? 1 : 0, filter: i === doorIndex ? "blur(0px)" : "blur(14px)", x: i === doorIndex ? 0 : (i > doorIndex ? 20 : -20) }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.08 }}
              style={{ position: "absolute", top: "30%", left: 0, width: "100%", pointerEvents: i === doorIndex ? "auto" : "none" }}
            >
              <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 500, fontSize: isDesktop ? "16px" : `${16 * scale}px`, lineHeight: "1.4", color: "#CFD9FF", margin: "0 0 12px 0" }}>
                For founders who:
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {d.bullets.map((b) => (
                  <li key={b} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <Image src="/svgs/Checkbox.svg" alt="" aria-hidden width={18} height={18} style={{ width: "18px", height: "18px", flexShrink: 0, marginTop: "1px" }} />
                    <span style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: isDesktop ? "14px" : `${14 * scale}px`, lineHeight: "1.45", color: "#CFD9FF" }}>{b}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0px" }}>
                  <Image src="/svgs/free.png" alt="" aria-hidden width={36} height={36} style={{ width: "36px", height: "36px", flexShrink: 0, marginRight: "-4px" }} />
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 600, fontSize: "11px", color: "rgba(85,123,255,0.9)", margin: 0, textTransform: "uppercase", letterSpacing: "0.1em" }}>Free entry point</p>
                </div>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 400, fontSize: "13px", color: "rgba(213,219,230,0.85)", margin: 0, paddingLeft: "32px" }}>{d.freeEntry}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Section ────────────────────────────────────────────────────────────── */
export function DoorsSection() {
  const [mobileDoorIndex, setMobileDoorIndex] = useState(0);
  const [doorIndex, setDoorIndex] = useState(0);
  const [doorX, setDoorX] = useState(0);
  const [glowOpacity, setGlowOpacity] = useState(0.4);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const cardDoorImgRef = useRef<HTMLImageElement | null>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);

  const isDesktop = viewportWidth >= 1370;
  const isTabletOrDesktop = viewportWidth >= 768;

  const cardWidth =
    viewportWidth > 0
      ? !isDesktop
        ? viewportWidth - 48
        : Math.min(Math.max(420, (viewportWidth - 2 * CARD_GAP_PX) / 1.28), viewportWidth - 24)
      : 900;

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Scroll-driven animation — cinematic spring feel */
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isTabletOrDesktop) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let currentX = 0;
    let currentGlow = 0.4;
    let rafId: number | null = null;
    let targetIndex = 0;

    const animate = () => {
      setDoorX((prev) => {
        const next = lerp(prev, currentX, 0.08);
        return Math.abs(next - prev) < 0.01 ? currentX : next;
      });
      setGlowOpacity((prev) => {
        const next = lerp(prev, currentGlow, 0.08);
        return Math.abs(next - prev) < 0.01 ? currentGlow : next;
      });
      rafId = requestAnimationFrame(animate);
    };

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(Math.max(-rect.top / total, 0), 1);

      // Determine target door index
      if (p < 0.25) targetIndex = 0;
      else if (p < 0.5) targetIndex = 1;
      else if (p < 0.75) targetIndex = 2;
      else targetIndex = 3;

      setDoorIndex(targetIndex);

      // Segment-based animation: each door gets 25% of scroll
      const segmentSize = 1 / N;
      const segmentPos = p / segmentSize;
      const segmentIndex = Math.min(Math.floor(segmentPos), N - 1);
      const segmentProgress = segmentPos - segmentIndex;

      // Door position: 01=middle, 02=right, 03=right, 04=middle
      const doorXTargets = [0, 100, 180, 0];
      const targetX = doorXTargets[targetIndex] ?? 0;

      // Smooth transition between positions
      if (segmentProgress > 0.7) {
        const t = (segmentProgress - 0.7) / 0.3;
        const fromX = doorXTargets[segmentIndex] ?? 0;
        const toX = doorXTargets[Math.min(segmentIndex + 1, N - 1)] ?? 0;
        currentX = lerp(fromX, toX, t * t);
      } else if (segmentProgress < 0.3 && segmentIndex > 0) {
        const t = segmentProgress / 0.3;
        const fromX = doorXTargets[segmentIndex - 1] ?? 0;
        const toX = doorXTargets[segmentIndex] ?? 0;
        currentX = lerp(fromX, toX, t * t);
      } else {
        currentX = targetX;
      }

      // Glow: bright during display, dims during transition
      if (segmentProgress < 0.15) {
        currentGlow = lerp(0.35, 1.0, segmentProgress / 0.15);
      } else if (segmentProgress > 0.7) {
        currentGlow = lerp(1.0, 0.35, (segmentProgress - 0.7) / 0.3);
      } else {
        currentGlow = 1.0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(animate);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isTabletOrDesktop]);

  /* Mobile helpers */
  const prevMobileDoor = () => setMobileDoorIndex((i) => (i - 1 + N) % N);
  const nextMobileDoor = () => setMobileDoorIndex((i) => (i + 1) % N);
  const onMobileTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };
  const onMobileTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      if (dx < 0) nextMobileDoor(); else prevMobileDoor();
    }
  };
  useEffect(() => {
    const el = mobileContainerRef.current;
    if (!el) return;
    const handler = (e: TouchEvent) => {
      const dx = Math.abs(e.touches[0].clientX - touchStartXRef.current);
      const dy = Math.abs(e.touches[0].clientY - touchStartYRef.current);
      if (dx > dy && dx > 8) e.preventDefault();
    };
    el.addEventListener("touchmove", handler, { passive: false });
    return () => el.removeEventListener("touchmove", handler);
  }, [viewportWidth]);

  return (
    <section
      id="labs"
      style={{ position: "relative", width: "100%", background: "#000000" }}
    >
      <style>{`
        #labs { scroll-margin-top: 80px; }
        .doors-foundation-gradient {
          background: linear-gradient(180deg, #FFFFFF 0%, #557BFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* BG decoration */}
      <div aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: -1 }}>
        <Image src="/svgs/Group%202147203827.png" alt="" aria-hidden width={384} height={518} loading="lazy" style={{ position: "absolute", right: 0, top: "50%", transform: "translateX(50%) translateY(-50%)", width: "384px", height: "518px", zIndex: 2, opacity: 0.26, WebkitMaskImage: "linear-gradient(to right,black 30%,transparent 100%)", maskImage: "linear-gradient(to right,black 30%,transparent 100%)" }} />
        <Image src="/svgs/Group%202147203827.png" alt="" aria-hidden width={384} height={518} loading="lazy" style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: "384px", height: "518px", zIndex: 0, objectFit: "contain", opacity: 0.6, WebkitMaskImage: "linear-gradient(to right,black 40%,transparent 100%)", maskImage: "linear-gradient(to right,black 40%,transparent 100%)" }} />
      </div>

      {/* ── Mobile ── */}
      {viewportWidth > 0 && viewportWidth < 768 && (
        <div ref={mobileContainerRef} style={{ position: "relative", width: "100%", paddingBottom: "115px", overflow: "clip", overflowX: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }} onTouchStart={onMobileTouchStart} onTouchEnd={onMobileTouchEnd}>
          <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90vw 55vh at 50% 58%,rgba(64,107,254,0.17) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
          <div style={{ flexShrink: 0, zIndex: 1, marginTop: "clamp(24px,5vh,52px)" }}>
            <Image src="/svgs/Door.svg" alt="" aria-hidden width={300} height={287} style={{ width: "299.5px", height: "287.19px", display: "block" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(10px,2vh,16px)", zIndex: 1, width: "100%", paddingBottom: "clamp(20px,4vh,40px)" }}>
            <div className="flex items-center justify-center gap-3.75" style={{ width: "min(343px,100%)", marginTop: "24px", zIndex: 10, position: "relative" }}>
              <button type="button" onClick={prevMobileDoor} aria-label="Previous" className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95" style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}>
                <Image src="/svgs/Next Arrow.svg" alt="" aria-hidden width={44} height={44} style={{ width: "100%", height: "100%", transform: "scaleX(-1)" }} />
              </button>
              <div className="flex items-center gap-2">
                {DOORS.map((_, index) => (
                  <button key={index} type="button" onClick={() => setMobileDoorIndex(index)} style={{ width: 8, height: 8, borderRadius: 999, background: "#fff", opacity: mobileDoorIndex === index ? 1 : 0.45, border: "none", padding: 0, cursor: "pointer" }} />
                ))}
              </div>
              <button type="button" onClick={nextMobileDoor} aria-label="Next" className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95" style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}>
                <Image src="/svgs/Next Arrow.svg" alt="" aria-hidden width={44} height={44} style={{ width: "100%", height: "100%" }} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => { if (typeof window !== "undefined") window.location.href = DOORS[mobileDoorIndex].route; }}
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0px", marginTop: "-8px" }}
            >
              <div style={{ fontFamily: '"MGN Humble",serif', fontWeight: 400, fontSize: "20px", color: "#FFF", lineHeight: "29px", textAlign: "center", whiteSpace: "nowrap" }}>{DOORS[mobileDoorIndex].entrance}</div>
              <div className="doors-foundation-gradient" style={{ fontFamily: "Poppins,sans-serif", fontWeight: 400, fontSize: "28px", lineHeight: "38px", textAlign: "center", whiteSpace: "nowrap" }}>{DOORS[mobileDoorIndex].title}</div>
            </button>
            <div style={{ width: "231px", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flexShrink: 0, paddingTop: "12px", paddingBottom: "12px" }}>
              <p style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 500, fontSize: "18px", lineHeight: "22.4px", color: "#CFD9FF", margin: 0, width: "100%", textAlign: "center" }}>For founders who:</p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}>
                {DOORS[mobileDoorIndex].bullets.map((b) => (
                  <li key={b} style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "8px", width: "100%" }}>
                    <Image src="/svgs/Checkbox.svg" alt="" aria-hidden width={24} height={24} style={{ width: "24px", height: "24px", flexShrink: 0 }} />
                    <span style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 400, fontSize: "18px", lineHeight: "22.4px", color: "#CFD9FF", flex: 1, textAlign: "left" }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Image src="/img/Frame 96926 (1).png" alt="Enter The System" width={231} height={39} onClick={() => { if (typeof window !== "undefined") window.location.href = "/the-system"; }} style={{ width: "231px", height: "39px", cursor: "pointer", flexShrink: 0, marginTop: "42px" }} />
          </div>
        </div>
      )}

      {/* ── Desktop: 400vh sticky scroll ── */}
      {viewportWidth > 0 && isTabletOrDesktop && (
        <div ref={containerRef} style={{ height: "400vh", position: "relative" }}>
          <div style={{ width: "100%", height: "100vh", position: "sticky", top: 0, display: "flex", flexDirection: "column", overflow: "visible" }}>
            {/* BG glow */}
            <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70vw 65vh at 50% 62%,rgba(64,107,254,0.13) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

            <div style={{ display: "flex", flexDirection: "column", flex: 1, width: "100%", minHeight: 0 }}>
              {/* Header */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "80px", paddingBottom: "80px", position: "relative", zIndex: 1, flexShrink: 0 }}>
                <SectionChip label="The Lab System" onClick={() => {}} />
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0 10px", marginTop: "14px" }}>
                  <span className="whyus-gradient-left" style={{ fontFamily: "Poppins,sans-serif", fontWeight: 400, fontSize: "44px", lineHeight: "52.8px", textAlign: "center" }}>Start from</span>
                  <span className="whyus-gradient-right" style={{ fontFamily: '"MGN Humble",Georgia,serif', fontWeight: 400, fontSize: "44px", lineHeight: "52.8px", textAlign: "center" }}>where you are.</span>
                </div>
                <p style={{ fontFamily: "DM Sans,sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "25.6px", letterSpacing: "-0.32px", color: "#D5DBE6", textAlign: "center", maxWidth: "620px", margin: "6px 0 0" }}>
                  Every founder comes with a different problem. Every Lab is built to turn that stage into leverage.
                </p>
              </div>

              {/* Cards */}
              <div style={{ flex: 1, position: "relative", zIndex: 1, overflow: "visible" }}>
                {DOORS.map((door, i) => (
                  <DoorCard
                    key={door.entrance}
                    door={door}
                    active={i === doorIndex}
                    cardWidth={cardWidth}
                    viewportWidth={viewportWidth}
                    doorImgRef={i === 0 ? cardDoorImgRef : undefined}
                    doorX={doorX}
                    glowOpacity={glowOpacity}
                    doorIndex={doorIndex}
                  />
                ))}

                {/* Edge lights */}
                <Image src="/svgs/Light door left.svg" alt="" aria-hidden width={400} height={800} loading="lazy" style={{ position: "absolute", left: isDesktop ? "-25vw" : "-10vw", top: isDesktop ? "20vh" : "-70vh", height: isDesktop ? "80vh" : "100vh", width: "auto", opacity: 0.8, pointerEvents: "none", zIndex: 9 }} />
                <Image src="/svgs/Light door right.svg" alt="" aria-hidden width={400} height={800} loading="lazy" style={{ position: "absolute", right: isDesktop ? "-25vw" : "-10vw", top: isDesktop ? "20vh" : "-70vh", height: isDesktop ? "80vh" : "100vh", width: "auto", opacity: 0.8, pointerEvents: "none", zIndex: 9 }} />

                {/* Laser effects */}
                <Image src="/svgs/right.png" alt="" aria-hidden width={200} height={800} loading="lazy" style={{ position: "absolute", left: isDesktop ? "2vw" : "0", top: isDesktop ? "-55vh" : "0", height: isDesktop ? "90vh" : "100vh", width: "auto", opacity: 0.7, pointerEvents: "none", zIndex: 8, maskImage: "linear-gradient(to bottom, transparent 0%, black 40%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 40%)" }} />
                <Image src="/svgs/left.png" alt="" aria-hidden width={200} height={800} loading="lazy" style={{ position: "absolute", right: isDesktop ? "2vw" : "0", top: isDesktop ? "-55vh" : "0", height: isDesktop ? "90vh" : "100vh", width: "auto", opacity: 0.7, pointerEvents: "none", zIndex: 8, maskImage: "linear-gradient(to bottom, transparent 0%, black 40%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 40%)" }} />
              </div>

              {/* Scroll progress dots */}
              <div style={{ display: "flex", justifyContent: "center", gap: "10px", paddingBottom: "24px", flexShrink: 0, position: "relative", zIndex: 2 }}>
                {DOORS.map((_, i) => (
                  <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff", opacity: i === doorIndex ? 1 : 0.3, transition: "opacity 0.3s" }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
