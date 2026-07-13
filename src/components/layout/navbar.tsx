"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav } from "@/config/navigation";
import { useIntro } from "@/context/intro-context";
import { useContact } from "@/context/contact-context";
import { beginNavScroll } from "@/lib/nav-scroll";

function smoothScrollTo(href: string) {
  if (!href || href === "#" || href === "#hero") {
    beginNavScroll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const id = href.startsWith("#") ? href.slice(1) : href;
  let el = document.getElementById(id);
  if (!el) el = document.getElementById(`${id}-mobile`);
  if (!el) return;

  const targetY = el.getBoundingClientRect().top + window.scrollY;
  const distance = Math.abs(targetY - window.scrollY);
  const vh = window.innerHeight;

  beginNavScroll();
  if (distance > vh * 1.5) {
    window.scrollTo({ top: targetY, behavior: "instant" });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}



interface NavbarProps {
  alwaysVisible?: boolean;
}

export function Navbar({ alwaysVisible = false }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { activated } = useIntro();
  const { openContact } = useContact();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [viewportWidth, setViewportWidth] = useState(0);

  useEffect(() => {
    setViewportWidth(window.innerWidth);
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = viewportWidth > 0 && viewportWidth < 768;

  function renderNavItem(
    item: (typeof mainNav)[number],
    mobile = false,
    onNavigate?: () => void,
  ) {
    const isAnchor = item.href.startsWith("#");
    const isPageLink = item.href.startsWith("/");

    const baseButtonStyle = mobile
      ? "px-4 py-3 rounded-xl text-sm text-[rgba(255,255,255,0.70)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all text-left w-full"
      : "opacity-80 hover:opacity-100 transition-opacity";

    const inlineStyle = mobile
      ? undefined
      : {
        fontFamily: "Poppins, sans-serif",
        fontWeight: 400,
        fontSize: "16px",
        lineHeight: "140%",
        letterSpacing: "0",
        color: "var(--White, #FFF)",
        background: "none",
        border: "none",
        cursor: "pointer",
        whiteSpace: "nowrap" as const,
      };

    if (isPageLink) {
      return (
        <Link
          href={item.href}
          onClick={onNavigate}
          style={inlineStyle}
          className={baseButtonStyle}
        >
          {item.label}
        </Link>
      );
    }

    if (isAnchor && isHome) {
      return (
        <button
          type="button"
          onClick={() => {
            smoothScrollTo(item.href);
            onNavigate?.();
          }}
          style={inlineStyle}
          className={baseButtonStyle}
        >
          {item.label}
        </button>
      );
    }

    const homeHref = item.href === "#" ? "/" : `/${item.href}`;
    return (
      <Link
        href={homeHref}
        onClick={() => {
          beginNavScroll(1800);
          onNavigate?.();
        }}
        style={inlineStyle}
        className={baseButtonStyle}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-30 flex justify-center pt-8 overflow-hidden ${isMobile && open ? "px-0" : "px-4"}`}>
      <style>{ctaStyles}</style>
      <nav
        className={cn(
          "group/navbar relative overflow-hidden transition-[all] duration-300 ease-out",
          open && isMobile ? "w-[343px]" : "w-full",
        )}
        style={{
          width: isMobile && open ? "343px" : undefined,
          maxWidth: open && isMobile ? "343px" : (isMobile ? "343px" : "1090px"),
          height: open ? (isMobile ? "430px" : "450px") : (isMobile ? "63px" : "60px"),
          borderRadius: "10px",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          background: "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          boxShadow: isMobile && open
            ? "none"
            : "0px 4px 17.2px 0px #466FFF inset, 0px 2px 0px 0px #FFFFFF1A inset",
        }}
      >
        {/* ─────────────────────────────────────────────────────────────────────
            Shared Glass Background (Desktop & Mobile)
        ───────────────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 z-0 pointer-events-none">
        </div>

        <div
          aria-hidden
          className={cn(
            "navbar-polar pointer-events-none absolute inset-[-1px] rounded-[10px]",
            open && isMobile && "navbar-polar--active",
          )}
        />

        {/* Inset shadows overlay — desktop only */}
        {(!isMobile || !open) && (
          <div
            className="absolute inset-0 rounded-[10px] pointer-events-none z-10"
            style={{
              boxShadow:
                "0px 4px 17.2px 0px #466FFF inset, 0px 2px 0px 0px #FFFFFF1A inset",
            }}
          />
        )}

        {/* Foreground content */}
        <div className="relative z-20 w-full h-full pointer-events-none flex flex-col">
          <div
            className={`flex items-center justify-between gap-4 w-full shrink-0`}
            style={{
              height: isMobile ? 63 : 60,
              paddingLeft: isMobile ? "20.96px" : "24px",
              paddingRight: isMobile ? "20.96px" : "24px"
            }}
          >
            <Link
              href="/"
              aria-label="Nurone home"
              className="pointer-events-auto"
            >
              <img
                src="/svgs/Nurone_logo.svg"
                alt="Nurone"
                fetchPriority="high"
                style={{
                  width: isMobile ? "128px" : "auto",
                  height: isMobile ? "23px" : "auto"
                }}
                className="h-auto w-auto"
              />
            </Link>

            <ul className="hidden md:flex items-center gap-[25px] pointer-events-auto">
              {mainNav.map((item) => (
                <li key={item.href}>{renderNavItem(item)}</li>
              ))}
            </ul>

            <div className="hidden md:flex items-center pointer-events-auto">
              <button
                onClick={openContact}
                aria-label="Get in touch"
                className="cta-btn"
              >
                <div className="cta-sweep">
                  <span />
                  <span />
                </div>

                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: 6,
                    top: 4,
                    width: "50px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.18)",
                    filter: "blur(2px)",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />

                <div className="cta-glow">
                  <svg viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g filter="url(#ctaGlowFilter)" style={{ mixBlendMode: "plus-lighter" }}>
                      <ellipse cx="90" cy="20" rx="60" ry="5" fill="#1746EA" />
                    </g>
                    <defs>
                      <filter id="ctaGlowFilter" x="0" y="0" width="180" height="40" colorInterpolationFilters="sRGB">
                        <feGaussianBlur stdDeviation="9" />
                      </filter>
                    </defs>
                  </svg>
                </div>

                <span className="cta-btn-text">Get in Touch</span>
              </button>
            </div>

            <button
              className="md:hidden p-0 flex items-center justify-center pointer-events-auto"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div style={{
                transform: open ? "scale(0.85)" : "scale(0.85)",
                transformOrigin: "right center"
              }}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="32.4004" width="12" height="3.2" rx="1.6" fill="white" />
                  <rect x="10" y="22.4004" width="28" height="3.2" rx="1.6" fill="white" />
                  <rect x="26" y="12.4004" width="12" height="3.2" rx="1.6" fill="white" />
                </svg>
              </div>
            </button>
          </div>

          {open && (
            <div className="md:hidden flex flex-col flex-1 pointer-events-auto">
              {/* Links — left edge of text at 28.58px from card edge */}
              <div className="flex flex-col" style={{ gap: "25px", paddingTop: "39.54px", paddingLeft: "28.58px" }}>
                {[
                  { label: "Labs", href: "/labs/foundation" },
                  { label: "The System", href: "/the-system" },
                  { label: "About us", href: "#about" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "FAQ", href: "#faq" },
                ].map((item) => {
                  const expandedLinkStyle: React.CSSProperties = {
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "18px",
                    lineHeight: "25.2px",
                    color: "#FFF",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    textAlign: "left",
                    display: "block",
                    width: "100%",
                    textDecoration: "none",
                  };
                  const isAnchor = item.href.startsWith("#");
                  const isPageLink = item.href.startsWith("/");
                  if (isPageLink) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        style={expandedLinkStyle}
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  const homeHref = item.href === "#" ? "/" : `/${item.href}`;
                  return (
                    <Link
                      key={item.href}
                      href={homeHref}
                      onClick={() => {
                        beginNavScroll(1800);
                        setOpen(false);
                      }}
                      style={expandedLinkStyle}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Gap between FAQ and button: 40.69px */}
              <div style={{ height: "40.69px" }} />

              {/* Button — 28.96px left, 29.32px right, 29.62px bottom */}
              <div style={{ paddingLeft: "28.96px", paddingRight: "29.32px", paddingBottom: "29.62px" }}>
                <button
                  onClick={() => {
                    openContact();
                    setOpen(false);
                  }}
                  aria-label="Get in touch"
                  className="cta-btn"
                  style={{ width: "100%", position: "relative", overflow: "visible" }}
                >
                  <div className="cta-glow-bottom" />

                  {/* Top-left white vector highlight — exact Figma spec */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="128.12553"
                    height="22.30476"
                    viewBox="0 0 184 33"
                    fill="none"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      mixBlendMode: "plus-lighter",
                      filter: "blur(2px)",
                      pointerEvents: "none",
                      zIndex: 1,
                    }}
                  >
                    <g filter="url(#filter0_f_mobile_restored)" style={{ mixBlendMode: "plus-lighter" }}>
                      <path d="M143.778 1.00391H20.2911C17.7292 1.00391 15.6523 3.08075 15.6523 5.64266C15.6523 10.4133 25.9069 15.7626 30.4201 14.2169C57.5352 4.9303 113.303 1.51668 143.778 1.00391Z" fill="white" />
                    </g>
                    <defs>
                      <filter id="filter0_f_mobile_restored" x="-24.3477" y="-38.9961" width="208.126" height="93.4845" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="20" result="effect1_foregroundBlur" />
                      </filter>
                    </defs>
                  </svg>

                  <span className="cta-btn-text">Get in Touch</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

const ctaStyles = `
  @keyframes navbar-polar-spin {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to { transform: translate(-50%, -50%) rotate(360deg); }
  }
  @keyframes git-sweep-bottom {
    0%   { transform: translate(0%, 0%);    opacity: 0.85; }
    100% { transform: translate(-100%, 0%); opacity: 0; }
  }
  @keyframes git-sweep-top {
    0%   { transform: translate(0%, 0%);   opacity: 0.85; }
    100% { transform: translate(100%, 0%); opacity: 0; }
  }
  @keyframes glowPulse {
    0%   { opacity: 0.6; transform: translateX(-50%) scale(0.95); }
    100% { opacity: 1;   transform: translateX(-50%) scale(1.05); }
  }
  .cta-btn {
    position: relative;
    width: 93.805px;
    height: 32.151px;
    background: linear-gradient(90deg, #1240D6 0%, #3D6BFF 50%, #6B8FFF 100%);
    border-radius: 10px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: visible;
  }
  .navbar-polar {
    z-index: 1;
    opacity: 0.5;
    transition: opacity 0.3s ease;
  }
  .navbar-polar::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    width: 160%;
    height: 420%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      transparent 0deg,
      transparent 28deg,
      rgba(255,255,255,0.9) 42deg,
      rgba(122,155,255,0.95) 54deg,
      transparent 72deg,
      transparent 180deg,
      rgba(70,111,255,0.6) 214deg,
      rgba(187,201,248,0.85) 230deg,
      transparent 248deg,
      transparent 360deg
    );
    filter: blur(16px);
    opacity: 0.45;
    animation: navbar-polar-spin 9s linear infinite;
  }
  .navbar-polar::after {
    content: '';
    position: absolute;
    inset: 1px;
    border-radius: 9px;
    background:
      radial-gradient(circle at 18% 0%, rgba(255,255,255,0.18), transparent 26%),
      radial-gradient(circle at 82% 100%, rgba(70,111,255,0.14), transparent 30%);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.05);
  }
  .group\/navbar:hover .navbar-polar,
  .navbar-polar--active {
    opacity: 0.85;
  }
  .cta-btn::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 12px;
    background: linear-gradient(90deg, #1746EA, #557BFF, #BBC9F8);
    opacity: 0.35;
    filter: blur(2px);
    z-index: 0;
  }
  .cta-btn::after {
    content: '';
    position: absolute;
    inset: 1px;
    border-radius: 9px;
    border: 1px solid rgba(255,255,255,0.25);
    pointer-events: none;
    z-index: 3;
  }
  .cta-btn:hover {
    filter: brightness(1.12);
  }
  .cta-btn-text {
    position: relative;
    z-index: 4;
    color: #FFF;
    text-align: center;
    text-shadow: 0 0 20px #1746EA, 0 0 20px #042698;
    font-family: 'Poppins', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    text-transform: uppercase;
  }
  .cta-glow {
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 35px;
    pointer-events: none;
    z-index: 0;
  }
  .cta-sweep {
    position: absolute;
    inset: 0;
    border-radius: 10px;
    overflow: hidden;
    pointer-events: none;
    z-index: 2;
  }
  .cta-sweep span:nth-child(1) {
    position: absolute;
    width: 300%;
    height: 300%;
    bottom: -10px;
    right: -250%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(187,201,248,0.55), transparent 60%);
    filter: blur(2px);
    animation: git-sweep-bottom 3s linear infinite alternate;
    clip-path: inset(0);
  }
  .cta-sweep span:nth-child(2) {
    position: absolute;
    width: 300%;
    height: 300%;
    top: -10px;
    left: -250%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(187,201,248,0.55), transparent 60%);
    filter: blur(2px);
    animation: git-sweep-top 3s linear infinite alternate;
    clip-path: inset(0);
  }
`;
