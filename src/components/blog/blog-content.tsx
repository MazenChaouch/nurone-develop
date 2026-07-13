"use client";

import { useRef, useState, useEffect, useId } from "react";
import Link from "next/link";
import { GlassCard } from "react-glass-ui";
import {
  CATEGORIES,
  PLACEHOLDERS,
  type Category,
  type Post,
} from "@/lib/blog-data";

/* ─── Constants ──────────────────────────────────────────────────────────── */

const POSTS_PER_PAGE = 8;
const TOTAL_PAGES = 10;

/* ─── Sub-components ────────────────────────────────────────────────────── */
function Placeholder({ index, imageUrl }: { index: number; imageUrl?: string }) {
  const p = PLACEHOLDERS[index % PLACEHOLDERS.length];
  return (
    <div
      style={{
        width: "526px",
        height: "350.53px",
        marginTop: "0",
        borderRadius: "12px 12px 0 0",
        background: imageUrl ? "#000000" : p.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scrollbarWidth: "none",
        position: "relative",
        flexShrink: 0,
        opacity: 1,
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
        <span style={p.labelStyle as React.CSSProperties}>{p.label}</span>
      )}
    </div>
  );
}

function CategoryTag({ cat }: { cat: string }) {
  const id = useId();
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        border: "none",
      }}
    >
      <GlassCard
        id={id}
        borderRadius={50}
        backgroundColor="#6185FF"
        backgroundOpacity={0.2}
        blur={10}
        distortion={0}
        chromaticAberration={0}
        borderOpacity={0.9}
        borderColor="rgba(255,255,255,0.10)"
        borderSize={1}
        innerLightColor="rgba(255,255,255,0.25)"
        innerLightOpacity={0.5}
        innerLightBlur={8}
        innerLightSpread={1}
        saturation={110}
        padding="5px 14px"
      >
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: "19.6px",
            letterSpacing: "0",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {cat}
        </span>
      </GlassCard>
    </div>
  );
}

function BlogCard({ post }: { post: Post }) {
  const id = useId();
  return (
    <GlassCard
      id={id}
      width={526}
      height={603}
      borderRadius={12}
      backgroundColor="#0A0A18"
      backgroundOpacity={0}
      blur={14}
      distortion={0}
      chromaticAberration={0}
      borderColor="rgba(255,255,255,0.10)"
      borderOpacity={0.9}
      borderSize={1}
      innerLightColor="rgba(85,123,255,0.18)"
      innerLightOpacity={0.6}
      innerLightBlur={0}
      innerLightSpread={0}
      flexibility={0}
      saturation={100}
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
              textAlign: "left",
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
              textAlign: "left",
              lineHeight: "28.8px",
              color: "#DFDFDFCC",
              margin: 0,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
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
  );
}

function BlogArrowLeft() {
  return (
    <svg
      width="9"
      height="15"
      viewBox="0 0 9 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.57227 1.87335e-07L8.57226 15H6.42941V12.8571H4.28655V10.7143H2.14369L2.14369 8.57143H0.000836304V6.42857H2.14369V4.28571H4.28655L4.28655 2.14286L6.42941 2.14286V0L8.57227 1.87335e-07Z"
        fill="white"
      />
    </svg>
  );
}

function BlogArrowRight() {
  return (
    <svg
      width="9"
      height="15"
      viewBox="0 0 9 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: "scaleX(-1)" }}
    >
      <path
        d="M8.57227 1.87335e-07L8.57226 15H6.42941V12.8571H4.28655V10.7143H2.14369L2.14369 8.57143H0.000836304V6.42857H2.14369V4.28571H4.28655L4.28655 2.14286L6.42941 2.14286V0L8.57227 1.87335e-07Z"
        fill="white"
      />
    </svg>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export function BlogContent({ posts }: { posts: Post[] }) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [page, setPage] = useState(1);
  const catScrollRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(1200);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = windowWidth < 768;
  const cardScale = isMobile ? Math.min(1, (windowWidth - 32) / 526) : 1;

  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const pageCount = Math.max(
    TOTAL_PAGES,
    Math.ceil(filtered.length / POSTS_PER_PAGE),
  );
  const visible = filtered.slice(0, POSTS_PER_PAGE);

  function scrollCats(dir: number) {
    catScrollRef.current?.scrollBy({ left: dir * 160, behavior: "smooth" });
  }

  function buildPaginationItems(): (number | "...")[] {
    const items: (number | "...")[] = [];
    if (pageCount <= 7) {
      for (let i = 1; i <= pageCount; i++) items.push(i);
    } else {
      items.push(1);
      if (page > 3) items.push("...");
      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(pageCount - 1, page + 1);
        i++
      ) {
        items.push(i);
      }
      if (page < pageCount - 2) items.push("...");
      items.push(pageCount);
    }
    return items;
  }

  return (
    <section
      style={{
        width: "100%",
        background: "transparent",
        padding: "0 0 80px",
      }}
    >
      {/*
        ── Header row ──
        • width: 1312px, height: 105px — exact Figma spec
        • margin: "0 auto" — centers the wrapper on the page
        • gap: 500px — 500px horizontal space between the two elements
        • marginBottom: 60px — 60px above the card grid
      */}
      <div
        style={{
          position: "relative",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100vw - 128px)",
          maxWidth: "1312px",
          boxSizing: "border-box",
          height: "105px",
          margin: "0 auto",
          marginBottom: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "400px",
          zIndex: 1,
        }}
      >
        {/* LEFT — "Latest Content" */}
        <h2
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 500,
            fontSize: "clamp(24px, 5vw, 48px)",
            lineHeight: "1.15",
            letterSpacing: "-1.44px",
            color: "#FFFFFF",
            margin: 0,
            flexShrink: 0,
          }}
        >
          Latest Content
        </h2>

        {/* RIGHT — Category selector */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}
        >
          <button
            aria-label="Scroll categories left"
            onClick={() => scrollCats(-1)}
            style={{
              background: "none",
              border: "none",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              opacity: 0.65,
            }}
          >
            <BlogArrowLeft />
          </button>

          <div
            ref={catScrollRef}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              overflowX: "auto",
              scrollbarWidth: "none",
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setPage(1);
                  }}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "50px",
                    border: isActive
                      ? "1px solid transparent"
                      : "1px solid rgba(255,255,255,0.12)",
                    background: isActive
                      ? "rgba(0, 25, 112, 0.2)"
                      : "transparent",
                    boxShadow: isActive ? "inset 0px -3px 4px #1746EA" : "none",
                    color: "#FFFFFF",
                    fontFamily: "DM Sans, sans-serif",
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "20px",
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    opacity: isActive ? 1 : 0.55,
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            aria-label="Scroll categories right"
            onClick={() => scrollCats(1)}
            style={{
              background: "none",
              border: "none",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              opacity: 0.65,
            }}
          >
            <BlogArrowRight />
          </button>
        </div>
      </div>

      {/* ── 2-column grid ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 526px)",
          gap: "24px",
          justifyContent: "center",
        }}
      >
        {visible.map((post, index) => (
          <div
            key={post.id ?? index}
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
              <Link
                href={`/blog/${post.id}`}
                style={{ textDecoration: "none", display: "block" }}
              >
                <BlogCard post={post} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ── Pagination ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          marginTop: "24px",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={pageBtnStyle(false, page === 1)}
        >
          Prev
        </button>

        {buildPaginationItems().map((item, idx) =>
          item === "..." ? (
            <span
              key={`ellipsis-${idx}`}
              style={{
                padding: "0 6px",
                color: "rgba(255,255,255,0.35)",
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
              }}
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => setPage(item as number)}
              style={pageBtnStyle(item === page, false)}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          disabled={page === pageCount}
          style={pageBtnStyle(false, page === pageCount)}
        >
          Next
        </button>
      </div>
    </section>
  );
}

function pageBtnStyle(active: boolean, disabled: boolean): React.CSSProperties {
  return {
    padding: "8px 16px",
    minWidth: "38px",
    borderRadius: "50px",
    border: active
      ? "1px solid transparent"
      : "1px solid rgba(255,255,255,0.12)",
    background: active ? "rgba(0, 25, 112, 0.2)" : "transparent",
    boxShadow: active ? "inset 0px -3px 4px #1746EA" : "none",
    color: "#FFFFFF",
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 500,
    fontSize: "14px",
    lineHeight: "20px",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.2s ease",
    opacity: disabled ? 0.35 : active ? 1 : 0.55,
  };
}
