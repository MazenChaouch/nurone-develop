"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { useIntro } from "@/context/intro-context";
import { useContact } from "@/context/contact-context";

export function HeroSection() {
  const { activated, activate, setHoverOrigin } = useIntro();
  const { openContact } = useContact();
  const handRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1200); // Default to desktop-ish width

  useEffect(() => {
    setIsMounted(true);
    setViewportWidth(window.innerWidth);
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = isMounted && viewportWidth < 640;

  return (
    <Section
      id="hero"
      spacing="none"
      className="overflow-hidden pt-[159.41px] md:pt-[160px] pb-0"
      style={{ backgroundColor: "#000000", overflowX: "hidden" }}
    >
      <img
        src="/svgs/sky_lights.svg"
        alt=""
        aria-hidden
        fetchPriority="high"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          maxWidth: "100%",
          height: isMobile ? "600px" : "auto",
          zIndex: 0,
          pointerEvents: "none",
          opacity: isMobile ? 1 : 0.75,
          mixBlendMode: "screen",
          objectFit: "cover",
        }}
      />

      {/* Secondary Mobile Glow to reach headline */}
      {isMobile && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "100vw",
            height: "500px",
            background: "radial-gradient(50% 50% at 50% 30%, rgba(23, 70, 234, 0.45) 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      )}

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
          zIndex: 3,
        }}
      />

      <Container className="relative z-10 overflow-hidden">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "12px",
            maxWidth: "1310px",
            margin: "0 auto",
            minHeight: "auto",
            justifyContent: "flex-start",
          }}
        >

          <div style={{ position: "relative", display: "inline-block", marginBottom: isMobile ? "28px" : "0" }}>
            <div className="relative z-10" style={{ position: "relative", display: "inline-block" }}>
              <img
                src="/svgs/ai dev.webp"
                alt="AI-Powered Tech & Growth Lab"
                loading="lazy"
                style={{ width: "240px", height: "49px", display: "block" }}
              />
              <span
                style={{
                  position: "absolute",
                  top: "40%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "140%",
                  letterSpacing: "0",
                  color: "#ffffff",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                }}
              >
                AI-Powered Tech & Growth Lab
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1
            className="font-normal text-center text-[40px] md:text-[55px] lg:text-[70px]"
            style={{
              lineHeight: "119%",
              letterSpacing: "0",
            }}
          >
            <div className="flex flex-col items-center">
              {/* Desktop Headline (2 lines) */}
              <div className="hidden md:block text-center">
                <div className="block">
                  <span className="text-white font-poppins">You bring </span>
                  <span className="text-white font-humble">the ambition.</span>
                </div>
                <div className="block">
                  <span className="text-gradient-radial font-poppins">We build the system </span>
                  <span className="text-gradient-radial font-humble">to scale it.</span>
                </div>
              </div>

              {/* Mobile Headline (3 lines) */}
              <div className="block md:hidden text-center">
                <div className="block text-white font-poppins">You bring</div>
                <div className="block text-white font-humble">the ambition.</div>
                <div className="block">
                  <span className="text-gradient-radial font-poppins">We build the system </span>
                  <span className="text-gradient-radial font-humble">to scale it.</span>
                </div>
              </div>
            </div>
          </h1>

            <p
              style={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: isMobile ? "14px" : "18px",
                fontWeight: 400,
                lineHeight: isMobile ? "140%" : "140%",
                color: "#FFFFFF",
                textAlign: "center",
                maxWidth: isMobile ? "344.53px" : "1049.59px",
                marginBottom: "20.14px",
              }}
            >
              {isMobile ? (
                <>
                  NURONE is an AI-augmented operating team of elite<br />
                  engineers, product architects and growth hackers.<br /><br />
                  We help ambitious founders turn ideas, broken MVPs,<br />
                  and existing businesses into scalable products,<br />
                  automated systems, and revenue growth engines<br />
                  built to dominate their market.
                </>
              ) : (
                <>
                  NURONE is an AI-augmented operating team of elite engineers,
                  product architects and growth hackers.<br /><br />
                  We help ambitious founders turn ideas, broken MVPs, and existing
                  businesses into scalable products, automated systems, and revenue
                  growth engines built to dominate their market.
                </>
              )}
            </p>

          {/* CTAs */}
          <div
            className="flex items-center justify-center"
            style={{ gap: isMobile ? "12px" : "16px", flexWrap: "wrap" }}
          >
            <button
              onClick={openContact}
              aria-label="Request Access"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                width: isMobile ? "158px" : "140px",
                height: "40px",
                flexShrink: 0,
                cursor: "pointer",
                border: "none",
              }}
            >
              <span
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  lineHeight: "100%",
                  letterSpacing: "0.02em",
                  textTransform: "capitalize",
                  color: "#001F8C",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                Request Access
              </span>
            </button>

            <Link
              href="#"
              aria-label="Learn more"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: isMobile ? "158px" : "140px",
                height: "56px",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <img
                src="/svgs/learn more.webp"
                alt="Learn more"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "fill",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  lineHeight: "100%",
                  letterSpacing: "0.02em",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                Explore Labs
              </span>
            </Link>
          </div>

          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "22px",
              color: "rgba(255,255,255,0.6)",
              textAlign: "center",
              maxWidth: "600px",
              margin: "8px auto 0",
            }}
          >
            We don&apos;t work with everyone. We work where we believe we can win.
          </p>

          {/* Background rectangle — responsive */}
          <div
            className="w-full max-w-full"
            style={{
              margin: "18.29px auto 0",
              height: isMobile ? "250px" : "500px",
              position: "relative",
              overflow: "visible",
              pointerEvents: "none",
            }}
          >
            {/*
                Hand visual only since intro is disabled.
              */}
            <div
              style={{
                position: "absolute",
                left: "52%",
                top: "25%",
                transform: "translate(-50%,-50%)",
                width: isMobile ? "100%" : "606.3364955015071px",
                maxWidth: isMobile ? "100%" : "606.3364955015071px",
                height: isMobile ? "100%" : "399.01178550055954px",
                zIndex: 2,
                pointerEvents: "none",
              }}
            >
              <img
                src="/svgs/Hand_touch_logo.svg"
                alt="Reveal colors"
                aria-hidden={false}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  rotate: isMobile ? "0deg" : "-2.5deg",
                  pointerEvents: "none",
                  opacity: 1,
                  objectFit: "contain",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 60%, rgba(0,0,0,0) 90%)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 60%, rgba(0,0,0,0) 90%)",
                }}
              />
            </div>

            {/* Overlay rectangle — exact same as original */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(177.24deg, rgba(0, 0, 0, 0) 26.64%, rgba(0, 0, 0, 0.58) 54.68%, #000000 82.25%)",
                zIndex: 1,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* </motion.div> */}
        </div>
      </Container>
    </Section>
  );
}
