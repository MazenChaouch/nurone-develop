"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CountUpProps {
  /** The final numeric value to count to */
  end: number;
  /** Total duration of the animation in milliseconds */
  duration?: number;
  /** Static suffix appended AFTER the formatted number, e.g. "%" or "+" */
  suffix?: string;
  /**
   * Custom formatter called with the current numeric value.
   * Use this for complex cases like 12M where you need K/M suffixes.
   * If omitted, the raw integer + `suffix` is rendered.
   */
  formatFn?: (value: number) => string;
  className?: string;
  style?: React.CSSProperties;
}

/** Cubic ease-out — fast start, gentle finish */
function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Counts from 0 to `end` with an ease-out animation once the element
 * scrolls into view. Triggers exactly once.
 */
export function CountUp({
  end,
  duration = 2200,
  suffix = "",
  formatFn,
  className,
  style,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      const current = Math.round(eased * end);
      setValue(current);
      if (progress < 1) requestAnimationFrame(tick);
      else setValue(end);
    };

    requestAnimationFrame(tick);
  }, [isInView, end, duration]);

  const display = formatFn ? formatFn(value) : `${value}${suffix}`;

  return (
    <span ref={ref} className={className} style={style}>
      {display}
    </span>
  );
}

/**
 * Pre-built formatter for the 12M revenue stat.
 * 0–999     → "X"
 * 1 000–999 999 → "XK"
 * 1 000 000+   → "XM"
 */
export function formatMillions(value: number): string {
  if (value >= 1_000_000) return `${Math.floor(value / 1_000_000)}M`;
  if (value >= 1_000) return `${Math.floor(value / 1_000)}K`;
  return `${value}`;
}
