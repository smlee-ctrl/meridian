import { AxisLabels, Card, ChartImage, DetailsCard, LegendItem, Overline } from "@/components/card";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const dayLabels: { d: string; left: number; today?: boolean }[] = [
  { d: "F", left: 11.14 },
  { d: "S", left: 59.26 },
  { d: "S", left: 107.88 },
  { d: "M", left: 155.5 },
  { d: "T", left: 205.12 },
  { d: "W", left: 252.24 },
  { d: "T", left: 302.36, today: true },
];

/** Figma 2:218 — Metric detail · Sleep. */
export default function SleepDetail() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[20px] pb-[133px]">
      <div className="flex w-full flex-col items-center">
        <TopInset />
        <NavHeader title="Sleep" backHref="/today" />
      </div>

      <div className="flex w-full flex-col items-center gap-[16px]">
        <Card className="items-center gap-[16px] p-[20px]">
          <div className="flex w-full flex-col items-center gap-[8px]">
            <div className="flex w-full items-center justify-between">
              <Overline className="text-dim">Time asleep</Overline>
              <img src="/figma/icon-info-18.svg" alt="" width={18} height={18} />
            </div>
            <div className="relative size-[224px] shrink-0">
              <img src="/figma/ring-sleep-detail.svg" alt="" width={232.96} height={232.96} className="absolute left-[-4.48px] top-[-4.48px] max-w-none" />
              <div className="absolute left-[59.5px] top-[75px] flex flex-col items-center gap-[6px]">
                <p className="whitespace-nowrap font-display text-[34px] leading-[40px] text-text">6h 12m</p>
                <p className="w-[107px] text-[13px] leading-[18px] font-semibold text-[#e8c37a]">
                  85% of usual
                </p>
              </div>
            </div>
          </div>
          <p className="w-full text-[13px] leading-[18px] text-muted">
            The late flight cut deep sleep short. REM was close to normal, so focus will be fine, but keep training easy.
          </p>
        </Card>

        <DetailsCard
          rows={[
            { label: "Current value", value: "6h 12m", dot: "/figma/ellipse-amber.svg" },
            { label: "Usual (30 days)", value: "7h 20m" },
            { label: "Deep sleep", value: "48m, low", dot: "/figma/ellipse-coral.svg" },
            { label: "Last synced", value: "Oura, 06:21" },
          ]}
        />

        <Card className="gap-[16px] px-[20px] pb-[36px] pt-[20px]">
          <Overline>Sleep stages</Overline>
          <div className="flex w-full flex-col items-start gap-[14px]">
            <div className="flex w-full flex-col items-start gap-[6px]">
              <ChartImage src="/figma/chart-hypnogram.svg" width={321} height={109.277} />
              <AxisLabels labels={["00:08", "02:00", "04:00", "06:20"]} />
            </div>
            <div className="flex w-full flex-col items-start gap-[10px]">
              <div className="flex w-full items-start gap-[16px]">
                <LegendItem color="#ff7a66" label="Awake" value="22m" />
                <LegendItem color="#c9beff" label="REM" value="1h 18m" />
              </div>
              <div className="flex w-full items-start gap-[16px]">
                <LegendItem color="#4a4380" label="Light" value="3h 40m" />
                <LegendItem color="#6e5bff" label="Deep" value="52m" />
              </div>
            </div>
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>30-day baseline</Overline>
          </div>
          <div className="flex w-full flex-col items-start gap-[4px]">
            <ChartImage src="/figma/chart-sleep-baseline.svg" width={321} height={113.179} />
            <AxisLabels labels={["30 days ago", "Today"]} />
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <Overline>Last 7 nights</Overline>
          <div className="relative w-full" style={{ aspectRatio: "321 / 112.152" }}>
            <div className="absolute inset-x-0 top-[16%]">
              <ChartImage src="/figma/chart-sleep-7d.svg" width={321} height={74.152} />
            </div>
            {dayLabels.map((l, i) => (
              <span
                key={i}
                className={`absolute top-[87.5%] whitespace-nowrap text-[13px] leading-[18px] ${l.today ? "text-text" : "text-dim"}`}
                style={{ left: `${(l.left / 321) * 100}%` }}
              >
                {l.d}
              </span>
            ))}
            <span className="absolute top-[21.9%] whitespace-nowrap text-[13px] leading-[18px] font-semibold text-sleep" style={{ left: `${(288.36 / 321) * 100}%` }}>
              6h12m
            </span>
          </div>
        </Card>
      </div>

      <TabBar active="today" />
    </div>
  );
}
