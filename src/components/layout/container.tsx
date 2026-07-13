import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
  wide?: boolean;
}

/**
 * Centered content wrapper.
 * Default max-w = 1280px (design system --width-content)
 */
export function Container({
  children,
  className,
  narrow,
  wide,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        narrow ? "max-w-3xl" : "",
        wide ? "max-w-360" : "",
        !narrow && !wide ? "max-w-7xl" : "",
        className,
      )}
    >
      {children}
    </div>
  );
}
