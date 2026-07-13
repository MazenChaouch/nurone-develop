"use client";

import { useIntro } from "@/context/intro-context";
import { SectionTransition } from "./section-transition";

interface PostHeroTransitionProps {
  from: string;
  to: string;
  height?: number;
}

/**
 * Renders the section transition after the hero only once the intro
 * (B&W mode) has been activated — preventing the coloured gradient
 * from bleeding through the grayscale overlay.
 */
export function PostHeroTransition({
  from,
  to,
  height,
}: PostHeroTransitionProps) {
  const { activated } = useIntro();
  if (!activated) return null;
  return <SectionTransition from={from} to={to} height={height} />;
}
