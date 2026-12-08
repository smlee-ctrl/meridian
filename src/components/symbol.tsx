import type { CSSProperties } from "react";

/** A mono icon tinted with the current text color, the way SF Symbols take the tint. */
export function SymbolIcon({ src, size = 20, className = "" }: { src: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`icon-mask inline-block shrink-0 ${className}`}
      style={{ width: size, height: size, "--icon": `url(${src})` } as CSSProperties}
    />
  );
}
