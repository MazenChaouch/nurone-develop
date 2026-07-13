interface SectionTransitionProps {
  /** Background color of the bottom of the previous section */
  from: string;
  /** Background color of the top of the next section */
  to: string;
  /** Height of the transition band in pixels. Defaults to 120. */
  height?: number;
}

/**
 * A seamless gradient bridge placed between two sections.
 * Fades from the previous section's background color into the next.
 */
export function SectionTransition({
  from,
  to,
  height = 120,
}: SectionTransitionProps) {
  return (
    <div
      aria-hidden
      style={{
        width: "100%",
        height: `0px`,
        background: `linear-gradient(to bottom, ${from} 0%, ${to} 100%)`,
        pointerEvents: "none",
        flexShrink: 0,
        display: "block",
      }}
    />
  );
}
