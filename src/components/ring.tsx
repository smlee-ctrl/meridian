import type { ReactNode } from "react";

/**
 * Figma "Ring": an exported arc-ring SVG positioned by the design's insets,
 * with a centered readout on top.
 */
export function ArcRing({
  size,
  src,
  width,
  height,
  left,
  top,
  children,
}: {
  size: number;
  src: string;
  width: number;
  height: number;
  /** Offset of the SVG from the ring box (negative = bleeds out). */
  left: number;
  top: number;
  children?: ReactNode;
}) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        className="absolute block max-w-none"
        style={{ left, top }}
      />
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[2px] whitespace-nowrap text-center">
        {children}
      </div>
    </div>
  );
}
