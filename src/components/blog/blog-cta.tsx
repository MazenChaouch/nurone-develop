import { BlogCTAButton } from "./blog-cta-button";

export function BlogCTA() {
  return (
    <section
      style={{
        width: "100%",
        background: "#000000",
        position: "relative",
        overflow: "hidden",
        padding: "100px 0",
      }}
    >
      {/* ── Aurora glow ── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(85,123,255,0.22) 0%, rgba(64,107,254,0.10) 40%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "48px",
          flexWrap: "wrap",
        }}
      >
        {/* ── Left: headline ── */}
        <div style={{ flex: "0 0 auto", maxWidth: "460px" }}>
          <p
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: "115%",
              color: "#FFFFFF",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            Unleash your ideas.
            <br />
            Rebuild your MVP.
          </p>
        </div>

        {/* ── Right: sub-copy + button ── */}
        <div
          style={{
            flex: "1 1 260px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
          }}
        >
          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 400,
              fontSize: "15px",
              lineHeight: "170%",
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              maxWidth: "340px",
            }}
          >
            Book a call for free today and let&apos;s have a conversation about
            turning your vision into a product people love.
          </p>

          <BlogCTAButton />
        </div>
      </div>
    </section>
  );
}
