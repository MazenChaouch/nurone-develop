"use client";

import { useEffect } from "react";

export function SetNavbarHeight() {
  useEffect(() => {
    function update() {
      const header = document.querySelector("header");
      if (!header) return;
      const h = header.getBoundingClientRect().height;
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${Math.round(h)}px`,
      );
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return null;
}
