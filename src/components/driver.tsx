/**
 * Figma "Driver" row: label, sub-label, signed points and an impact bar
 * centred on a zero line (track 319 wide, zero at 158.75).
 */
export function DriverRow({
  label,
  sub,
  points,
  color,
  left,
  width,
  last,
}: {
  label: string;
  sub: string;
  points: string;
  color: string;
  /** Impact bar left/width in design px on a 319px track. */
  left: number;
  width: number;
  last?: boolean;
}) {
  const T = 319;
  return (
    <div className={`flex w-full flex-col items-start gap-[10px] py-[12px] ${last ? "" : "border-b-[0.5px] border-line"}`}>
      <div className="flex w-full items-center justify-between whitespace-nowrap">
        <div className="flex flex-col items-start gap-[2px]">
          <p className="text-[17px] leading-[22px] font-medium text-text">{label}</p>
          <p className="text-[13px] leading-[18px] text-dim">{sub}</p>
        </div>
        <p className="text-[17px] leading-[22px] font-semibold" style={{ color }}>
          {points}
        </p>
      </div>
      <div className="relative h-[6px] w-full">
        <div className="absolute inset-x-0 top-px h-[4px] rounded-[2px] bg-line" />
        <div
          className="absolute top-px h-[4px] rounded-[2px]"
          style={{ background: color, left: `${(left / T) * 100}%`, width: `${(width / T) * 100}%` }}
        />
        <div className="absolute top-[-2px] h-[10px] w-[1.5px] bg-[rgba(255,255,255,0.35)]" style={{ left: `${(158.75 / T) * 100}%` }} />
      </div>
    </div>
  );
}
