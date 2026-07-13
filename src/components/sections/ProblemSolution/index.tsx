"use client";

import React from "react";

// ── Text groups ───────────────────────────────────────────────────────────────

const GROUPS_DESKTOP = [
  ["Ambition rarely dies in the idea.", "It breaks in the system behind it."],
  [
    "Prototypes look good, then collapse with real users.",
    "Products get traction, then slow under growth.",
    "Companies add tools and AI on top of chaos.",
  ],
  [
    "The market doesn't reward what you imagined.",
    "It rewards what your system can carry.",
  ],
];

const GROUPS_MOBILE = [
  ["Ambition rarely dies in the idea.", "It breaks in the system", "behind it."],
  [
    "Prototypes look good, then collapse",
    "with real users.",
    "Products get traction, then slow",
    "under growth.",
    "Companies add tools and AI",
    "on top of chaos.",
  ],
  [
    "The market doesn't reward",
    "what you imagined.",
    "It rewards what your system",
    "can carry.",
  ],
];

// ── Word styling helpers ──────────────────────────────────────────────────────

const HUMBLE_WORDS = new Set([
  "ambition", "prototypes", "collapse", "traction", "chaos", "market", "carry", "system",
]);

function isHumbleWord(word: string) {
  return HUMBLE_WORDS.has(word.toLowerCase().replace(/[.,]/g, ""));
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProblemSolutionSection() {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = React.useState(0);
  const [isMobile, setIsMobile] = React.useState(false);

  // Viewport detection
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll-driven active group
  React.useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const sectionHeight = rect.height;

      // 0 → just entered viewport, 1 → fully scrolled through
      const progress = Math.min(Math.max(-rect.top / (sectionHeight - vh), 0), 1);

      // Map progress to 3 groups: 0–0.33 → group 0, 0.33–0.66 → group 1, 0.66–1 → group 2
      const group = Math.min(Math.floor(progress * 3), 2);
      setActiveGroup(group);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const groups = isMobile ? GROUPS_MOBILE : GROUPS_DESKTOP;

  return (
    <div
      ref={sectionRef}
      style={{ position: "relative", minHeight: "300vh" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <section
          className="ps-section"
          style={{
            position: "relative",
            width: "100%",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            background: "#000000",
          }}
        >
          {/* Background glow */}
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
              background:
                "radial-gradient(circle, rgba(30,50,140,0.55) 0%, rgba(20,40,120,0.25) 40%, transparent 70%)",
              pointerEvents: "none",
              filter: "blur(60px)",
              zIndex: 0,
            }}
          />

          {/* Top fade */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "240px",
              background: "linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0) 100%)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />

          {/* Bottom fade */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              height: "45%",
              background:
                "linear-gradient(to top, #000000 0%, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0) 100%)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />

          {/* Wave decoration */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            {!isMobile && (
              <img
                src="/svgs/gradient-line.svg"
                alt=""
                loading="lazy"
                style={{
                  position: "absolute",
                  left: "2%",
                  top: "40%",
                  transform: "translateY(-50%) scale(1.05)",
                  width: "100%",
                  height: "auto",
                  maxWidth: "none",
                  pointerEvents: "none",
                  WebkitMaskImage:
                    "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 100%)",
                  maskImage:
                    "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 100%)",
                }}
              />
            )}
            {isMobile && (
              <svg
                width="393"
                height="217"
                viewBox="0 0 393 217"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  position: "absolute",
                  top: "40%",
                  transform: "translateY(-50%)",
                  width: "100%",
                  height: "auto",
                }}
              >
                <g filter="url(#ps-wave-filter)" style={{ mixBlendMode: "plus-lighter" }}>
                  <path
                    d="M-157.932 181.15C-167.33 205.645 -18.2649 84.602 97.1753 141.628C187.681 186.337 291.241 159.221 330.509 147.465C409.957 123.679 401.862 78.4223 467.435 46.3863C533.008 14.3502 606.144 44.9978 641.973 65.6493C670.637 82.1704 708.255 119.018 723.481 135.376"
                    stroke="url(#ps-wave-gradient)"
                    strokeWidth="25"
                  />
                </g>
                <defs>
                  <filter id="ps-wave-filter" x="-190.855" y="0" width="943.486" height="216.969" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feGaussianBlur stdDeviation="10" result="blur" />
                  </filter>
                  <linearGradient id="ps-wave-gradient" x1="332.325" y1="-26.7547" x2="246.74" y2="292.65" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFF9" />
                    <stop offset="0.579638" stopColor="#1746EA" />
                    <stop offset="1" stopColor="#02030A" />
                  </linearGradient>
                </defs>
              </svg>
            )}
          </div>

          {/* Responsive font sizes */}
          <style>{`
            .ps-word { font-size: 40px; line-height: 1.2; text-align: center; }
            @media (min-width: 768px) and (max-width: 1024px) {
              .ps-text-wrapper { max-width: 90% !important; width: 90% !important; }
              .ps-word { font-size: 28px !important; line-height: 1.2 !important; }
            }
            @media (max-width: 767px) {
              .ps-section { padding-top: 160px !important; padding-bottom: 160px !important; }
              .ps-text-wrapper { max-width: 343px !important; width: 100% !important; margin: 0 auto; }
              .ps-word { font-size: 20px !important; line-height: 119.147% !important; }
            }
            @keyframes ps-char-reveal {
              from { opacity: 0.2; }
              to   { opacity: 1; }
            }
          `}</style>

          {/* Text groups — overlaid at same position */}
          <div
            className="ps-text-wrapper"
            style={{
              position: "relative",
              zIndex: 10,
              height: "100vh",
              maxWidth: "1120.689px",
              width: "100%",
            }}
          >
            {groups.map((lines, groupIndex) => {
              const isActive = groupIndex === activeGroup;
              let globalCharIndex = 0;

              return (
                <div
                  key={groupIndex}
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.5s ease",
                  }}
                >
                  {lines.map((line, lineIndex) => {
                    const words = line.split(" ");

                    return (
                      <div
                        key={lineIndex}
                        style={{
                          marginBottom: groupIndex === 0 && lineIndex === 0 ? "5.16px" : "0px",
                        }}
                      >
                        {words.map((word, wordIndex, arr) => {
                          const humble = isHumbleWord(word);
                          return (
                            <span key={wordIndex} style={{ display: "inline" }}>
                              {word.split("").map((char, charIndex) => {
                                const delay = globalCharIndex * 60;
                                globalCharIndex++;
                                return (
                                  <span
                                    key={charIndex}
                                    className={`ps-word${isActive ? " focal-text-gradient" : ""}`}
                                    style={{
                                      fontFamily: humble
                                        ? '"MGN Humble", Georgia, serif'
                                        : "Poppins, sans-serif",
                                      fontWeight: 400,
                                      lineHeight: "119.147%",
                                      display: "inline-block",
                                      opacity: isActive ? 0.2 : 0,
                                      animation: isActive
                                        ? `ps-char-reveal 0.5s ease ${delay}ms forwards`
                                        : "none",
                                    }}
                                  >
                                    {char}
                                  </span>
                                );
                              })}
                              {wordIndex < arr.length - 1 ? "\u00A0" : ""}
                            </span>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
