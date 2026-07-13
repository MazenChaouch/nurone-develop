import { cn } from "@/lib/utils";

type Spacing = "sm" | "md" | "lg" | "xl" | "none";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  spacing?: Spacing;
  style?: React.CSSProperties;
}

const spacingMap: Record<Spacing, string> = {
  none: "",
  sm: "py-16",
  md: "py-24",
  lg: "py-32",
  xl: "py-40",
};

export function Section({
  children,
  id,
  className,
  spacing = "lg",
  style,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full", spacingMap[spacing], className)}
      style={style}
    >
      {children}
    </section>
  );
}
