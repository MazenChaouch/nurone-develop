import Image from "next/image";
import { cn } from "@/lib/utils";

interface SectionChipProps {
  label: string;
  className?: string;
  onClick?: () => void;
}

const TAG_WIDTH = 146;
const TAG_HEIGHT = 30;

export function SectionChip({ label, className, onClick }: SectionChipProps) {
  const baseStyle: React.CSSProperties = {
    width: `${TAG_WIDTH}px`,
    height: `${TAG_HEIGHT}px`,
    backgroundImage: "url(/svgs/Subtract.png)",
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    display: "inline-flex",
    alignItems: "center",
    position: "relative",
  };

  const inner = (
    <>
      <span
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 400,
          fontSize: label.length > 10 ? "10px" : "12px",
          lineHeight: "140%",
          letterSpacing: "0",
          color: "#ffffff",
          whiteSpace: "nowrap",
          userSelect: "text",
          textAlign: "center",
          flex: 1,
        }}
      >
        {label}
      </span>
      <Image
        src="/svgs/carre.png"
        alt=""
        aria-hidden
        width={17}
        height={15}
        style={{
          width: "17px",
          height: "15px",
          position: "absolute",
          right: "-3px",
          top: "17px",
        }}
      />
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "cursor-pointer transition-transform active:scale-95 hover:scale-105",
          className,
        )}
        style={{
          ...baseStyle,
          border: "none",
          outline: "none",
        }}
      >
        {inner}
      </button>
    );
  }

  return (
    <div className={cn(className)} style={baseStyle}>
      {inner}
    </div>
  );
}
