"use client";

import { useContact } from "@/context/contact-context";
import { useState, useEffect } from "react";

export function UnleashButton() {
  const { openContact } = useContact();
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
      setMounted(true);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const effectiveIsMobile = mounted && isMobile;

  return (
    <div
      style={{
        background: "none",
        border: "none",
        padding: 0,
        display: "block",
        width: "100%",
        lineHeight: 0,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          paddingLeft: effectiveIsMobile ? "20px" : "50px",
          paddingRight: effectiveIsMobile ? "20px" : "50px",
          boxSizing: "border-box",
        }}
      >
        <img
          src={effectiveIsMobile ? "/svgs/mobil.png" : "/svgs/faq.webp"}
          alt=""
          loading="lazy"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
        {effectiveIsMobile ? (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "20px",
              right: "20px",
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "center",
              textAlign: "center",
              paddingTop: "12%",
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 400,
                fontSize: "32px",
                lineHeight: "1.15",
                color: "#FFFFFF",
                display: "block",
                marginBottom: "4px",
              }}
            >
              Bring the <span style={{ fontFamily: '"MGN Humble", Georgia, serif' }}>ambition.</span>
            </span>
            <span
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 400,
                fontSize: "32px",
                lineHeight: "1.15",
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: "20px",
              }}
            >
              We&apos;ll <span style={{ fontFamily: '"MGN Humble", Georgia, serif' }}>build the system behind it.</span>
            </span>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "13px",
                lineHeight: "1.5",
                color: "rgba(213,219,230,0.85)",
                margin: "0 0 24px 0",
                textAlign: "center",
                maxWidth: "280px",
              }}
            >
              Tell us where you are now: idea, product, operations,
              or growth. We&apos;ll show you where NURONE can create serious leverage.
            </p>
            <span
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 600,
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                alignSelf: "flex-start",
                marginLeft: "38px",
                marginTop: "20px",
              }}
            >
              Request Access
            </span>
          </div>
        ) : (
          <>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50px",
                right: "50px",
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                textAlign: "left",
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 400,
                  fontSize: "52px",
                  lineHeight: "1.15",
                  color: "#FFFFFF",
                  display: "block",
                }}
              >
                Bring the <span style={{ fontFamily: '"MGN Humble", Georgia, serif' }}>ambition.</span>
              </span>
              <span
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 400,
                  fontSize: "52px",
                  lineHeight: "1.15",
                  color: "rgba(255,255,255,0.5)",
                  display: "block",
                }}
              >
                We&apos;ll <span style={{ fontFamily: '"MGN Humble", Georgia, serif' }}>build the system behind it.</span>
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                top: 0,
                right: "180px",
                bottom: 0,
                width: "317px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                pointerEvents: "none",
              }}
            >
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "1.5",
                  color: "rgba(213,219,230,0.85)",
                  margin: "0 0 16px 0",
                  textAlign: "left",
                  maxWidth: "520px",
                }}
              >
                Tell us where you are now: idea, product, operations,
                or growth. We&apos;ll show you where NURONE can create serious leverage.
              </p>
              <span
                onClick={openContact}
                role="button"
                aria-label="Request Access"
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "auto",
                  lineHeight: 0,
                  cursor: "pointer",
                }}
              >
                <img
                  src="/svgs/request access.png"
                  alt=""
                  loading="lazy"
                  style={{
                    display: "block",
                    height: "80px",
                    width: "auto",
                    minWidth: "280px",
                    objectFit: "contain",
                    marginLeft: "-70px",
                    marginTop: "-20px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "29%",
                    left: "29%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "DM Sans, sans-serif",
                    fontWeight: 600,
                    fontSize: "10px",
                    color: "#FFFFFF",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  REQUEST ACCESS
                </span>
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
