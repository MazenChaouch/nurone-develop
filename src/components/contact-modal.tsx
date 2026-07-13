"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useContact } from "@/context/contact-context";
import { useState, useCallback } from "react";
import { GlassCard } from "@developer-hub/liquid-glass";

/* ─── types ─────────────────────────────────────────── */
type ServiceKey = "mvp" | "rebuild" | "backend" | "ux";

/* ─── OPTION BUTTON ──────────────────────────────────── */
function OptionButton({
  label,
  selected,
  onClick,
  showCheckbox = false,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  showCheckbox?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="group w-full text-left transition-all duration-200 cursor-pointer"
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "8px",
        paddingTop: "6px",
        paddingBottom: "6px",
        paddingLeft: "12px",
        paddingRight: "12px",
        height: "57px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: selected ? "#557BFF10" : "rgba(255,255,255,0.04)",
        border: `1px solid ${selected ? "rgba(85,123,255,0.22)" : "rgba(255,255,255,0.09)"}`,
        boxShadow: "none",
      }}
    >
      {/* Liquid glass background for the option */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "8px",
          overflow: "hidden",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <GlassCard cornerRadius={8} displacementScale={200} blurAmount={8}>
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "rgba(255,255,255,0.02)",
            }}
          />
        </GlassCard>
      </div>

      {/* glow removed per request */}
      {showCheckbox &&
        (selected ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/svgs/CTA_CheckBox.svg"
            alt=""
            aria-hidden
            style={{ width: "22px", height: "22px", flexShrink: 0 }}
          />
        ) : (
          <span
            aria-hidden
            style={{
              display: "inline-block",
              width: "22px",
              height: "22px",
              flexShrink: 0,
              borderRadius: "4px",
              border: "1.5px solid rgba(255,255,255,0.85)",
              background: "transparent",
            }}
          />
        ))}
      <span
        style={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "20px",
          fontWeight: 400,
          letterSpacing: "0%",
          lineHeight: "140%",
          color: selected ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.72)",
          position: "relative",
          zIndex: 2,
        }}
      >
        {label}
      </span>
    </button>
  );
}

const SERVICES: { key: ServiceKey; label: string }[] = [
  { key: "mvp", label: "Build an MVP from scratch" },
  { key: "rebuild", label: "Rebuild a vibe-coded / no-code product" },
  { key: "backend", label: "Backend & infrastructure" },
  { key: "ux", label: "UX/UI redesign (product or dashboard)" },
];

/* accent heading helper — matches "That's where we come in" in why-us */
function AccentHeading({
  before,
  accent,
  fontSize = "34px",
}: {
  before: string;
  accent: string;
  fontSize?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0 8px",
        lineHeight: "1.2",
      }}
    >
      <span
        className="whyus-gradient-left"
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 400,
          fontSize,
          lineHeight: "1.2",
        }}
      >
        {before}
      </span>
      <span
        className="whyus-gradient-right"
        style={{
          fontFamily: '"MGN Humble", Georgia, serif',
          fontWeight: 400,
          fontSize,
          lineHeight: "1.2",
        }}
      >
        {accent}
      </span>
    </div>
  );
}

/* ─────────────────── QUESTION STEP ───────────────────── */
function Step2({
  selected,
  toggle,
  onNext,
}: {
  selected: Set<ServiceKey>;
  toggle: (k: ServiceKey) => void;
  onNext: () => void;
}) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div className="mb-2">
        <AccentHeading
          before="What do you want help with "
          accent="right now?"
          fontSize="28px"
        />
      </div>

      {/* options list */}
      <div style={{ position: "relative" }}>
        {/* Glass background behind the options group (no glow) */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: "-6px -12px",
            zIndex: -1,
            borderRadius: "24px",
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <GlassCard cornerRadius={24} displacementScale={250} blurAmount={10}>
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "rgba(255,255,255,0.03)",
              }}
            />
          </GlassCard>
        </div>

        <div
          className="flex flex-col gap-3"
          style={{ position: "relative", zIndex: 0 }}
        >
          {SERVICES.map(({ key, label }) => (
            <OptionButton
              key={key}
              label={label}
              selected={selected.has(key)}
              onClick={() => toggle(key)}
              showCheckbox
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end mt-3">
        <button
          onClick={onNext}
          disabled={selected.size === 0}
          aria-label="Next step"
          className="transition-all duration-200"
          style={{
            opacity: selected.size === 0 ? 0.35 : 1,
            cursor: selected.size === 0 ? "not-allowed" : "pointer",
            filter: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/svgs/CTA Next Button .svg"
            alt="Next"
            style={{ height: "44px" }}
          />
        </button>
      </div>
    </motion.div>
  );
}

/* ─────────────────── DONE ──────────────────────────── */
function DoneStep({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      key="done"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center gap-6 py-8 text-center"
      style={{ minHeight: "280px" }}
    >
      <div className="flex flex-col items-center gap-3">
        {/* "That's it!" heading — exact Poppins 500 specs */}
        <h2
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 500,
            fontSize: "32px",
            lineHeight: "33.6px",
            letterSpacing: "-0.28px",
            textAlign: "center",
            background:
              "linear-gradient(96.64deg, #D5DBE6 51.66%, #557BFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: 0,
          }}
        >
          That&apos;s{" "}
          <span
            style={{
              fontFamily: '"MGN Humble", Georgia, serif',

              background: "linear-gradient(90deg, #7F9CFF 0%, #557BFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            it!
          </span>
        </h2>
        <p
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "140%",
            letterSpacing: "0%",
            color: "rgba(255,255,255,0.70)",
            textAlign: "center",
            maxWidth: "380px",
          }}
        >
          We&apos;ll review your answers and prepare the right next step. If
          it&apos;s a good fit, let&apos;s talk directly.
        </p>
      </div>

      <button
        onClick={onClose}
        aria-label="Continue on WhatsApp"
        className="transition-opacity duration-200 hover:opacity-85 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svgs/Continue On whatsapp Button .svg"
          alt="Continue on WhatsApp"
          style={{ height: "52px" }}
        />
      </button>
    </motion.div>
  );
}

/* ─────────────────── MAIN MODAL ─────────────────────── */
export function ContactModal() {
  const { open, closeContact } = useContact();
  const [step, setStep] = useState<"question" | "done">("question");
  const [selected, setSelected] = useState<Set<ServiceKey>>(new Set());

  const toggle = useCallback((k: ServiceKey) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });
  }, []);

  const handleClose = useCallback(() => {
    closeContact();
    setTimeout(() => {
      setStep("question");
      setSelected(new Set());
    }, 400);
  }, [closeContact]);

  const progress = step === "question" ? 50 : 100;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 z-200"
            style={{
              background: "transparent",
              backdropFilter: "blur(8px)",
            }}
          />

          {/* panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-201 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full pointer-events-auto overflow-hidden"
              style={{
                maxWidth: "600px",
                borderRadius: "24px",
                background:
                  "linear-gradient(160deg, #0d1530 0%, #09102a 60%, #060c1f 100%)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 30px 80px rgba(0,0,0,0.70)",
                padding: "32px 36px 36px",
              }}
            >
              {/* top decorative glow removed */}

              {/* ── header row ── */}
              <div className="relative flex items-center justify-between mb-6">
                {/* logo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/svgs/Nurone_logo_small.svg"
                  alt="Nurone"
                  style={{ height: "28px" }}
                />

                {/* close */}
                <button
                  onClick={handleClose}
                  aria-label="Close"
                  className="flex items-center justify-center transition-opacity duration-200 cursor-pointer hover:opacity-60"
                  style={{ background: "none", border: "none", padding: 0 }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 2L14 14M14 2L2 14"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* ── progress bar ── */}
              {step !== "done" && (
                <div className="relative mb-6">
                  <div
                    className="w-full rounded-full overflow-hidden"
                    style={{
                      height: "2px",
                      background: "rgba(255,255,255,0.90)",
                    }}
                  >
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        height: "100%",
                        borderRadius: "9999px",
                        background:
                          "linear-gradient(270deg, #0D2784 0%, #1746EA 100%)",
                      }}
                    />
                  </div>
                  <div className="flex justify-end mt-1.5">
                    <span
                      style={{
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 400,
                        fontSize: "14px",
                        lineHeight: "140%",
                        letterSpacing: "0%",
                        background:
                          "linear-gradient(90.85deg, #557BFF 0.34%, #FFFFFF 98.92%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {progress}%
                    </span>
                  </div>
                </div>
              )}

              {/* ── step content ── */}
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {step === "question" && (
                    <Step2
                      key="question"
                      selected={selected}
                      toggle={toggle}
                      onNext={() => setStep("done")}
                    />
                  )}
                  {step === "done" && (
                    <DoneStep key="done" onClose={handleClose} />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
