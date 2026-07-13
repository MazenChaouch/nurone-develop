"use client";

import {
  animate,
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
} from "framer-motion";
import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { SectionChip } from "@/components/shared/section-chip";

type CaseCardState = {
  x: number;
  scale: number;
  opacity: number;
  zIndex: number;
};

const CARD_COUNT = 5;
const CENTER_SCALE = 1.08;
const PEEK_SCALE = 0.82;
const FAR_SCALE = 0.62;
const PEEK_OFFSET = 820;
const PEEK_OPACITY = 0.52;
const FAR_OPACITY = 0.08;
const CARD_GAP = 75;

function smoothstep(t: number) {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function getSlot(cardIndex: number, progress: number, total: number) {
  let slot = cardIndex - progress;
  while (slot > total / 2) slot -= total;
  while (slot < -total / 2) slot += total;
  return slot;
}

function slotToState(slot: number): CaseCardState {
  const absSlot = Math.abs(slot);

  if (absSlot <= 1) {
    const eased = smoothstep(absSlot);
    return {
      x: slot * PEEK_OFFSET,
      scale: CENTER_SCALE - (CENTER_SCALE - PEEK_SCALE) * eased,
      opacity: 1 - (1 - PEEK_OPACITY) * eased,
      zIndex: Math.round(100 - absSlot * 10),
    };
  }

  const t = smoothstep(Math.min(1, absSlot - 1));
  return {
    x: slot * PEEK_OFFSET * 1.1,
    scale: PEEK_SCALE - (PEEK_SCALE - FAR_SCALE) * t,
    opacity: PEEK_OPACITY - (PEEK_OPACITY - FAR_OPACITY) * t,
    zIndex: 1,
  };
}

/* ─── Mobile card (static, stacked) ─────────────────────────────────────── */
function MobileCaseCard({ label }: { label: string }) {
  const cardStyle: React.CSSProperties = {
    width: "343px",
    height: "529px",
    borderRadius: 12,
    overflow: "hidden",
    border: "2px solid rgba(216, 231, 242, 0.07)",
    background: "#000",
    boxShadow:
      "0px 4px 4px 0px #00000040, 0px -12px 29.1px 2px #1746ea26 inset",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    height: 56,
    background: "rgba(255,255,255,0.01)",
    flexShrink: 0,
  };

  const bodyStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    flex: 1,
    position: "relative",
  };

  const leftPanel: React.CSSProperties = {
    padding: "24px 24px 0 24px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  };

  const startupName: React.CSSProperties = {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 500,
    fontSize: 20,
    lineHeight: "28px",
    color: "#d5dbe6",
    letterSpacing: "-0.28px",
    marginBottom: 8,
  };

  const startupDesc: React.CSSProperties = {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 400,
    fontSize: 14,
    lineHeight: "25.6px",
    color: "#d5dbe6",
    letterSpacing: "-0.32px",
    opacity: 0.6,
  };

  const rightPanel: React.CSSProperties = {
    padding: "0 24px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    flex: 1,
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div style={cardStyle} onPointerDown={(e) => e.stopPropagation()}>
      <div style={headerStyle}>
        <span
          style={{
            fontFamily: "MGN Humble, Georgia, serif",
            fontWeight: 400,
            fontSize: 24,
            lineHeight: "28.8px",
            letterSpacing: "-0.28px",
            background: "linear-gradient(90deg,#d5dbe6 0%,#557bff 41.47%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {label}
        </span>
      </div>

      <div
        style={{
          height: 1,
          width: "100%",
          background: "linear-gradient(90deg, transparent, rgba(216, 231, 242, 0.08) 20%, rgba(216, 231, 242, 0.08) 80%, transparent)",
          flexShrink: 0,
        }}
      />

      <div style={bodyStyle}>
        <div style={leftPanel}>
          <div>
            <div style={startupName}>Startup Name</div>
            <p style={startupDesc}>
              Sophia, the marketing lead at StartupName, used AI-driven
              analytics to dive deep into customer behavior. The insights led to
              a 40% increase in engagement and a 30% rise in repeat purchases,
              creating long-term customer relationships.
            </p>
          </div>

          <div style={{ display: "flex", gap: 40, marginTop: 0 }}>
            {[
              { value: "+40%", label: "Engagement" },
              { value: "200+", label: "Leads" },
              { value: "300+", label: "Leading" },
            ].map((stat) => (
              <div
                key={stat.label + stat.value}
                style={{ margin: 0, padding: 0 }}
              >
                <div style={{ display: "block", margin: 0, padding: 0 }}>
                  <span
                    style={{
                      fontFamily: "DM Sans, sans-serif",
                      fontWeight: 500,
                      fontSize: 20,
                      lineHeight: "33.6px",
                      letterSpacing: "-0.28px",
                      background:
                        "linear-gradient(90deg,#557bff 0%,#ececec 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      display: "block",
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 400,
                      fontSize: 12,
                      lineHeight: "33.6px",
                      letterSpacing: "-0.28px",
                      background:
                        "linear-gradient(90deg,#557bff 0%,#ececec 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      display: "block",
                      margin: 0,
                      padding: 0,
                      marginTop: "-12px",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={rightPanel}>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "70%",
              height: "60%",
              background:
                "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(85,123,255,0.14) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <Image
            src="/svgs/Phone.svg"
            alt="phone"
            width={220}
            height={330}
            style={{
              width: "100%",
              maxWidth: 220,
              height: "auto",
              transform: "translateY(70px)",
            }}
          />
        </div>
      </div>

      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(85,123,255,0.15) 30%, rgba(85,123,255,0.15) 70%, transparent)",
        }}
      />
    </div>
  );
}

/* ─── Desktop card (carousel) ────────────────────────────────────────────── */
function CaseCard({
  index,
  label,
  progress,
}: {
  index: number;
  label: string;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(progress, () => 1);
  const opacity = useTransform(
    progress,
    (value) => slotToState(getSlot(index, value, CARD_COUNT)).opacity,
  );
  const zIndex = useTransform(
    progress,
    (value) => slotToState(getSlot(index, value, CARD_COUNT)).zIndex,
  );
  const filter = useTransform(progress, (value) => {
    const slot = getSlot(index, value, CARD_COUNT);
    const absSlot = Math.abs(slot);
    const near = Math.max(0, 1 - Math.min(1, absSlot));
    const easedNear = smoothstep(near);
    const brightness = 0.86 + easedNear * 0.26;
    const saturate = 0.92 + easedNear * 0.22;
    return `brightness(${brightness}) saturate(${saturate})`;
  });

  const [vw, setVw] = useState(0);
  const CARD_W = 921;
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth || 0);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const computedOffset = CARD_W + CARD_GAP;

  const xOverride = useTransform(progress, (value) => {
    const slot = getSlot(index, value, CARD_COUNT);
    const abs = Math.abs(slot);
    return abs <= 1 ? slot * computedOffset : slot * computedOffset * 1.1;
  });

  const cardStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    overflow: "hidden",
    border: "2px solid rgba(216, 231, 242, 0.07)",
    background: "#000",
    boxShadow:
      "0px 4px 4px 0px #00000040, 0px -12px 29.1px 2px #1746ea26 inset",
    position: "relative",
    display: "flex",
    flexDirection: "column",
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 28px",
    height: 56,
    background: "rgba(255,255,255,0.01)",
    flexShrink: 0,
  };

  const bodyStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    minHeight: 0,
    flex: 1,
    position: "relative",
  };

  const leftPanel: React.CSSProperties = {
    borderRadius: 12,
    padding: "32px 36px 32px 32px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 24,
  };

  const startupName: React.CSSProperties = {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 500,
    fontSize: 24,
    lineHeight: "33.6px",
    color: "#d5dbe6",
    letterSpacing: "-0.28px",
    marginBottom: 10,
  };

  const startupDesc: React.CSSProperties = {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 400,
    fontSize: 16,
    lineHeight: "25.6px",
    color: "#d5dbe6",
    letterSpacing: "-0.32px",
    maxWidth: 446,
    verticalAlign: "middle",
    opacity: 0.6,
    paddingLeft: "12.07px",
  };

  const rightPanel: React.CSSProperties = {
    padding: "28px 28px 0 28px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: -20,
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        width: "921px",
        height: "444.75px",
        pointerEvents: "auto",
      }}
    >
      <motion.div
        style={{
          x: xOverride,
          scale,
          opacity,
          zIndex,
          filter,
          width: "100%",
          height: "100%",
          pointerEvents: "auto",
          userSelect: "text",
          WebkitUserSelect: "text",
        }}
      >
        <div style={cardStyle}>
          <div style={headerStyle}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span
                style={{
                  fontFamily: "MGN Humble, Georgia, serif",
                  fontWeight: 400,
                  fontSize: 28,
                  lineHeight: "33.6px",
                  letterSpacing: "-0.28px",
                  background:
                    "linear-gradient(90deg,#d5dbe6 0%,#557bff 41.47%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {label}
              </span>
            </div>
          </div>

          <div
            style={{
              height: 1,
              width: "100%",
              background: "linear-gradient(90deg, transparent, rgba(216, 231, 242, 0.08) 20%, rgba(216, 231, 242, 0.08) 80%, transparent)",
              flexShrink: 0,
            }}
          />

          <div style={bodyStyle}>
            <div style={leftPanel}>
              <div>
                <div style={startupName}>Startup Name</div>
                <p style={startupDesc}>
                  Sophia, the marketing lead at StartupName, used AI-driven
                  analytics to dive deep into customer behavior. The insights
                  led to a 40% increase in engagement and a 30% rise in repeat
                  purchases, creating long-term customer relationships.
                </p>
              </div>

              <div style={{ display: "flex", gap: 107, marginTop: 4 }}>
                {[
                  { value: "+40%", label: "Engagement" },
                  { value: "200+", label: "Leads" },
                  { value: "300+", label: "Leading" },
                ].map((stat) => (
                  <div
                    key={stat.label + stat.value}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 3,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontWeight: 500,
                        fontSize: 28,
                        lineHeight: "33.6px",
                        letterSpacing: "-0.28px",
                        background:
                          "linear-gradient(90deg,#557bff 0%,#ececec 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.value}
                    </span>
                    <span
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontWeight: 400,
                        fontSize: 16,
                        lineHeight: "33.6px",
                        letterSpacing: "-0.28px",
                        background:
                          "linear-gradient(90deg,#557bff 0%,#ececec 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={rightPanel}>
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "70%",
                  height: "60%",
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(85,123,255,0.14) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
                <Image
                  src="/svgs/Phone.svg"
                  alt="phone"
                  width={448}
                  height={336}
                  style={{ width: 448, height: 336 }}
                />
              </div>
            </div>
          </div>

          <div
            style={{
              height: 1,
              background:
                "linear-gradient(90deg, transparent, rgba(85,123,255,0.15) 30%, rgba(85,123,255,0.15) 70%, transparent)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
export function CaseStudiesSection() {
  const progress = useMotionValue(0);
  const progressAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      setViewportWidth(window.innerWidth);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const cards = useMemo(
    () =>
      Array.from({ length: CARD_COUNT }, (_, i) => ({
        id: i,
        label: `Case ${String(i + 1).padStart(3, "0")}`,
      })),
    [],
  );

  const wrappedProgress = useTransform(progress, (v) => {
    return ((v % CARD_COUNT) + CARD_COUNT) % CARD_COUNT;
  });

  useMotionValueEvent(wrappedProgress, "change", (value) => {
    if (!mounted) return;
    const nextIdx = Math.round(value) % CARD_COUNT;
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const animateTo = (target: number) => {
    progressAnimationRef.current?.stop();
    progressAnimationRef.current = animate(progress, target, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  const goStep = (dir: -1 | 1) => {
    const current = progress.get();
    animateTo(current + dir);
  };

  const goToDot = (targetIndex: number) => {
    const current = progress.get();
    const currentWrapped = ((current % CARD_COUNT) + CARD_COUNT) % CARD_COUNT;
    let delta = targetIndex - currentWrapped;
    if (delta > CARD_COUNT / 2) delta -= CARD_COUNT;
    if (delta < -CARD_COUNT / 2) delta += CARD_COUNT;
    animateTo(current + delta);
  };

  // Mobile navigation handlers (simple index-based)
  const mobilePrev = () => {
    setMobileActiveIndex((i) => (i - 1 + CARD_COUNT) % CARD_COUNT);
  };

  const mobileNext = () => {
    setMobileActiveIndex((i) => (i + 1) % CARD_COUNT);
  };

  const mobileGoTo = (idx: number) => {
    setMobileActiveIndex(idx % CARD_COUNT);
  };

  // autoplay removed — mobile navigation is manual only

  return (
    <section
      id="case-studies"
      className="relative w-full"
      style={{
        background: "#000000",
        paddingTop: "263.3px",
        paddingBottom: "100px",
      }}
    >
      <style>{`
        #case-studies, #case-studies * {
          user-select: text !important;
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          -ms-user-select: text !important;
        }
        [data-framer-component-type] {
          user-select: text !important;
          -webkit-user-select: text !important;
        }
      `}</style>

      <Container className="relative z-10">
        {/* ── Header text block ── */}
        <div className="flex flex-col items-center text-center">
          <div style={{ position: "relative", display: "inline-block", marginBottom: "16px" }}>
            <SectionChip label="Case Studies" />
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "0 10px",
              marginTop: "0", // Gap handled by label div's marginBottom
            }}
          >
            <span
              className="whyus-gradient-left"
              style={{
                fontFamily: "Poppins,sans-serif",
                fontWeight: 400,
                fontSize: "44px",
                lineHeight: "52.8px",
                letterSpacing: 0,
                textAlign: "center",
              }}
            >
              Case study to
            </span>
            <span
              className="whyus-gradient-right"
              style={{
                fontFamily: '"MGN Humble",Georgia,serif',
                fontWeight: 400,
                fontSize: "44px",
                lineHeight: "52.8px",
                letterSpacing: 0,
                textAlign: "center",
              }}
            >
              inspire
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
              maxWidth: "620px",
              margin: "5.16px 0 0",
            }}
          >
            Discover how businesses and creators achieve results
          </p>
        </div>
      </Container>

      {/* ── Mobile: animated horizontal cards with navigation (matches desktop) ── */}
      <div className="block md:hidden">
        <div
          style={{
            position: "relative",
            marginTop: "48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            paddingBottom: "8px",
          }}
        >
          {/* Background image under cards */}
          <Image
            src="/svgs/CaseStudyBackGroundMobile.svg"
            alt=""
            aria-hidden
            width={1200}
            height={800}
            loading="lazy"
            style={{
              position: "absolute",
              left: "0",
              top: "40%",
              transform: "translateY(-50%)",
              width: "100%",
              height: "120%",
              objectFit: "cover",
              pointerEvents: "none",
              zIndex: 0,
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskSize: "100% 100%",
              maskRepeat: "no-repeat",
            }}
          />

          {/* viewport */}
          <div style={{ position: "relative", zIndex: 10, width: 343, overflow: "hidden", borderRadius: 12 }}>
            <motion.div
              animate={{ x: -mobileActiveIndex * (343 + 24) }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              style={{
                display: "flex",
                gap: 24,
                width: CARD_COUNT * (343 + 24),
                pointerEvents: "auto",
                userSelect: "text",
                WebkitUserSelect: "text",
              }}
            >
              {cards.map((card) => (
                <div key={card.id} style={{ flex: "0 0 auto", width: 343, userSelect: "text", WebkitUserSelect: "text" }}>
                  <MobileCaseCard label={card.label} />
                </div>
              ))}
            </motion.div>
          </div>
          {/* Mobile nav controls */}
          <div className="flex relative z-30 items-center justify-center gap-3.75" style={{ marginTop: "24px" }}>
            <button
              type="button"
              onClick={mobilePrev}
              aria-label="Previous"
              className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
              style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
            >
              <Image src="/svgs/Next Arrow.svg" alt="" aria-hidden width={44} height={44} loading="lazy" style={{ width: "100%", height: "100%", transform: "scaleX(-1)" }} />
            </button>

            <div className="flex items-center gap-2">
              {cards.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => mobileGoTo(index)}
                  style={{ width: 8, height: 8, borderRadius: 999, background: "#ffffff", opacity: mobileActiveIndex === index ? 1 : 0.45, border: "none", padding: 0, cursor: "pointer" }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={mobileNext}
              aria-label="Next"
              className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
              style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
            >
              <Image src="/svgs/Next Arrow.svg" alt="" aria-hidden width={44} height={44} loading="lazy" style={{ width: "100%", height: "100%" }} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Desktop & Tablet: carousel ── */}
      <div className="hidden md:flex flex-col items-center w-full">
        <div
          className="group relative overflow-visible"
          style={{
            marginTop: "104px",
            height: "444px",
            width: "100%",
            transform: viewportWidth < 1050 ? `scale(${viewportWidth / 1050})` : "none",
            transformOrigin: "top center",
          }}
        >
          {/* Edge fade masks */}
          <div className="absolute inset-y-0 left-0 z-10 w-36 bg-linear-to-r from-bg-base to-transparent" />
          <div className="absolute inset-y-0 right-0 z-10 w-36 bg-linear-to-l from-bg-base to-transparent" />

          {/* Background SVG - High Fidelity Shadow */}
          <Image
            src="/svgs/Case%20studies%20bg.svg"
            alt=""
            aria-hidden
            width={1200}
            height={800}
            loading="lazy"
            style={{
              position: "absolute",
              left: "0",
              top: "50%",
              transform: "translateY(-50%) scale(1.4)",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              pointerEvents: "none",
              zIndex: 0,
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskSize: "100% 100%",
              maskRepeat: "no-repeat",
            }}
          />

          {/* Cards */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "921px",
              height: "444.75px",
              zIndex: 10,
            }}
          >
            {cards.map((card, index) => (
              <CaseCard
                key={card.id}
                index={index}
                label={card.label}
                progress={wrappedProgress}
              />
            ))}
          </div>
        </div>

        {/* ── Nav controls ── */}
        <div
          className="relative z-30 flex items-center justify-center gap-3.75"
          style={{ marginTop: "32px" }}
        >
          <button
            type="button"
            onClick={() => goStep(-1)}
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/20 transition hover:scale-[1.06] active:scale-95"
          >
            <Image
              src="/svgs/Next Arrow.svg"
              alt=""
              aria-hidden
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 -scale-x-100"
            />
          </button>

          <div className="flex h-1.5 items-center gap-2 rounded-full bg-black/20 px-0.5">
            {cards.map((card, index) => (
              <button
                key={card.id}
                type="button"
                aria-label={`Go to ${card.label}`}
                onClick={() => goToDot(index)}
                className={`h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-300 ${activeIndex === index ? "opacity-100" : "opacity-50"
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goStep(1)}
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/20 transition hover:scale-[1.06] active:scale-95"
          >
            <Image
              src="/svgs/Next Arrow.svg"
              alt=""
              aria-hidden
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
