"use client";

import { useState } from "react";

export function BlogSubscribeForm() {
  const [email, setEmail] = useState("");

  return (
    <>
      <style>{`
        @keyframes spinBorder {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .subscribe-arrow-wrapper {
          position: relative;
          width: 38px;
          height: 36px;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.12);
          cursor: pointer;
          flex-shrink: 0;
        }
        .subscribe-arrow-spinner {
          position: absolute;
          width: 180%;
          height: 180%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 30deg,
            #1746ea 45deg,
            transparent 60deg,
            transparent 210deg,
            #1746ea 225deg,
            transparent 240deg,
            transparent 360deg
          );
          filter: blur(2px);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .subscribe-arrow-wrapper:hover .subscribe-arrow-spinner {
          opacity: 1;
          animation: spinBorder 2s linear infinite;
        }
        .subscribe-arrow-btn {
          position: relative;
          z-index: 2;
          width: 36px;
          height: 34px;
          border-radius: 7px;
          border: none;
          background: #0f0f12;
          box-shadow: inset 0px -2px 7.6px 1px rgba(23,70,234,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
        }
      `}</style>
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "355px",
          height: "50px",
          borderRadius: "14px",
          outline: "1px solid rgba(255,255,255,0.25)",
          outlineStyle: "outset",
          /* transparent box, corner-only white border */
          background: "linear-gradient(transparent, transparent) padding-box, ",
          boxShadow: "inset 0px -2px 7.6px 1px rgba(23,70,234,0.4)",
          border: "1px solid transparent",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          padding: "0 8px 0 24px",
          gap: "12px",
        }}
      >
        <input
          type="email"
          placeholder="Subscribe to our newsletter"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "100%",
            letterSpacing: "0",
            color: "#FFFFFF",
            minWidth: 0,
          }}
        />
        <div className="subscribe-arrow-wrapper" aria-label="Subscribe">
          <div className="subscribe-arrow-spinner" />
          <button
            className="subscribe-arrow-btn"
            type="button"
            aria-label="Subscribe"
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
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
