"use client";

import { useEffect } from "react";

/**
 * Adds `.is-scrolling` to <html> while the user is scrolling,
 * then removes it after the last scroll event.
 * This makes the custom scrollbar visible during + briefly after scroll.
 */
export function ScrollbarController() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      document.documentElement.classList.add("is-scrolling");
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(() => {
        document.documentElement.classList.remove("is-scrolling");
        timer = null;
      }, 4000);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timer !== null) clearTimeout(timer);
    };
  }, []);

  return null;
}
