import type { CSSProperties, ReactNode } from "react";

/* eslint-disable @next/next/no-img-element */

/** Standard Meridian card: 24px radius, hairline border, subtle vertical gradient. */
export function Card({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`flex w-[calc(100%-32px)] flex-col items-start overflow-clip rounded-[24px] border border-line bg-gradient-to-b from-[#18181d] to-[#141418] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Overline({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] ${className}`}>
      {children}
    </p>
  );
}

/** An exported chart SVG that scales down with the card but never above its design size. */
export function ChartImage({ src, width, height }: { src: string; width: number; height: number }) {
  return (
    <img src={src} alt="" width={width} height={height} className="block h-auto w-full max-w-none" style={{ aspectRatio: `${width} / ${height}` }} />
  );
}

export function AxisLabels({ labels, highlightLast }: { labels: string[]; highlightLast?: boolean }) {
  return (
    <div className="flex w-full items-start justify-between whitespace-nowrap text-[11px] leading-[14px] tracking-[0.66px] text-dim">
      {labels.map((l, i) => (
        <span key={i} className={highlightLast && i === labels.length - 1 ? "text-text" : undefined}>
          {l}
        </span>
      ))}
    </div>
  );
}

export type DetailRow = { label: string; value: string; dot?: string };

/** "DETAILS" card: label/value rows separated by hairlines. */
export function DetailsCard({ rows, title = "DETAILS" }: { rows: DetailRow[]; title?: string }) {
  return (
    <Card className="gap-[6px] px-[20px] pb-[8px] pt-[20px]">
      <Overline className="text-dim">{title}</Overline>
      <div className="flex w-full flex-col items-start">
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`flex w-full items-center justify-between gap-[12px] py-[12px] ${i < rows.length - 1 ? "border-b border-line" : ""}`}
          >
            <p className="whitespace-nowrap text-[16px] leading-[24px] text-muted">{r.label}</p>
            <div className="flex items-center gap-[8px]">
              {r.dot && <img src={r.dot} alt="" width={8} height={8} />}
              <p className="whitespace-nowrap text-[15px] font-medium leading-[20px] text-text">{r.value}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function LegendItem({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div className="flex min-w-px flex-1 items-center gap-[8px]">
      <div className="size-[10px] shrink-0 rounded-[3px]" style={{ background: color }} />
      <p className="min-w-px flex-1 text-[13px] leading-[18px] text-muted">{label}</p>
      <p className="whitespace-nowrap text-[13px] font-semibold leading-[18px] text-text">{value}</p>
    </div>
  );
}
