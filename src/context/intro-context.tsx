"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type IntroCtx = {
  activated: boolean;
  origin: { x: number; y: number } | null;
  activate: (x: number, y: number) => void;
  hoverOrigin: { x: number; y: number } | null;
  setHoverOrigin: (pos: { x: number; y: number } | null) => void;
};

const IntroContext = createContext<IntroCtx>({
  activated: false,
  origin: null,
  activate: () => {},
  hoverOrigin: null,
  setHoverOrigin: () => {},
});

export function useIntro() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // On non-home pages the intro is considered already activated —
  // no B&W overlay, no scroll lock, no scroll-to-top.
  const [activated, setActivated] = useState(!isHome);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const [hoverOrigin, setHoverOrigin] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // Only force scroll-to-top on the landing page
  useEffect(() => {
    if (!isHome) return;
    window.scrollTo(0, 0);
  }, [isHome]);

  const activate = useCallback((x: number, y: number) => {
    setOrigin({ x, y });
    setActivated(true);
  }, []);

  // Lock / unlock body scroll — only on home page while intro is pending
  useEffect(() => {
    if (!isHome) return;
    document.body.style.overflow = activated ? "" : "hidden";
    document.documentElement.style.overflow = activated ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [activated, isHome]);

  return (
    <IntroContext.Provider
      value={{ activated, origin, activate, hoverOrigin, setHoverOrigin }}
    >
      {children}
    </IntroContext.Provider>
  );
}
