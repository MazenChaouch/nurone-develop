"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GlassCard } from "@developer-hub/liquid-glass";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { FAQ_ITEMS } from "@/lib/constants";
import { colors } from "@/design-system";
import { SectionChip } from "@/components/shared/section-chip";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section
      id="faq"
      className="relative w-full py-32"
      style={{
        background: "#000000",
        overflow: "clip",
        marginTop: "160px",
      }}
    >
      <Container narrow>
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center text-center">
              <SectionChip label="FAQ" onClick={() => {}} />
              <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "0 10px",
                marginTop: "24px",
              }}
            >
              <span
                className="whyus-gradient-left"
                style={{
                  fontFamily: "Poppins,sans-serif",
                  fontWeight: 400,
                  fontSize: "44px",
                  lineHeight: "52.8px",
                  letterSpacing: 0,
                  textAlign: "center",
                }}
              >
                Questions before you request access.
              </span>
            </div>

            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "25.6px",
                letterSpacing: "-0.32px",
                color: "#D5DBE6",
                textAlign: "center",
                maxWidth: "620px",
                margin: "5.16px 0 0",
              }}
            >
              Everything you need to know before we decide if NURONE is the right<br />
              operating team for your next stage.
            </p>
          </div>

          <div className="relative w-full max-w-4xl mt-12">
            {FAQ_ITEMS.map((item, i) => (
              <div
                key={i}
                className={cn(
                  "group relative overflow-hidden",
                  i > 0 && "mt-5",
                )}
                style={{
                  borderRadius: "12px",
                  background: openIdx === i ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.00)",
                  boxShadow: "inset 0 2px 0 0 rgba(255, 255, 255, 0.10)",
                  border: "1px solid rgba(255, 255, 255, 0.08)", // Keeping the border for definition
                }}
              >


                {/* Foreground content */}
                <div className="relative z-20">
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={openIdx === i}
                    className={cn(
                      "w-full min-h-20 px-7",
                      "flex items-center justify-between gap-5 text-left",
                      "transition-colors duration-300 focus-visible:outline-none",
                      "focus-visible:shadow-[inset_0_0_0_2px_rgba(85,123,255,0.5)]",
                      "focus-visible:rounded-[10px]",
                    )}
                  >
                    <span
                      className="text-white"
                      style={{
                        fontFamily: "DM Sans,sans-serif",
                        fontWeight: 500,
                        fontSize: "20px",
                        lineHeight: "32px",
                      }}
                    >
                      {item.question}
                    </span>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={cn(
                        "shrink-0 transition-transform duration-300",
                        openIdx === i && "rotate-180",
                      )}
                    >
                      <path
                        d="M6 9L12 15L18 9"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {openIdx === i && (
                    <div className="overflow-hidden">
                      <p
                        className="px-7 pt-3 pb-7" // Added top padding for better spacing from the question
                        style={{
                          fontFamily: "DM Sans,sans-serif",
                          fontWeight: 400,
                          fontSize: "16px",
                          lineHeight: "28px",
                          color: "rgba(213, 219, 230, 0.65)",
                        }}
                      >
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
