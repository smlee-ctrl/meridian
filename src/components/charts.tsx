/**
 * Small, quiet charts drawn in code: one line, one set of bars, one stacked bar.
 * No gridlines or y-axis; just the shape, the current value and two end labels.
 */

const W = 300;

function smoothPath(points: [number, number][]) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[Math.max(i - 1, 0)];
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const [x3, y3] = points[Math.min(i + 2, points.length - 1)];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${x2},${y2}`;
  }
  return d;
}

export function LineChart({
  values,
  color,
  band,
  min,
  max,
  height = 96,
  mark = values.length - 1,
  markLabel,
  labelBelow = false,
  labels,
}: {
  values: number[];
  color: string;
  /** Usual range, drawn as a faint band. */
  band?: [number, number];
  min: number;
  max: number;
  height?: number;
  /** Index of the point to highlight (defaults to the latest). */
  mark?: number;
  markLabel?: string;
  /** Put the label under the point (for lows) instead of over it. */
  labelBelow?: boolean;
  labels: [string, string];
}) {
  const y = (v: number) => height - ((v - min) / (max - min)) * height;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, y(v)] as [number, number]);
  const [mx, my] = pts[mark];
  return (
    <div className="flex w-full flex-col gap-[8px]">
      <div className="relative w-full" style={{ height }}>
        <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {band && <rect x={0} width={W} y={y(band[1])} height={y(band[0]) - y(band[1])} fill="rgba(255,255,255,0.05)" />}
          <path d={smoothPath(pts)} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          className="absolute size-[8px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: `${(mx / W) * 100}%`, top: my, background: color }}
        />
        {markLabel && (
          <span
            className="absolute -translate-x-1/2 whitespace-nowrap text-[13px] font-semibold leading-[18px] text-text"
            style={{ left: `${Math.min(Math.max((mx / W) * 100, 6), 94)}%`, top: labelBelow ? my + 8 : my - 28 }}
          >
            {markLabel}
          </span>
        )}
      </div>
      <div className="flex w-full justify-between text-[13px] leading-[18px] text-dim">
        <span>{labels[0]}</span>
        <span>{labels[1]}</span>
      </div>
    </div>
  );
}

/** Seven bars, the last one (today) in the metric color with its value above it. */
export function WeekBars({
  values,
  max,
  color,
  todayLabel,
  days = ["F", "S", "S", "M", "T", "W", "T"],
  height = 88,
}: {
  values: number[];
  max: number;
  color: string;
  todayLabel: string;
  days?: string[];
  height?: number;
}) {
  return (
    <div className="flex w-full items-end gap-[10px]">
      {values.map((v, i) => {
        const today = i === values.length - 1;
        return (
          <div key={i} className="flex min-w-px flex-1 flex-col items-center gap-[8px]">
            <div className="flex w-full flex-col items-center justify-end gap-[6px]" style={{ height: height + 24 }}>
              {today && <span className="whitespace-nowrap text-[13px] font-semibold leading-[18px] text-text">{todayLabel}</span>}
              <div
                className="w-full rounded-[6px]"
                style={{ height: (v / max) * height, background: today ? color : "rgba(255,255,255,0.08)" }}
              />
            </div>
            <span className={`text-[13px] leading-[18px] ${today ? "text-text" : "text-dim"}`}>{days[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

/** One horizontal bar split by share of the night. */
export function StackedBar({ parts }: { parts: { label: string; minutes: number; color: string }[] }) {
  const total = parts.reduce((s, p) => s + p.minutes, 0);
  return (
    <div className="flex h-[12px] w-full gap-[2px] overflow-clip rounded-[6px]" role="img" aria-label={parts.map((p) => `${p.label} ${p.minutes} min`).join(", ")}>
      {parts.map((p) => (
        <div key={p.label} style={{ flexGrow: p.minutes / total, background: p.color }} />
      ))}
    </div>
  );
}
