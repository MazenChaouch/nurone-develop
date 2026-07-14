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

    const baseButtonClass = mobile
      ? "nav-link-mobile"
      : "nav-link-desktop";

    if (isPageLink) {
      return (
        <Link
          href={item.href}
          onClick={onNavigate}
          className={baseButtonClass}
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
          className={baseButtonClass}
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
        className={baseButtonClass}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-30 flex justify-center pt-8 overflow-hidden ${isMobile && open ? "px-0" : "px-4"}`}>
      <style>{glassNavStyles}</style>
      <nav
        className={cn(
          "glass-nav group/navbar relative overflow-hidden transition-all duration-300 ease-out",
          open && isMobile ? "w-[343px]" : "w-full",
        )}
        style={{
          width: isMobile && open ? "343px" : undefined,
          maxWidth: open && isMobile ? "343px" : (isMobile ? "343px" : "1090px"),
          height: open ? (isMobile ? "430px" : "450px") : (isMobile ? "63px" : "60px"),
        }}
      >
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

            <ul className="hidden md:flex items-center gap-[6px] pointer-events-auto">
              {mainNav.map((item) => (
                <li key={item.href}>{renderNavItem(item)}</li>
              ))}
            </ul>

            <div className="hidden md:flex items-center pointer-events-auto">
              <button
                onClick={openContact}
                aria-label="Get in touch"
                className="cta-btn-glass"
              >
                <span className="cta-btn-glass-text">Get in Touch</span>
              </button>
            </div>

            <button
              className="md:hidden p-0 flex items-center justify-center pointer-events-auto"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div style={{
                transform: "scale(0.85)",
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
              {/* Links */}
              <div className="flex flex-col" style={{ gap: "25px", paddingTop: "39.54px", paddingLeft: "28.58px" }}>
                {[
                  { label: "Labs", href: "/labs/foundation" },
                  { label: "The System", href: "/the-system" },
                  { label: "About us", href: "#about" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "FAQ", href: "#faq" },
                ].map((item) => {
                  const isPageLink = item.href.startsWith("/");
                  if (isPageLink) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="nav-link-mobile"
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
                      className="nav-link-mobile"
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Gap between FAQ and button */}
              <div style={{ height: "40.69px" }} />

              {/* CTA Button */}
              <div style={{ paddingLeft: "28.96px", paddingRight: "29.32px", paddingBottom: "29.62px" }}>
                <button
                  onClick={() => {
                    openContact();
                    setOpen(false);
                  }}
                  aria-label="Get in touch"
                  className="cta-btn-glass"
                  style={{ width: "100%" }}
                >
                  <span className="cta-btn-glass-text">Get in Touch</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

const glassNavStyles = `
  /* ═══════════════════════════════════════════════════════════════════════════
     GLASS NAVBAR — Clean frosted-glass with pixelated button effects
  ═══════════════════════════════════════════════════════════════════════════ */

  /* ─── Pixel dissolve keyframes ─── */
  @keyframes pixel-noise {
    0%   { background-position: 0% 0%; }
    25%  { background-position: 100% 0%; }
    50%  { background-position: 100% 100%; }
    75%  { background-position: 0% 100%; }
    100% { background-position: 0% 0%; }
  }

  @keyframes pixel-glitch {
    0%, 100% { clip-path: inset(0 0 0 0); }
    10%  { clip-path: inset(8% 0 85% 0); }
    20%  { clip-path: inset(65% 0 5% 0); }
    30%  { clip-path: inset(40% 0 42% 0); }
    40%  { clip-path: inset(0 0 0 0); }
  }

  @keyframes pixel-shimmer {
    0%   { mask-position: -200% 0; -webkit-mask-position: -200% 0; }
    100% { mask-position: 200% 0; -webkit-mask-position: 200% 0; }
  }

  /* ─── Glass Nav Container ─── */
  .glass-nav {
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(24px) saturate(1.4);
    -webkit-backdrop-filter: blur(24px) saturate(1.4);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.04) inset,
      0 1px 0 0 rgba(255, 255, 255, 0.06) inset,
      0 4px 24px rgba(0, 0, 0, 0.3);
  }

  .glass-nav::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.04) 0%,
      rgba(255, 255, 255, 0.00) 100%
    );
    pointer-events: none;
    z-index: 0;
  }

  /* ─── Desktop Nav Links — sleek with pixel hover ─── */
  .nav-link-desktop {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    letter-spacing: 0.02em;
    color: rgba(255, 255, 255, 0.55);
    background: none;
    border: none;
    cursor: pointer;
    white-space: nowrap;
    padding: 0 14px;
    height: 34px;
    border-radius: 8px;
    transition: color 0.2s ease, background 0.2s ease;
    overflow: hidden;
    image-rendering: auto;
  }

  .nav-link-desktop::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 8px;
    opacity: 0;
    background:
      repeating-conic-gradient(
        rgba(255, 255, 255, 0.06) 0% 25%,
        transparent 0% 50%
      ) 0 0 / 4px 4px;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 0;
  }

  /* Pixel overlay on hover */
  .nav-link-desktop::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 8px;
    opacity: 0;
    background-image:
      linear-gradient(
        90deg,
        transparent 0%,
        rgba(255, 255, 255, 0.08) 45%,
        rgba(255, 255, 255, 0.12) 50%,
        rgba(255, 255, 255, 0.08) 55%,
        transparent 100%
      );
    background-size: 200% 100%;
    mask-image: repeating-conic-gradient(#000 0% 25%, transparent 0% 50%) 0 0 / 3px 3px;
    -webkit-mask-image: repeating-conic-gradient(#000 0% 25%, transparent 0% 50%) 0 0 / 3px 3px;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;
  }

  .nav-link-desktop:hover {
    color: rgba(255, 255, 255, 0.95);
    background: rgba(255, 255, 255, 0.04);
  }

  .nav-link-desktop:hover::before {
    opacity: 1;
    animation: pixel-noise 2s steps(4) infinite;
  }

  .nav-link-desktop:hover::after {
    opacity: 1;
    animation: pixel-shimmer 1.8s linear infinite;
  }

  /* Active indicator — thin pixel bar */
  .nav-link-desktop:active {
    transform: scale(0.97);
  }

  /* ─── Mobile Nav Links ─── */
  .nav-link-mobile {
    font-family: 'Poppins', sans-serif;
    font-weight: 400;
    font-size: 18px;
    line-height: 25.2px;
    color: rgba(255, 255, 255, 0.7);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    text-align: left;
    display: block;
    width: 100%;
    text-decoration: none;
    position: relative;
    transition: color 0.2s ease;
  }

  .nav-link-mobile:hover {
    color: #FFF;
  }

  /* ─── CTA Button — Glass pill with pixel texture ─── */
  .cta-btn-glass {
    position: relative;
    height: 34px;
    padding: 0 20px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: all 0.25s ease;
  }

  .cta-btn-glass::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 10px;
    opacity: 0;
    background:
      repeating-conic-gradient(
        rgba(85, 123, 255, 0.12) 0% 25%,
        transparent 0% 50%
      ) 0 0 / 3px 3px;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }

  .cta-btn-glass::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    border-radius: 10px 10px 0 0;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.08) 0%,
      rgba(255, 255, 255, 0.00) 100%
    );
    pointer-events: none;
  }

  .cta-btn-glass:hover {
    border-color: rgba(85, 123, 255, 0.3);
    background: rgba(85, 123, 255, 0.08);
    box-shadow:
      0 0 20px rgba(85, 123, 255, 0.12),
      0 0 0 1px rgba(85, 123, 255, 0.1) inset;
  }

  .cta-btn-glass:hover::before {
    opacity: 1;
    animation: pixel-noise 1.5s steps(4) infinite;
  }

  .cta-btn-glass:active {
    transform: scale(0.97);
  }

  .cta-btn-glass-text {
    position: relative;
    z-index: 4;
    color: rgba(255, 255, 255, 0.85);
    font-family: 'Poppins', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    transition: color 0.2s ease;
  }

  .cta-btn-glass:hover .cta-btn-glass-text {
    color: #FFF;
  }
`;
