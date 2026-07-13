"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { SectionChip } from "@/components/shared/section-chip";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  initials: string;
  video: string;
  quote?: string;
};

const CARD_COUNT = 3;
const CARD_W = 340;
const CARD_GAP = 40;
const CENTER_SCALE = 1;
const SIDE_SCALE = 0.85;
const SIDE_OPACITY = 0.55;

function getCardTransform(index: number, activeIndex: number) {
  let dist = ((index - activeIndex) % CARD_COUNT + CARD_COUNT) % CARD_COUNT;
  if (dist > 1) dist -= CARD_COUNT;
  if (dist === 0) return { x: 0, scale: CENTER_SCALE, opacity: 1, filter: "none", z: 20 };
  const isLeft = dist < 0;
  return {
    x: isLeft ? -(CARD_W + CARD_GAP) : CARD_W + CARD_GAP,
    scale: SIDE_SCALE,
    opacity: SIDE_OPACITY,
    filter: "brightness(0.5)",
    z: 10,
  };
}

function TestimonialCard({
  testimonial,
  index,
  activeIndex,
  onPlayToggle,
  playingId,
  onVideoEnd,
}: {
  testimonial: Testimonial;
  index: number;
  activeIndex: number;
  onPlayToggle: (id: number) => void;
  playingId: number | null;
  onVideoEnd: () => void;
}) {
  const t = getCardTransform(index, activeIndex);
  const isPlaying = playingId === testimonial.id;
  const hasVideo = !!testimonial.video;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: `${CARD_W}px`,
        height: `${CARD_W * (16 / 9)}px`,
        borderRadius: 32,
        overflow: "visible",
        transformOrigin: "center center",
        transform: `translate(-50%, -50%) translateX(${t.x}px) scale(${t.scale})`,
        opacity: t.opacity,
        filter: t.filter,
        zIndex: t.z,
        transition:
          "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), filter 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform, opacity, filter",
        background: "url(/svgs/Testimonials.png) no-repeat center / 100% 100%",
        boxShadow: "0 16px 64px rgba(0,0,0,0.8), 0 6px 24px rgba(0,0,0,0.6)",
      }}
    >
      {/* Per-card glow */}
      <div
        style={{
          position: "absolute",
          inset: "-16px",
          borderRadius: 48,
          background:
            "radial-gradient(ellipse at 85% 5%, rgba(20,60,180,0.3) 0%, transparent 50%), radial-gradient(ellipse at 15% 95%, rgba(20,60,180,0.25) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.7) 0%, transparent 65%)",
          filter: "blur(36px)",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
      {/* Inner clip — flex column so video + info bar are separate blocks */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          padding: "16px 16px 0 10px",
        }}
      >
        {/* VIDEO fills remaining space above info bar */}
        {hasVideo ? (
          <div style={{ flex: 1, position: "relative", overflow: "hidden", marginBottom: 32, borderRadius: 16 }}>
            <video
              playsInline
              controls
              preload="metadata"
              data-video-id={testimonial.id}
              src={testimonial.video}
              onEnded={onVideoEnd}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "80% center",
              }}
            />
            {!isPlaying && (
              <div
                onClick={() => onPlayToggle(testimonial.id)}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(59,130,246,0.85)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="white"
                    style={{ width: 20, height: 20, marginLeft: 2 }}
                  >
                    <path d="M8 5.14v14.72a1 1 0 0 0 1.5.86l11.76-7.36a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "28px 24px",
            }}
          >
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: 14,
                lineHeight: 1.7,
                color: "#ffffff",
                margin: 0,
              }}
            >
              {testimonial.quote}
            </p>
          </div>
        )}

        {/* Info bar — sits at the very bottom, below video/controls */}
        <div
          style={{
            padding: "12px 16px 14px",
            marginBottom: 22,
            background: "transparent",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {testimonial.initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 17,
                color: "#fff",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {testimonial.name}
            </div>
            <div
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 12,
                color: "#3b82f6",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mobile card ────────────────────────────────────────────────────── */
function MobileTestimonialCard({
  testimonial,
  playingId,
  onPlayToggle,
  onVideoEnd,
}: {
  testimonial: Testimonial;
  playingId: number | null;
  onPlayToggle: (id: number) => void;
  onVideoEnd: () => void;
}) {
  const isPlaying = playingId === testimonial.id;
  const cardW = "min(344px, calc(100vw - 32px))";
  const hasVideo = !!testimonial.video;

  return (
    <div
      style={{
        width: cardW,
        aspectRatio: "9 / 16",
        borderRadius: 32,
        overflow: "visible",
        background: "url(/svgs/Testimonials.png) no-repeat center / 100% 100%",
        boxShadow: "0 16px 64px rgba(0,0,0,0.8), 0 6px 24px rgba(0,0,0,0.6)",
        flex: "0 0 auto",
      }}
    >
      {/* Per-card glow */}
      <div
        style={{
          position: "absolute",
          inset: "-16px",
          borderRadius: 48,
          background:
            "radial-gradient(ellipse at 85% 5%, rgba(20,60,180,0.3) 0%, transparent 50%), radial-gradient(ellipse at 15% 95%, rgba(20,60,180,0.25) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.7) 0%, transparent 65%)",
          filter: "blur(36px)",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
      {/* Inner clip — flex column so video + info bar are separate blocks */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          padding: "16px 16px 0",
        }}
      >
        {hasVideo ? (
          <div style={{ flex: 1, position: "relative", overflow: "hidden", marginBottom: 32, borderRadius: 16 }}>
            <video
              playsInline
              controls
              preload="metadata"
              data-video-id={testimonial.id}
              src={testimonial.video}
              onEnded={onVideoEnd}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "80% center",
              }}
            />
            {!isPlaying && (
              <div
                onClick={() => onPlayToggle(testimonial.id)}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(59,130,246,0.85)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="white"
                    style={{ width: 20, height: 20, marginLeft: 2 }}
                  >
                    <path d="M8 5.14v14.72a1 1 0 0 0 1.5.86l11.76-7.36a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "28px 24px",
            }}
          >
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: 14,
                lineHeight: 1.7,
                color: "#ffffff",
                margin: 0,
              }}
            >
              {testimonial.quote}
            </p>
          </div>
        )}

        {/* Info bar */}
        <div
          style={{
            padding: "12px 16px 14px",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {testimonial.initials}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 500,
                fontSize: 17,
                color: "#fff",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {testimonial.name}
            </div>
            <div
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: 12,
                color: "#3b82f6",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {testimonial.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);

  const testimonials = useMemo<Testimonial[]>(
    () => [
      { id: 0, name: "Louis Key", role: "CEO & Founder, Softriver", initials: "LK", video: "/svgs/client-testimonials.mp4" },
      { id: 1, name: "Sophie Dam", role: "Founder & Creative Director", initials: "SD", video: "/svgs/unfiltered-testimonials.mp4" },
      { id: 2, name: "Ozgur Aydın", role: "Co-Founder, Legacy", initials: "OA", video: "",
        quote: "The results exceeded our expectations. The team is incredibly professional, the process is seamless, and the outcome speaks for itself. It's rare to find a partner who truly cares about your growth as much as you do."
      },
    ],
    [],
  );

  useEffect(() => {
    function check() {
      setIsMobile(window.innerWidth < 768);
      setMounted(true);
    }
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const goStep = (dir: -1 | 1) => {
    setActiveIndex((i) => ((i + dir + CARD_COUNT) % CARD_COUNT));
  };

  const goToDot = (target: number) => {
    setActiveIndex(target);
  };

  const onPlayToggle = (id: number) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const videos = document.querySelectorAll<HTMLVideoElement>("[data-video-id]");
    videos.forEach((v) => {
      const vid = Number(v.dataset.videoId);
      if (vid === playingId) {
        v.play().catch(() => {});
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  }, [playingId]);

  return (
    <section
      id="testimonials"
      className="relative w-full"
      style={{
        background: "#000000",
        paddingTop: 40,
        paddingBottom: 120,
        isolation: "isolate",
      }}
    >
      <div className="flex min-h-screen items-center overflow-hidden">
        <Container className="relative z-10 h-full">
          <div className="flex h-full flex-col items-center justify-center">
            <SectionChip label="Testimonials" onClick={() => {}} />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "0 10px",
                marginTop: "8px",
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
                What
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
                Founders
              </span>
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
                say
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
                maxWidth: "344px",
                margin: "4px 0 0",
              }}
            >
              Not promises. Real outcomes from people who shipped with NURONE.
            </p>

            {/* Desktop carousel */}
            {mounted && !isMobile && (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: `${CARD_W * (16 / 9) + 80}px`,
                  marginTop: "51.45px",
                  overflow: "visible",
                }}
              >
                  {testimonials.map((t) => (
                      <TestimonialCard
                        key={t.id}
                        testimonial={t}
                        index={t.id}
                        activeIndex={activeIndex}
                        onPlayToggle={onPlayToggle}
                        playingId={playingId}
                        onVideoEnd={() => setPlayingId(null)}
                      />
                    ))}
                  </div>
              )}

            {/* Mobile carousel */}
            {mounted && isMobile && (
              <div className="relative w-screen" style={{ marginTop: "48px" }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "min(344px, calc(100vw - 32px))",
                      aspectRatio: "9 / 16",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        transform: `translateX(calc(-${activeIndex} * (100% + 8px)))`,
                        transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                        width: `calc(${CARD_COUNT} * 100% + ${(CARD_COUNT - 1) * 8}px)`,
                      }}
                    >
                      {testimonials.map((t) => (
                        <div key={t.id} style={{ flex: "0 0 100%", width: "100%" }}>
                          <MobileTestimonialCard
                            testimonial={t}
                            playingId={playingId}
                            onPlayToggle={onPlayToggle}
                            onVideoEnd={() => setPlayingId(null)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Desktop nav */}
            <div
              className="hidden md:flex relative z-30 items-center justify-center gap-3.75"
              style={{ marginTop: "46.31px" }}
            >
              <button
                type="button"
                onClick={() => goStep(-1)}
                aria-label="Previous"
                className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
              >
                <img src="/svgs/Next Arrow.svg" alt="" aria-hidden loading="lazy" style={{ width: "100%", height: "100%", transform: "scaleX(-1)" }} />
              </button>

              <div className="flex h-1.5 items-center gap-2 rounded-full bg-black/20 px-0.5">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToDot(index)}
                    className={`h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-300 ${activeIndex === index ? "opacity-100" : "opacity-50"}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goStep(1)}
                aria-label="Next"
                className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
              >
                <img src="/svgs/Next Arrow.svg" alt="" aria-hidden loading="lazy" style={{ width: "100%", height: "100%" }} />
              </button>
            </div>

            {/* Mobile nav */}
            <div
              className="md:hidden relative z-30 flex items-center justify-center gap-3.75"
              style={{ marginTop: 24 }}
            >
              <button
                type="button"
                onClick={() => goStep(-1)}
                aria-label="Previous"
                className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
              >
                <img src="/svgs/Next Arrow.svg" alt="" aria-hidden loading="lazy" style={{ width: "100%", height: "100%", transform: "scaleX(-1)" }} />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToDot(index)}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background: "#ffffff",
                      opacity: activeIndex === index ? 1 : 0.45,
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => goStep(1)}
                aria-label="Next"
                className="flex items-center justify-center transition hover:scale-[1.06] active:scale-95"
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
              >
                <img src="/svgs/Next Arrow.svg" alt="" aria-hidden loading="lazy" style={{ width: "100%", height: "100%" }} />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
