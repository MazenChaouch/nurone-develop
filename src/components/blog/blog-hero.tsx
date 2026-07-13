"use client";

import { motion } from "framer-motion";
import { BlogSubscribeForm } from "@/components/blog/blog-subscribe-form";
import { BlogContent } from "@/components/blog/blog-content";

import { PLACEHOLDERS, type Post } from "@/lib/blog-data";

export function BlogHero({ posts }: { posts: Post[] }) {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        background: "#000000",
        overflow: "hidden",
        paddingTop: "0",
        paddingBottom: "80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* ── Pulsing top horizon glow — matches landing hero ── */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
        style={{
          position: "absolute",
          top: "-40px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(85,123,255,0.45) 0%, rgba(64,107,254,0.18) 45%, transparent 72%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      {/* Inner hot-spot core */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{
          duration: 2.4,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 0.4,
        }}
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "340px",
          height: "160px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(180,200,255,0.35) 0%, rgba(85,123,255,0.18) 50%, transparent 78%)",
          filter: "blur(12px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      {/* Sky lights texture — matches landing hero */}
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
          height: "auto",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.75,
          mixBlendMode: "screen",
          objectFit: "cover",
        }}
      />
      {/* ── Left glow (full width, background) ── */}
      <img
        src="/svgs/Group%2039468.png"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          top: "-120px",
          left: 0,
          width: "1445px",
          height: "1682px",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 1,
          objectFit: "cover",
        }}
      />
      {/* ── Right glow ── */}
      <img
        src="/svgs/Group%2039469.png"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          top: "-120px",
          right: 0,
          width: "741px",
          height: "1443px",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1100px",
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: "calc(114.77px + var(--navbar-height, 0px))",
        }}
      >
        {/* Title + subtitle grouped — small gap between them */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            width: "100%",
          }}
        >
          <h1
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(32px, 7vw, 70px)",
              lineHeight: "119%",
              letterSpacing: "0%",
              color: "#FFFFFF",
              margin: 0,
              textAlign: "center",
            }}
          >
            Our Blog &amp; Insights
          </h1>

          <p
            className="max-w-85 md:max-w-262.5"
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(14px, 2vw, 18px)",
              lineHeight: "140%",
              letterSpacing: "0",
              textAlign: "center",
              color: "#FFFFFF",
              width: "100%",
              margin: 0,
            }}
          >
            NURONE is an AI-augmented operating team of elite engineers,
            product architects and growth hackers.{" "}
            <span className="hidden md:inline">
              <br />
            </span>
            We help ambitious founders turn ideas, broken MVPs, and existing
            businesses into scalable products, automated systems, and revenue
            growth engines built to dominate their market.
          </p>
        </div>

        {/* 71px gap before subscribe form */}
        <div
          style={{
            marginTop: "20px",
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <BlogSubscribeForm />
        </div>
        {/* Place BlogContent immediately after subscribe form; keep 82px gap
            between the bottom of the subscribe area and the top of the
            Category selector inside `BlogContent`. */}
        <div style={{ width: "100%", marginTop: "82px" }}>
          <BlogContent posts={posts} />
        </div>
      </div>
    </section>
  );
}
