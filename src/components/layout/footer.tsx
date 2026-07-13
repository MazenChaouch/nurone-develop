"use client";

import Link from "next/link";
import { useState } from "react";

const FacebookIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
  >
    <rect width="20" height="20" rx="4" fill="#fff" />
    <path
      d="M12.5 10.5H11V16H8.5V10.5H7V8.5H8.5V7.25C8.5 5.87 9.37 5 10.75 5H12.5V7H11.25C10.94 7 10.75 7.19 10.75 7.5V8.5H12.5L12.5 10.5Z"
      fill="#000"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
  >
    <rect width="20" height="20" rx="4" fill="#fff" />
    <rect
      x="5"
      y="5"
      width="10"
      height="10"
      rx="3"
      stroke="#000"
      strokeWidth="1.5"
    />
    <circle cx="10" cy="10" r="2.5" stroke="#000" strokeWidth="1.5" />
    <circle cx="14" cy="6" r="0.75" fill="#000" />
  </svg>
);

const TwitterIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
  >
    <rect width="20" height="20" rx="4" fill="#fff" />
    <path
      d="M4 4.5L8.8 10.3L4 16H5.2L9.3 11.1L12.6 16H16.5L11.4 9.9L16 4.5H14.8L10.9 9.1L7.9 4.5H4ZM6.2 5.4H7.4L14.3 15.1H13.1L6.2 5.4Z"
      fill="#000"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
  >
    <rect width="20" height="20" rx="4" fill="#fff" />
    <rect x="4" y="8" width="2.5" height="8" fill="#000" />
    <circle cx="5.25" cy="5.5" r="1.5" fill="#000" />
    <path
      d="M9 8H11.5V9.2C11.9 8.5 12.8 8 14 8C15.9 8 16.5 9.2 16.5 11V16H14V11.5C14 10.7 13.7 10 12.9 10C12.1 10 11.5 10.6 11.5 11.5V16H9V8Z"
      fill="#000"
    />
  </svg>
);

const ExternalArrow = () => (
  <svg
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={14}
  >
    <path
      d="M2 12L12 2M12 2H6M12 2V8"
      stroke="#fff"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const socials = [
  { name: "Facebook", icon: <FacebookIcon />, href: "#" },
  { name: "Instagram", icon: <InstagramIcon />, href: "#" },
  { name: "Twitter", icon: <TwitterIcon />, href: "#" },
  { name: "Linkedin", icon: <LinkedInIcon />, href: "#" },
];

const pages = [
  { label: "Home", href: "#" },
  { label: "About us", href: "#" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "FAQ", href: "#faq" },
];

const resources = [
  { label: "Integrations", href: "#" },
  { label: "Changelog", href: "#" },
  { label: "Career", href: "#" },
  { label: "Contact us", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      suppressHydrationWarning
      className="footer-root"
      style={{
        position: "relative",
        width: "100%",
        background: "#000",
        fontFamily: "DM Sans, sans-serif",
        color: "#fff",
      }}
    >
      <style>{`
        .footer-root {
          padding: 60px 80px 0;
        }
        .footer-links-wrapper {
          display: flex;
          gap: 80px;
          align-items: flex-start;
          flex-wrap: wrap;
        }
        .footer-bottom-bar {
          border-top: 1px solid rgba(246,246,246,0.1);
          padding: 18px 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .social-arrow-container {
          margin-left: auto;
          padding-left: 60px;
          opacity: 0.7;
          display: flex;
          align-items: center;
        }
        @media (max-width: 900px) {
          .footer-links-wrapper {
            gap: 40px;
          }
          .social-arrow-container {
            padding-left: 20px;
          }
        }
        @media (max-width: 768px) {
          .footer-root {
            padding: 60px 20px 0;
          }
          .footer-links-wrapper {
            gap: 20px;
            justify-content: space-between;
            width: 100%;
          }
          .social-arrow-container {
            padding-left: 10px;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
            padding: 24px 0 32px;
          }
        }
        @media (max-width: 600px) {
          .footer-links-wrapper {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 10px;
          }
          .social-arrow-container {
            padding-left: 8px;
          }
        }
      `}</style>
      {/* Top seam fade */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "80px",
          background:
            "linear-gradient(to bottom, #000000 0%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 12,
        }}
      />
      {/* TOP */}
      <div
        className="footer-content-container"
        style={{
          border: "1px solid rgba(10, 26, 79, 0.4)", // Dark navy blue border
          borderRadius: "24px",
          padding: "40px",
          background: "rgba(0, 0, 0, 0.3)",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            paddingBottom: "52px",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          {/* Newsletter */}
          <div
            style={{
              flex: "0 0 355px",
              maxWidth: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 0,
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 500,
                lineHeight: "32px",
                color: "#fff",
                marginBottom: "14px",
              }}
            >
              Join Our Newsletter
            </h3>

            {/* Input row */}
            <div
              style={{
                position: "relative",
                height: "48.8px",
                width: "100%",
                marginBottom: "12px",
              }}
            >
              {/* frosted bg */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(88,88,88,0.18)",
                  backdropFilter: "blur(25px)",
                  WebkitBackdropFilter: "blur(25px)",
                  borderRadius: "15px",
                  border: "2px solid rgba(216,216,223,0.08)",
                }}
              />
              <input
                type="email"
                placeholder="Enter Your mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "0 60px 0 20px",
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#fff",
                  width: "100%",
                  borderRadius: "15px",
                }}
              />
              <button
                aria-label="Subscribe"
                style={{
                  position: "absolute",
                  right: "3px",
                  top: "3px",
                  bottom: "3px",
                  width: "46px",
                  background: "rgba(216,216,223,0.08)",
                  border: "none",
                  borderRadius: "13px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="#fff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: "27px",
                color: "rgba(255,255,255,0.4)",
                maxWidth: "355px",
              }}
            >
              * Will send you weekly updates for your better business management.
            </p>
          </div>

          {/* Nav + Social */}
          <div className="footer-links-wrapper">
            {/* Pages */}
            <div>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "26px",
                  color: "#fff",
                  marginBottom: "22px",
                }}
              >
                Pages
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                }}
              >
                {pages.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: "22px",
                        color: "rgba(255,255,255,0.8)",
                        textDecoration: "none",
                        display: "block",
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "26px",
                  color: "#fff",
                  marginBottom: "22px",
                }}
              >
                Resources
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                }}
              >
                {resources.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: "22px",
                        color: "rgba(255,255,255,0.8)",
                        textDecoration: "none",
                        display: "block",
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <p
                style={{
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: "26px",
                  color: "#fff",
                  marginBottom: "22px",
                }}
              >
                Social
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                {socials.map((s) => (
                  <li key={s.name}>
                    <Link
                      href={s.href}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        textDecoration: "none",
                        color: "#fff",
                        fontSize: "16px",
                        fontWeight: 400,
                        lineHeight: "27px",
                      }}
                    >
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {s.icon}
                      </span>
                      <span style={{ flex: 1 }}>{s.name}</span>
                      <span className="social-arrow-container">
                        <ExternalArrow />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom-bar">
        <span
          style={{
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "22px",
            color: "rgba(255,255,255,0.68)",
          }}
        >
          © Copyright 2026 Nurone All Rights Reserved
        </span>
        <span
          style={{
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "22px",
            color: "rgba(255,255,255,0.68)",
            textAlign: "right",
          }}
        >
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
            Terms &amp; Conditions
          </Link>
          {" | "}
          <Link href="#" style={{ color: "inherit", textDecoration: "none" }}>
            Privacy Policy
          </Link>
        </span>
      </div>
    </footer>
  );
}
