"use client";

import { useState, useEffect, useId } from "react";
import Link from "next/link";
import { GlassCard } from "react-glass-ui";
import { PLACEHOLDERS, type Post } from "@/lib/blog-data";

/* ─── Thumbnail ──────────────────────────────────────────────────────────── */
function Placeholder({ index, imageUrl }: { index: number; imageUrl?: string }) {
  const p = PLACEHOLDERS[index % PLACEHOLDERS.length];
  return (
    <div
      style={{
        width: "526px",
        height: "350.53px",
        marginTop: "17.99px",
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
        <>
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
            backgroundSize: "200px 200px",
            opacity: 0.4,
          }}
        />
        <span style={p.labelStyle as React.CSSProperties}>{p.label}</span>
        </>
      )}
    </div>
  );
}

/* ─── Category tag ───────────────────────────────────────────────────────── */
function CategoryTag({ cat }: { cat: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignSelf: "flex-start",
        borderRadius: "50px",
        background: "rgba(97,133,255,0.2)",
        border: "1px solid rgba(97,133,255,0.25)",
        padding: "5px 14px",
      }}
    >
      <span
        style={{
          fontFamily: "DM Sans, sans-serif",
          fontWeight: 500,
          fontSize: "14px",
          lineHeight: "19.6px",
          color: "#FFFFFF",
          whiteSpace: "nowrap",
        }}
      >
        {cat}
      </span>
    </div>
  );
}

/* ─── Mini BlogCard (same as in blog-content, reused here) ──────────────── */
function BlogCard({ post }: { post: Post }) {
  const id = useId();
  return (
    <Link
      href={`/blog/${post.id}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <GlassCard
        id={id}
        width={526}
        height={603}
        borderRadius={12}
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
        flexibility={3}
        onHoverScale={1.008}
        saturation={105}
        padding="0"
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "526px",
            height: "603px",
            overflow: "hidden",
            borderRadius: "12px",
          }}
        >
          <Placeholder index={post.thumb} imageUrl={post.imageUrl} />

          <div
            style={{
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              flex: 1,
            }}
          >
            <CategoryTag cat={post.category} />

            <h3
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 500,
                fontSize: "22px",
                lineHeight: "30.8px",
                letterSpacing: "-0.88px",
                color: "#FFFFFF",
                margin: 0,
              }}
            >
              {post.title}
            </h3>

            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 500,
                fontSize: "18px",
                lineHeight: "28.8px",
                color: "#DFDFDFCC",
                margin: 0,
              }}
            >
              {post.desc}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "auto",
                paddingTop: "8px",
              }}
            >
              <span
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.38)",
                }}
              >
                Published:{" "}
                <strong
                  style={{ color: "rgba(255,255,255,0.55)", fontWeight: 600 }}
                >
                  {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "Recently"}
                </strong>
              </span>
              <span
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.38)",
                }}
              >
                <strong
                  style={{ color: "rgba(255,255,255,0.55)", fontWeight: 600 }}
                >
                  {post.readTime}
                </strong>{" "}
                read
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}

/* ─── UpNext section: 1092 × 722 ────────────────────────────────────────── */
export function BlogUpNext({ posts }: { posts: [Post, Post] }) {
  const [windowWidth, setWindowWidth] = useState(1200);
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const isMobile = windowWidth < 768;
  const cardScale = isMobile ? Math.min(1, (windowWidth - 32) / 526) : 1;

  return (
    <section
      style={{
        width: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "80px 40px",
      }}
    >
      <div
        style={{
          width: "min(1092px, 100%)",
          height: isMobile ? "auto" : "722px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Section heading */}
        <h2
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 500,
            fontSize: "clamp(24px, 4vw, 42px)",
            lineHeight: "1.2",
            letterSpacing: "-1.2px",
            color: "#FFFFFF",
            margin: 0,
          }}
        >
          Up Next
        </h2>

        {/* 1-row × 2-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 526px)",
            gap: "24px",
            justifyContent: "center",
            flex: 1,
          }}
        >
          {posts.map((post, i) => (
            <div
              key={`${post.id ?? "next"}-${i}`}
              style={{
                width: isMobile ? `${526 * cardScale}px` : "526px",
                height: isMobile ? `${603 * cardScale}px` : "603px",
                position: "relative",
                overflow: "hidden",
                margin: isMobile ? "0 auto" : "0",
              }}
            >
              <div
                style={{
                  position: isMobile ? "absolute" : "static",
                  top: 0,
                  left: 0,
                  transform: isMobile ? `scale(${cardScale})` : "none",
                  transformOrigin: "top left",
                }}
              >
                <BlogCard post={post} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
