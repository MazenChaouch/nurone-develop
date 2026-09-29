/**
 * @author: @dorianbaffier
 * @description: Gradient Button
 * @version: 1.0.0
 * @date: 2025-06-26
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ColorVariant = "emerald" | "purple" | "orange" | "light" | "blue";

interface GradientColors {
  dark: {
    border: string;
    solidBase: string;
    base: string;
    overlay: string;
    accent: string;
    text: string;
    glow: string;
    textGlow: string;
    hover: string;
  };
  light: {
    border: string;
    base: string;
    overlay: string;
    accent: string;
    text: string;
    glow: string;
    hover: string;
  };
}

interface GradientButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: string;
  label?: string;
  className?: string;
  variant?: ColorVariant;
}

const gradientColors: Record<ColorVariant, GradientColors> = {
  emerald: {
    dark: {
      border: "from-[#336C4F] via-[#0C1F21] to-[#0D6437]",
      solidBase: "dark:bg-[#0C1F21]",
      base: "dark:from-[#0C1F21] dark:via-[#0C1F21] dark:to-[#0C1F21]",
      overlay: "from-[#347B52]/40 via-[#0C1F21] to-[#0D6437]/30",
      accent: "from-[#87F6B7]/10 via-[#0C1F21] to-[#17362A]/50",
      text: "from-[#8AEECA] to-[#73F8A8]",
      glow: "rgba(135,246,183,0.1)",
      textGlow: "rgba(135,246,183,0.4)",
      hover: "from-[#17362A]/20 via-[#87F6B7]/10 to-[#17362A]/20",
    },
    light: {
      border: "from-emerald-400 via-emerald-300 to-emerald-200",
      base: "from-emerald-50 via-emerald-50/80 to-emerald-50/90",
      overlay: "from-emerald-300/30 via-emerald-200/20 to-emerald-400/20",
      accent: "from-emerald-400/20 via-emerald-300/10 to-emerald-200/30",
      text: "from-emerald-700 to-emerald-600",
      glow: "rgba(52,211,153,0.2)",
      hover: "from-emerald-300/30 via-emerald-200/20 to-emerald-300/30",
    },
  },
  purple: {
    dark: {
      border: "from-[#6B46C1] via-[#0C1F21] to-[#553C9A]",
      solidBase: "dark:bg-[#0C1F21]",
      base: "dark:from-[#0C1F21] dark:via-[#0C1F21] dark:to-[#0C1F21]",
      overlay: "from-[#7E22CE]/40 via-[#0C1F21] to-[#6B46C1]/30",
      accent: "from-[#E9D8FD]/10 via-[#0C1F21] to-[#44337A]/50",
      text: "from-[#E9D8FD] to-[#D6BCFA]",
      glow: "rgba(159,122,234,0.1)",
      textGlow: "rgba(159,122,234,0.4)",
      hover: "from-[#44337A]/20 via-[#B794F4]/10 to-[#44337A]/20",
    },
    light: {
      border: "from-purple-400 via-purple-300 to-purple-200",
      base: "from-purple-50 via-purple-50/80 to-purple-50/90",
      overlay: "from-purple-300/30 via-purple-200/20 to-purple-400/20",
      accent: "from-purple-400/20 via-purple-300/10 to-purple-200/30",
      text: "from-purple-700 to-purple-600",
      glow: "rgba(159,122,234,0.2)",
      hover: "from-purple-300/30 via-purple-200/20 to-purple-300/30",
    },
  },
  orange: {
    dark: {
      border: "from-[#C05621] via-[#0C1F21] to-[#9C4221]",
      solidBase: "dark:bg-[#0C1F21]",
      base: "dark:from-[#0C1F21] dark:via-[#0C1F21] dark:to-[#0C1F21]",
      overlay: "from-[#DD6B20]/40 via-[#0C1F21] to-[#C05621]/30",
      accent: "from-[#FED7AA]/10 via-[#0C1F21] to-[#7B341E]/50",
      text: "from-[#FED7AA] to-[#FBD38D]",
      glow: "rgba(237,137,54,0.1)",
      textGlow: "rgba(237,137,54,0.4)",
      hover: "from-[#7B341E]/20 via-[#ED8936]/10 to-[#7B341E]/20",
    },
    light: {
      border: "from-orange-400 via-orange-300 to-orange-200",
      base: "from-orange-50 via-orange-50/80 to-orange-50/90",
      overlay: "from-orange-300/30 via-orange-200/20 to-orange-400/20",
      accent: "from-orange-400/20 via-orange-300/10 to-orange-200/30",
      text: "from-orange-700 to-orange-600",
      glow: "rgba(237,137,54,0.2)",
      hover: "from-orange-300/30 via-orange-200/20 to-orange-300/30",
    },
  },
  light: {
    dark: {
      border: "from-white via-[#F8FAFC] to-white",
      solidBase: "dark:bg-white",
      base: "dark:from-white dark:via-white dark:to-white",
      overlay: "from-white/20 via-transparent to-black/5",
      accent: "from-white/50 via-transparent to-transparent",
      text: "from-[#001F8C] to-[#001F8C]",
      glow: "rgba(255,255,255,0.4)",
      textGlow: "rgba(0,0,0,0)",
      hover: "from-[#F1F5F9]/50 via-white/50 to-[#F1F5F9]/50",
    },
    light: {
      border: "from-white via-[#F8FAFC] to-white",
      base: "from-white via-white to-white",
      overlay: "from-white/20 via-transparent to-black/5",
      accent: "from-white/50 via-transparent to-transparent",
      text: "from-[#001F8C] to-[#001F8C]",
      glow: "rgba(255,255,255,0.4)",
      hover: "from-[#F1F5F9]/50 via-white/50 to-[#F1F5F9]/50",
    },
  },
  blue: {
    dark: {
      border: "from-[#3D6BFF] via-[#1240D6] to-[#6B8FFF]",
      solidBase: "dark:bg-[#1240D6]",
      base: "dark:from-[#1240D6] dark:via-[#3D6BFF] dark:to-[#6B8FFF]",
      overlay: "from-white/20 via-transparent to-black/20",
      accent: "from-[#BBC9F8]/20 via-transparent to-transparent",
      text: "from-white to-white",
      glow: "rgba(61,107,255,0.5)",
      textGlow: "rgba(255,255,255,0.3)",
      hover: "from-white/10 via-transparent to-white/10",
    },
    light: {
      border: "from-blue-400 via-blue-300 to-blue-200",
      base: "from-blue-50 via-blue-50/80 to-blue-50/90",
      overlay: "from-blue-300/30 via-blue-200/20 to-blue-400/20",
      accent: "from-blue-400/20 via-blue-300/10 to-blue-200/30",
      text: "from-blue-700 to-blue-600",
      glow: "rgba(85,123,255,0.2)",
      hover: "from-blue-300/30 via-blue-200/20 to-blue-300/30",
    },
  },
};

export default function GradientButton({
  label = "Welcome",
  className,
  variant = "emerald",
  ...props
}: GradientButtonProps) {
  const colors = gradientColors[variant];

  return (
    <Button
      className={cn(
        "group relative h-12 overflow-hidden rounded-lg px-4 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]",
        className
      )}
      variant="ghost"
      {...props}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-lg bg-linear-to-b p-[2px]",
          "dark:bg-none",
          colors.light.border,
          colors.dark.border
        )}
      >
        <div
          className={cn(
            "absolute inset-0 rounded-lg opacity-90",
            "bg-white/80",
            colors.dark.solidBase
          )}
        />
      </div>

      <div
        className={cn(
          "absolute inset-[2px] rounded-lg opacity-95",
          "bg-white/80",
          colors.dark.solidBase
        )}
      />

      <div
        className={cn(
          "absolute inset-[2px] rounded-lg bg-linear-to-r opacity-90",
          colors.light.base,
          colors.dark.base
        )}
      />
      <div
        className={cn(
          "absolute inset-[2px] rounded-lg bg-linear-to-b opacity-80",
          colors.light.overlay,
          colors.dark.overlay
        )}
      />
      <div
        className={cn(
          "absolute inset-[2px] rounded-lg bg-linear-to-br",
          colors.light.accent,
          colors.dark.accent
        )}
      />

      <div
        className={cn(
          "absolute inset-[2px] rounded-lg",
          `shadow-[inset_0_0_10px_${colors.light.glow}]`,
          `dark:shadow-[inset_0_0_10px_${colors.dark.glow}]`
        )}
      />

      <div className="relative flex items-center justify-center gap-2">
        <span
          className={cn(
            "bg-linear-to-b bg-clip-text font-humble font-normal text-[14px] text-transparent tracking-wide",
            colors.light.text,
            colors.dark.text,
            `dark:drop-shadow-[0_0_12px_${colors.dark.textGlow}]`
          )}
        >
          {label}
        </span>
      </div>

      <div
        className={cn(
          "absolute inset-[2px] rounded-lg bg-linear-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none mix-blend-overlay bg-[length:200%_auto] group-hover:animate-[shimmer_2s_linear_infinite]",
          colors.light.hover,
          colors.dark.hover
        )}
      />

      {/* Pixel Texture Effect */}
      <div
        className="absolute inset-[2px] rounded-lg pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-overlay"
        style={{
          backgroundImage: "repeating-conic-gradient(rgba(0,0,0,0.15) 0% 25%, transparent 0% 50%)",
          backgroundSize: "2px 2px",
        }}
      />
    </Button>
  );
}
