"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface TypingTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  /** Milliseconds between each character */
  speed?: number;
  /** Milliseconds before the typing starts after the element enters view */
  delay?: number;
  /** Show a blinking cursor while typing */
  showCursor?: boolean;
  /**
   * When `false` the animation waits; flip to `true` to start.
   * Defaults to `true`.
   */
  active?: boolean;
  /** Called once when typing finishes */
  onDone?: () => void;
}

// Inject the cursor keyframe once into the document head
const KEYFRAME_ID = "__typing-cursor-blink__";
function ensureCursorKeyframe() {
  if (typeof document === "undefined") return;
  if (document.getElementById(KEYFRAME_ID)) return;
  const style = document.createElement("style");
  style.id = KEYFRAME_ID;
  style.textContent = `
    @keyframes typing-cursor-blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Types out `text` character by character once the component is in view
 * AND `active` is true.
 *
 * Strict Mode safe: `hasAnimated` is reset in cleanup so the double-invoke
 * that Strict Mode performs restarts the animation correctly on remount.
 */
export function TypingText({
  text,
  className,
  style,
  speed = 38,
  delay = 0,
  showCursor = true,
  active = true,
  onDone,
}: TypingTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [count, setCount] = useState(0);

  // Stable ref for onDone — never causes the effect to re-run
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Stable timer handles
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // hasAnimated is reset to false in cleanup so React Strict Mode's
  // mount→cleanup→remount cycle restarts the animation correctly.
  const hasAnimated = useRef(false);

  // Inject cursor CSS once on the client
  useEffect(() => {
    ensureCursorKeyframe();
  }, []);

  useEffect(() => {
    if (!isInView || !active) return;
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    // Reset the visible count for this animation run
    setCount(0);

    timeoutRef.current = setTimeout(() => {
      setCount(1);
      intervalRef.current = setInterval(() => {
        setCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            setTimeout(() => onDoneRef.current?.(), 0);
          }
          return next;
        });
      }, speed);
    }, delay);

    return () => {
      // Reset the guard so Strict Mode's remount can restart cleanly
      hasAnimated.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, active, text]);

  const done = count >= text.length;

  return (
    <span ref={ref} className={className} style={style}>
      {text.slice(0, count)}
      {showCursor && !done && (
        <span
          aria-hidden
          style={{
            display: "inline-block",
            width: "2px",
            height: "0.85em",
            backgroundColor: "currentColor",
            marginLeft: "1px",
            verticalAlign: "text-bottom",
            animation: "typing-cursor-blink 0.7s step-end infinite",
          }}
        />
      )}
    </span>
  );
}
