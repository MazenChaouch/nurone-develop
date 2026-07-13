"use client";

import { useState, useMemo, useEffect, useRef, useId } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "react-glass-ui";
import Link from "next/link";
import { PLACEHOLDERS, type Post } from "@/lib/blog-data";

// LightRays animation removed from blog pages

/* ─── Audio waveform player — DESKTOP ───────────────────────────────────── */
function BlogAudioPlayer() {
  const BAR_COUNT = 120;
  const TOTAL_DURATION = 9 * 60;
  const MIN_H = 4;
  const MAX_H = 90;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const amplitudes = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const t = i / BAR_COUNT;
      const v =
        0.5 * Math.abs(Math.sin(t * Math.PI * 18)) +
        0.25 * Math.abs(Math.sin(t * Math.PI * 47 + 1.2)) +
        0.15 * Math.abs(Math.sin(t * Math.PI * 2 + 0.4)) +
        0.1 * Math.random();
      data.push(Math.min(1, v));
    }
    const max = Math.max(...data);
    return data.map((v) => v / max);
  }, []);

  const playheadBar = Math.floor((currentTime / TOTAL_DURATION) * BAR_COUNT);

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  }

  function handlePlayPause() {
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.25;
          if (next >= TOTAL_DURATION) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsPlaying(false);
            return TOTAL_DURATION;
          }
          return next;
        });
      }, 250);
    }
  }

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.max(0, Math.min(1, ratio)) * TOTAL_DURATION);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const glassOverlay: React.CSSProperties = {
    position: "absolute",
    inset: "16px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.06)",
    backdropFilter: "blur(0px)",
    WebkitBackdropFilter: "blur(0px)",
    boxShadow: [
      "0 0 0 1px rgba(255,255,255,0.18)",
      "2px 0 0 0 rgba(255,60,60,0.35)",
      "-2px 0 0 0 rgba(60,100,255,0.35)",
      "0 2px 0 0 rgba(255,255,255,0.10)",
      "0 -2px 0 0 rgba(180,140,255,0.20)",
      "inset 0 1px 0 rgba(255,255,255,0.14)",
    ].join(", "),
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: "97.70px",
        background: "transparent",
        flexShrink: 0,
      }}
    >
      <div
        role="button"
        aria-label={isPlaying ? "Pause" : "Play"}
        onClick={handlePlayPause}
        style={{
          position: "relative",
          cursor: "pointer",
          flexShrink: 0,
          marginRight: "24px",
        }}
      >
        <img
          src="/svgs/PlayButton.svg"
          alt={isPlaying ? "Pause" : "Play"}
          style={{ display: "block" }}
        />
        <div aria-hidden style={glassOverlay} />
      </div>

      <div
        style={{
          position: "relative",
          width: "729px",
          height: "97.70px",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <div
          onClick={handleSeek}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            gap: "2px",
            cursor: "pointer",
          }}
        >
          {amplitudes.map((amp, i) => {
            const h = MIN_H + amp * (MAX_H - MIN_H);
            const isActive = i === playheadBar;
            const wasPlayed = i < playheadBar;
            return (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  width: "4px",
                  height: `${h}px`,
                  background: isActive
                    ? "linear-gradient(to top, #4d7fff, #c0d4ff)"
                    : wasPlayed
                      ? "linear-gradient(to top, #5587FF, #C8D8FF)"
                      : "linear-gradient(to top, #1438c8, #7B9FFF)",
                  boxShadow: isActive
                    ? "0 0 8px rgba(160,186,255,0.8)"
                    : "none",
                  transition: "background 0.15s",
                }}
              />
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexShrink: 0,
          marginLeft: "24px",
        }}
      >
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "30px",
            color: "#FFFFFF",
            width: "17px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          1x
        </span>
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "30px",
            color: "#FFFFFF",
            width: "59px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            textAlign: "center",
            fontVariantNumeric: "tabular-nums",
            flexShrink: 0,
          }}
        >
          {formatTime(currentTime)}
        </span>
      </div>
    </div>
  );
}

/* ─── Audio waveform player — MOBILE ────────────────────────────────────── */
function MobileBlogAudioPlayer() {
  const BAR_COUNT = 60;
  const TOTAL_DURATION = 9 * 60;
  const MIN_H = 3;
  const MAX_H = 32;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const amplitudes = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const t = i / BAR_COUNT;
      const v =
        0.5 * Math.abs(Math.sin(t * Math.PI * 18)) +
        0.25 * Math.abs(Math.sin(t * Math.PI * 47 + 1.2)) +
        0.15 * Math.abs(Math.sin(t * Math.PI * 2 + 0.4)) +
        0.1 * Math.random();
      data.push(Math.min(1, v));
    }
    const max = Math.max(...data);
    return data.map((v) => v / max);
  }, []);

  const playheadBar = Math.floor((currentTime / TOTAL_DURATION) * BAR_COUNT);

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  }

  function handlePlayPause() {
    if (isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.25;
          if (next >= TOTAL_DURATION) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsPlaying(false);
            return TOTAL_DURATION;
          }
          return next;
        });
      }, 250);
    }
  }

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.max(0, Math.min(1, ratio)) * TOTAL_DURATION);
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const chromaticShadow = [
    "0 0 0 1px rgba(255,255,255,0.18)",
    "2px 0 0 0 rgba(255,60,60,0.35)",
    "-2px 0 0 0 rgba(60,100,255,0.35)",
    "0 2px 0 0 rgba(255,255,255,0.10)",
    "0 -2px 0 0 rgba(180,140,255,0.20)",
    "inset 0 1px 0 rgba(255,255,255,0.14)",
  ].join(", ");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        width: "100%",
      }}
    >
      {/* Row: play button + waveform */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          width: "100%",
        }}
      >
        {/* Play button — 44×44 circle with chromatic glass */}
        <div
          role="button"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={handlePlayPause}
          style={{
            position: "relative",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            flexShrink: 0,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.06)",
          }}
        >
          {/* Play / pause icon */}
          {isPlaying ? (
            /* Pause bars */
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
              <rect x="0" y="0" width="4" height="16" rx="2" fill="white" />
              <rect x="10" y="0" width="4" height="16" rx="2" fill="white" />
            </svg>
          ) : (
            /* Play triangle */
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
              <path d="M0 0L14 8L0 16V0Z" fill="white" />
            </svg>
          )}
          {/* Chromatic glass overlay */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.04)",
              boxShadow: chromaticShadow,
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Waveform bars */}
        <div
          onClick={handleSeek}
          style={{
            flex: 1,
            height: "40px",
            display: "flex",
            alignItems: "center",
            gap: "2px",
            cursor: "pointer",
            overflow: "hidden",
          }}
        >
          {amplitudes.map((amp, i) => {
            const h = MIN_H + amp * (MAX_H - MIN_H);
            const isActive = i === playheadBar;
            const wasPlayed = i < playheadBar;
            return (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  flex: "1 0 0",
                  height: `${h}px`,
                  background: isActive
                    ? "linear-gradient(to top, #4d7fff, #c0d4ff)"
                    : wasPlayed
                      ? "linear-gradient(to top, #5587FF, #C8D8FF)"
                      : "linear-gradient(to top, #1438c8, #7B9FFF)",
                  boxShadow: isActive
                    ? "0 0 6px rgba(160,186,255,0.8)"
                    : "none",
                  transition: "background 0.15s",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Row: speed + timestamp — right-aligned to match Figma */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "8px",
          paddingRight: "4px",
        }}
      >
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 400,
            fontSize: "13px",
            lineHeight: "20px",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          1x
        </span>
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 400,
            fontSize: "13px",
            lineHeight: "20px",
            color: "rgba(255,255,255,0.7)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatTime(currentTime)}
        </span>
      </div>
    </div>
  );
}

/* ─── Thumbnail placeholder ──────────────────────────────────────────────── */
function ArticlePlaceholder({
  index,
  imageUrl,
  unscaledWidth,
  unscaledHeight,
}: {
  index: number;
  imageUrl?: string;
  unscaledWidth?: number | undefined;
  unscaledHeight?: number | undefined;
}) {
  const p = PLACEHOLDERS[index % PLACEHOLDERS.length];
  return (
    <div
      style={{
        width: unscaledWidth ? `${unscaledWidth}px` : "100%",
        height: unscaledHeight ? `${unscaledHeight}px` : "461px",
        borderRadius: "18.64px",
        background: imageUrl ? "#000000" : p.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <span
          style={{
            ...(p.labelStyle as React.CSSProperties),
            fontSize: `${(p.labelStyle.fontSize as number) * 2.2}px`,
          }}
        >
          {p.label}
        </span>
      )}
    </div>
  );
}

/* ─── Full-size article card ─────────────────────────────────────────────── */
export function BlogArticleHero({ post }: { post: Post }) {
  const id = useId();
  const [cardScale, setCardScale] = useState(1);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    function updateScale() {
      const w = window.innerWidth;
      const small = w <= 393;
      const scale = small ? 1 : Math.min(1, (w - 32) / 1090);
      setCardScale(scale);
      setIsSmallScreen(small);
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Fixed visible dimensions on small screens: 343×391
  const placeholderUnscaledWidth = isSmallScreen ? 343 : undefined;

  const placeholderUnscaledHeight = isSmallScreen ? 391 : undefined;

  const baseUnscaledWidth =
    isSmallScreen && placeholderUnscaledWidth ? placeholderUnscaledWidth : 1090;

  // Table of contents toggle
  const [tocOpen, setTocOpen] = useState(false);

  const tocItems = [
    'The Myth of "New = Better" in Technology',
    "From Code to Systems: The Evolution of Engineering",
    "Building for Scale Before You Need It",
    "AI, Automation & the Architecture Behind Them",
    "Technical Debt: The Silent Growth Killer",
    "Execution Over Hype: Why Foundations Win",
    "Turning Infrastructure Into a Competitive Advantage",
  ];

  // ── chromatic glass shadow reused across mobile elements ──
  const chromaticShadow = [
    "0 0 0 1px rgba(255,255,255,0.18)",
    "2px 0 0 0 rgba(255,60,60,0.35)",
    "-2px 0 0 0 rgba(60,100,255,0.35)",
    "0 2px 0 0 rgba(255,255,255,0.10)",
    "0 -2px 0 0 rgba(180,140,255,0.20)",
    "inset 0 1px 0 rgba(255,255,255,0.14)",
  ].join(", ");

  /* ── Mobile content (rendered outside the scale wrapper) ── */
  const mobileContent = isSmallScreen && (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "24px 16px 40px",
      }}
    >
      {/* Title */}
      <h1
        style={{
          fontFamily: "Poppins, DM Sans, sans-serif",
          fontWeight: 700,
          fontSize: "28px",
          lineHeight: "36px",
          letterSpacing: "-0.5px",
          color: "#FFFFFF",
          margin: 0,
        }}
      >
        {post.title}
      </h1>

      {/* ── Author meta — flow layout matching Figma screenshot ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          gap: "12px",
        }}
      >
        {/* Author photo */}
        <img
          src="/svgs/Author.png"
          alt="Author"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            flexShrink: 0,
            objectFit: "cover",
          }}
        />

        {/* Name + meta on the right */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            minWidth: 0,
          }}
        >
          {/* Row 1: name + category tags */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "Poppins, DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "20px",
                color: "#7C99FF",
                whiteSpace: "nowrap",
              }}
            >
              Tanner PartingtonTips
            </span>
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "20px",
                color: "#7C99FF",
              }}
            >
              {post.category}
            </span>
            {/* second tag pill if you want to show readTime as a tag too */}
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "20px",
                color: "#7C99FF",
              }}
            >
              GEO
            </span>
          </div>

          {/* Row 2: date · read time */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "13px",
                lineHeight: "20px",
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "Recently"}
            </span>
            <span
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "13px",
              }}
            >
              ·
            </span>
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "13px",
                lineHeight: "20px",
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              {post.readTime} read
            </span>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "rgba(255,255,255,0.15)",
        }}
      />

      {/* ── Explore AI Summary ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "Poppins, DM Sans, sans-serif",
            fontWeight: 500,
            fontStyle: "medium",
            fontSize: "20px",

            lineHeight: "18.2px",
            letterSpacing: "0%",
            textAlign: "center",
            verticalAlign: "middle",
            background: "linear-gradient(90deg, #FFFFFF 0%, #557BFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Explore AI Summary Of This Article
        </span>

        {/* AI platform icons — circles matching Figma screenshot */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          {["ChatGPT", "Claude", "Gemini", "Grok", "Perplexity"].map((name) => (
            <div
              key={name}
              style={{
                position: "relative",
                width: "60.05849075317383px",
                height: "40px",
                borderRadius: "50px",
                flexShrink: 0,
                cursor: "pointer",
                overflow: "hidden",
              }}
            >
              <img
                src={`/svgs/Explore_AI/Link - Explore on ${name}.svg`}
                alt={`Explore on ${name}`}
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  objectFit: "cover",
                }}
              />
              {/* Chromatic glass overlay — circle */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50px",
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(0px)",
                  WebkitBackdropFilter: "blur(0px)",
                  boxShadow: chromaticShadow,
                  pointerEvents: "none",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile audio player ── */}
      <MobileBlogAudioPlayer />

      {/* ── Table of Contents bar (mobile) ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: tocOpen ? "auto" : "48px",
          borderRadius: "12px",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
          paddingLeft: "20px",
          paddingRight: "20px",
          paddingTop: "12px",
          paddingBottom: tocOpen ? "12px" : "0px",
          background: "transparent",
          overflow: "hidden",
          transition:
            "height 180ms ease, background 180ms ease, padding 180ms ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "15px",
              lineHeight: "20px",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              zIndex: 1,
            }}
          >
            Table of Contents
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={() => setTocOpen((s) => !s)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setTocOpen((s) => !s);
            }}
            aria-expanded={tocOpen}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "20px",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              userSelect: "none",
              zIndex: 1,
            }}
          >
            {tocOpen ? "−" : "+"}
          </span>
        </div>

        {tocOpen && (
          <div style={{ marginTop: "12px", zIndex: 1 }}>
            <ol
              style={{
                margin: 0,
                paddingLeft: "20px",
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(16px, 2vw, 20px)",
                lineHeight: "33px",
                letterSpacing: "0%",
                verticalAlign: "middle",
                color: "#888888",
                listStyleType: "decimal",
                listStylePosition: "outside",
              }}
            >
              {tocItems.map((t, i) => (
                <li
                  key={i}
                  style={{
                    marginBottom: i === tocItems.length - 1 ? 0 : "8px",
                  }}
                >
                  {t}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "12px",
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(0px)",
            WebkitBackdropFilter: "blur(0px)",
            boxShadow: chromaticShadow,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      </div>

      {/* ── Article body ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {[
          "The landscape of modern technology continues to evolve at an unprecedented pace. Founders who understand these shifts early gain a distinct advantage in building products that resonate with their market.",
          "When we examine the data from hundreds of high-growth startups, consistent patterns emerge. The teams that move fastest aren't necessarily the ones with the most resources — they're the ones with the clearest mental models.",
          "Strategic clarity is the multiplier. Every decision downstream of a clear strategy becomes faster, cheaper, and more aligned with what customers actually need. The organisations that invest in this clarity early compound their returns over time.",
          "Building resilient systems means planning for failure modes before they occur. Whether in engineering, team structure, or go-to-market strategy, the companies that survive unexpected shocks are the ones who modelled their weak points in advance.",
        ].map((paragraph, i) => (
          <p
            key={i}
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "15px",
              lineHeight: "24px",
              color: "rgba(220,220,240,0.8)",
              margin: 0,
            }}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );

  /* Desktop author sizing (unchanged) */
  const authorPhotoSize = 50;
  const authorPhotoTop = 18;
  const authorNameLeft = `${authorPhotoSize + 20}px`;
  const authorNameTop = "19px";
  const authorNameFontSize = "16px";
  const authorDateTop = "45px";
  const categoryLeft = "201px";
  const readTimeLeft = "218.41px";

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: "#000000",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "80px 40px 0",
      }}
    >
      {/* ── Pulsing top horizon glow ── */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
        style={{
          position: "absolute",
          top: "-60px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1100px",
          height: "420px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(85,123,255,0.45) 0%, rgba(64,107,254,0.18) 45%, transparent 72%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.5, 0.95, 0.5] }}
        transition={{
          duration: 2.4,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 0.4,
        }}
        style={{
          position: "absolute",
          top: "-10px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "420px",
          height: "180px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(180,200,255,0.35) 0%, rgba(85,123,255,0.18) 50%, transparent 78%)",
          filter: "blur(12px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <img
        src="/svgs/sky_lights.svg"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "auto",
          zIndex: 1,
          pointerEvents: "none",
          opacity: 0.45,
          mixBlendMode: "screen",
        }}
      />
      {/* LightRays animation removed */}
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
          zIndex: 3,
        }}
      />

      {/* Back link */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "min(1090px, 100%)",
          marginBottom: "32px",
        }}
      >
        <Link
          href="/blog"
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 500,
            fontSize: "15px",
            color: "rgba(255,255,255,0.5)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            transition: "color 0.2s ease",
          }}
        >
          ← Back to Blog
        </Link>
      </div>

      {/* ── MOBILE: render content outside the scale wrapper ── */}
      {isSmallScreen ? (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: "393px",
          }}
        >
          {/* Thumbnail */}
          <ArticlePlaceholder
            index={post.thumb}
            imageUrl={post.imageUrl}
            unscaledWidth={placeholderUnscaledWidth}
            unscaledHeight={placeholderUnscaledHeight}
          />
          {mobileContent}
        </div>
      ) : (
        /* ── DESKTOP: scale wrapper (unchanged) ── */
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: `${baseUnscaledWidth * cardScale}px`,
            height: `${1800 * cardScale}px`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${baseUnscaledWidth}px`,
              height: "1800px",
              transform: `scale(${cardScale})`,
              transformOrigin: "top left",
            }}
          >
            <GlassCard
              id={id}
              width={baseUnscaledWidth}
              height={1800}
              borderRadius={18}
              backgroundColor="#0A0A18"
              backgroundOpacity={0}
              blur={14}
              distortion={10}
              chromaticAberration={1.5}
              borderColor="rgba(255,255,255,0.10)"
              borderOpacity={0.9}
              borderSize={1}
              innerLightColor="rgba(85,123,255,0.18)"
              innerLightOpacity={0.6}
              innerLightBlur={24}
              innerLightSpread={2}
              saturation={105}
              padding="0"
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: `${baseUnscaledWidth}px`,
                  height: "1800px",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                <ArticlePlaceholder
                  index={post.thumb}
                  imageUrl={post.imageUrl}
                  unscaledWidth={placeholderUnscaledWidth}
                  unscaledHeight={placeholderUnscaledHeight}
                />

                <div
                  style={{
                    padding: "40px 64px 52px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "24px",
                    flex: 1,
                  }}
                >
                  <h1
                    style={{
                      fontFamily: "Poppins, DM Sans, sans-serif",
                      fontWeight: 700,
                      fontStyle: "normal",
                      fontSize: "48px",
                      lineHeight: "100px",
                      letterSpacing: "0%",
                      verticalAlign: "middle",
                      color: "#FFFFFF",
                      margin: 0,
                    }}
                  >
                    {post.title}
                  </h1>

                  {/* Author meta block — desktop (absolute positioning, unchanged) */}
                  <div
                    style={{
                      position: "relative",
                      height: "87px",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src="/svgs/Author.png"
                      alt="Author"
                      style={{
                        position: "absolute",
                        left: "0px",
                        top: authorPhotoTop,
                        width: `${authorPhotoSize}px`,
                        height: `${authorPhotoSize}px`,
                        borderRadius: `${authorPhotoSize}px`,
                        background: "rgba(255,255,255,0.002)",
                        objectFit: "cover",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        left: authorNameLeft,
                        top: authorNameTop,
                        width: "131px",
                        height: "25px",
                        fontFamily: "Poppins, DM Sans, sans-serif",
                        fontWeight: 400,
                        fontSize: authorNameFontSize,
                        lineHeight: "25px",
                        color: "#7C99FF",
                        display: "flex",
                        alignItems: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Tanner Partington
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        left: categoryLeft,
                        top: "22px",
                        width: "136.38px",
                        height: "18px",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "4.19px",
                          top: "-3px",
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "16px",
                          lineHeight: "25px",
                          color: "#7C99FF",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        ·
                      </span>
                      <span
                        style={{
                          position: "absolute",
                          left: "15.36px",
                          top: "-3px",
                          width: "139px",
                          height: "25px",
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "16px",
                          lineHeight: "25px",
                          color: "#7C99FF",
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                    <span
                      style={{
                        position: "absolute",
                        left: authorNameLeft,
                        top: authorDateTop,
                        width: "142px",
                        height: "25px",
                        fontFamily: "DM Sans, sans-serif",
                        fontWeight: 400,
                        fontSize: "16px",
                        lineHeight: "25px",
                        color: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "Recently"}
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        left: readTimeLeft,
                        top: "48px",
                        width: "106px",
                        height: "18px",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "4.19px",
                          top: "-3px",
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "16px",
                          lineHeight: "25px",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        ·
                      </span>
                      <span
                        style={{
                          position: "absolute",
                          left: "15.36px",
                          top: "-3px",
                          width: "104px",
                          height: "25px",
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "16px",
                          lineHeight: "25px",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {post.readTime} read
                      </span>
                    </div>
                  </div>

                  {/* Explore AI box */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "20px",
                      paddingTop: "28px",
                      paddingBottom: "28px",
                      paddingLeft: "32px",
                      paddingRight: "32px",
                      borderTop: "1px solid #FFFFFF",
                      borderBottom: "none",
                      borderLeft: "none",
                      borderRight: "none",
                      background: "transparent",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "DM Sans, sans-serif",
                        fontWeight: 500,
                        fontSize: "20px",
                        lineHeight: "18.2px",
                        letterSpacing: "0%",
                        textAlign: "center",
                        background:
                          "linear-gradient(90deg, #FFFFFF 0%, #557BFF 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        width: "100%",
                        height: "19px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      Explore AI Summary Of This Article
                    </span>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "16px",
                      }}
                    >
                      {[
                        "ChatGPT",
                        "Claude",
                        "Gemini",
                        "Grok",
                        "Perplexity",
                      ].map((name) => (
                        <div
                          key={name}
                          style={{
                            position: "relative",
                            width: "90px",
                            height: "40px",
                            flexShrink: 0,
                            cursor: "pointer",
                          }}
                        >
                          <img
                            src={`/svgs/Explore_AI/Link - Explore on ${name}.svg`}
                            alt={`Explore on ${name}`}
                            style={{
                              width: "90px",
                              height: "40px",
                              display: "block",
                            }}
                          />
                          <div
                            aria-hidden
                            style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: "20px",
                              background: "rgba(255, 255, 255, 0.06)",
                              backdropFilter: "blur(0px)",
                              WebkitBackdropFilter: "blur(0px)",
                              boxShadow: [
                                "0 0 0 1px rgba(255,255,255,0.18)",
                                "2px 0 0 0 rgba(255,60,60,0.35)",
                                "-2px 0 0 0 rgba(60,100,255,0.35)",
                                "0 2px 0 0 rgba(255,255,255,0.10)",
                                "0 -2px 0 0 rgba(180,140,255,0.20)",
                                "inset 0 1px 0 rgba(255,255,255,0.14)",
                              ].join(", "),
                              pointerEvents: "none",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Desktop audio player */}
                  <BlogAudioPlayer />

                  {/* Table of Contents bar (desktop) */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      maxWidth: "1090px",
                      height: tocOpen ? "auto" : "52px",
                      borderRadius: "12px",
                      marginTop: "29px",
                      flexShrink: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "stretch",
                      justifyContent: "flex-start",
                      paddingLeft: "24px",
                      paddingRight: "24px",
                      paddingTop: "12px",
                      paddingBottom: tocOpen ? "12px" : "0px",
                      background: "rgba(255, 255, 255, 0.05)",
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      overflow: "hidden",
                      transition:
                        "height 180ms ease, background 180ms ease, padding 180ms ease",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "20px",
                          lineHeight: "20px",
                          letterSpacing: "0%",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          zIndex: 1,
                        }}
                      >
                        Table of Contents
                      </span>
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={() => setTocOpen((s) => !s)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ")
                            setTocOpen((s) => !s);
                        }}
                        aria-expanded={tocOpen}
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "20px",
                          lineHeight: "20px",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                          userSelect: "none",
                          zIndex: 1,
                        }}
                      >
                        {tocOpen ? "−" : "+"}
                      </span>
                    </div>

                    {tocOpen && (
                      <div style={{ marginTop: "12px", zIndex: 1 }}>
                        <ol
                          style={{
                            margin: 0,
                            paddingLeft: "20px",
                            fontFamily: "DM Sans, sans-serif",
                            fontWeight: 400,
                            fontSize: "20px",
                            lineHeight: "33px",
                            letterSpacing: "0%",
                            verticalAlign: "middle",
                            color: "#888888",
                            listStyleType: "decimal",
                            listStylePosition: "outside",
                          }}
                        >
                          {tocItems.map((t, i) => (
                            <li
                              key={i}
                              style={{
                                marginBottom:
                                  i === tocItems.length - 1 ? 0 : "8px",
                              }}
                            >
                              {t}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  {/* Article body */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "20px",
                      marginTop: "8px",
                      flex: 1,
                    }}
                  >
                    {[
                      "The landscape of modern technology continues to evolve at an unprecedented pace. Founders who understand these shifts early gain a distinct advantage in building products that resonate with their market.",
                      "When we examine the data from hundreds of high-growth startups, consistent patterns emerge. The teams that move fastest aren't necessarily the ones with the most resources — they're the ones with the clearest mental models.",
                      "Strategic clarity is the multiplier. Every decision downstream of a clear strategy becomes faster, cheaper, and more aligned with what customers actually need. The organisations that invest in this clarity early compound their returns over time.",
                      "Building resilient systems means planning for failure modes before they occur. Whether in engineering, team structure, or go-to-market strategy, the companies that survive unexpected shocks are the ones who modelled their weak points in advance.",
                    ].map((paragraph, i) => (
                      <p
                        key={i}
                        style={{
                          fontFamily: "DM Sans, sans-serif",
                          fontWeight: 400,
                          fontSize: "18px",
                          lineHeight: "30px",
                          color: "rgba(220,220,240,0.8)",
                          margin: 0,
                        }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </section>
  );
}
