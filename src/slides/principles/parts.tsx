import type { CSSProperties, ReactNode } from "react";

export const INK = "#111";
export const QUIET = "#666";
export const LINE = "#cfcfcf";
export const RED = "var(--signal-red)";
export const BLUE = "var(--signal-blue)";
export const YELLOW = "var(--signal-yellow)";

type TextProps = {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  fill?: string;
  font?: string;
  end?: boolean;
  children: ReactNode;
};

/** SVG text positioned by transform, so a change of state animates. */
export function Text({ x, y, size = 34, weight = 400, fill = INK, font, end, children }: TextProps) {
  return (
    <text
      textAnchor={end ? "end" : "start"}
      letterSpacing={size >= 60 ? "-0.035em" : undefined}
      style={{ transform: `translate(${x}px, ${y}px)`, fontSize: size, fontWeight: weight, fill, fontFamily: font }}
    >
      {children}
    </text>
  );
}

type BoxProps = { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; style?: CSSProperties };

export function Box({ x, y, w, h, fill = "#fff", stroke = "transparent", style }: BoxProps) {
  return (
    <rect strokeWidth={2} style={{ transform: `translate(${x}px, ${y}px)`, width: w, height: h, fill, stroke, ...style }} />
  );
}

export function UiButton({ ink = "#fff", font, children, ...box }: BoxProps & { ink?: string; font?: string; children: string }) {
  return (
    <>
      <Box {...box} />
      <text
        textAnchor="middle"
        style={{
          transform: `translate(${box.x + box.w / 2}px, ${box.y + box.h / 2 + 12}px)`,
          fontSize: 34,
          fontWeight: 700,
          fill: ink,
          fontFamily: font,
        }}
      >
        {children}
      </text>
    </>
  );
}
