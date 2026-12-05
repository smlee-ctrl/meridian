const W = 321;
const H = 112.152;
const labels = [
  { d: "F", left: 11.14 },
  { d: "S", left: 59.26 },
  { d: "S", left: 107.88 },
  { d: "M", left: 155.5 },
  { d: "T", left: 205.12 },
  { d: "W", left: 252.24 },
  { d: "T", left: 302.36 },
];
const barLefts = [0, 48.59, 97.28, 145.86, 194.45, 243.14, 291.73];

/**
 * Figma "7-day bars": 7 rounded bars in a 321×74 plot (top offset 18), day
 * labels below and the latest value above the highlighted last bar.
 * Positions are kept proportional so the chart scales with the card.
 */
export function SevenDayBars({
  heights,
  accent,
  value,
  valueLeft,
  valueTop,
}: {
  /** Bar heights in design px (plot height 74.152). */
  heights: number[];
  accent: string;
  value: string;
  valueLeft: number;
  valueTop: number;
}) {
  const plotH = 74.152;
  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute inset-x-0" style={{ top: `${(18 / H) * 100}%`, height: `${(plotH / H) * 100}%` }}>
        {heights.map((h, i) => (
          <div
            key={i}
            className="absolute bottom-0 rounded-[7.8px]"
            style={{
              left: `${(barLefts[i] / W) * 100}%`,
              width: `${(29.271 / W) * 100}%`,
              height: `${(h / plotH) * 100}%`,
              background: i === heights.length - 1 ? accent : "#2a2a31",
            }}
          />
        ))}
      </div>
      {labels.map((l, i) => (
        <span
          key={i}
          className={`absolute whitespace-nowrap text-[11px] leading-[14px] ${i === labels.length - 1 ? "text-text" : "text-dim"}`}
          style={{ left: `${(l.left / W) * 100}%`, top: `${(98.15 / H) * 100}%` }}
        >
          {l.d}
        </span>
      ))}
      <span
        className="absolute whitespace-nowrap text-[11px] font-semibold leading-[14px]"
        style={{ color: accent, left: `${(valueLeft / W) * 100}%`, top: `${(valueTop / H) * 100}%` }}
      >
        {value}
      </span>
    </div>
  );
}
