import { AxisLabels, Card, ChartImage, DetailsCard, Overline } from "@/components/card";
import { SevenDayBars } from "@/components/bars7";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const W = 321;
const H = 109.277;

/** Figma 2:1753 — Metric detail · Heart rate. */
export default function HeartRateDetail() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[20px] pb-[133px]">
      <div className="flex w-full flex-col items-center">
        <TopInset />
        <NavHeader title="Heart rate" backHref="/today" />
      </div>

      <div className="flex w-full flex-col items-center gap-[16px]">
        <Card className="items-center gap-[16px] p-[20px]">
          <div className="flex w-full flex-col items-center gap-[8px]">
            <div className="flex w-full items-center justify-between">
              <Overline className="text-dim">Resting heart rate</Overline>
              <img src="/figma/icon-info-18.svg" alt="" width={18} height={18} />
            </div>
            <div className="relative size-[224px] shrink-0">
              <img src="/figma/ring-heart-detail.svg" alt="" width={228.482} height={232.96} className="absolute left-0 top-[-4.48px] max-w-none" />
              <div className="absolute left-[59px] top-[81px] flex w-[107px] flex-col items-center gap-[6px]">
                <p className="whitespace-nowrap font-display text-text">
                  <span className="text-[34px] leading-[40px]">54</span>
                  <span className="text-[22px] leading-[28px] text-muted"> bpm</span>
                </p>
                <p className="w-[107px] text-center text-[13px] leading-[18px] font-semibold text-[#e8c37a]">
                  +5 vs usual
                </p>
              </div>
            </div>
          </div>
          <p className="w-full text-[13px] leading-[18px] text-muted">
            Resting HR is 5 bpm above usual, which is typical after an eastbound flight. It usually settles within 2 days. Keep today easy.
          </p>
        </Card>

        <DetailsCard
          rows={[
            { label: "Current value", value: "54 bpm", dot: "/figma/ellipse-amber.svg" },
            { label: "Usual (30 days)", value: "49 bpm" },
            { label: "HRV", value: "48 ms, steady", dot: "/figma/ellipse-mint.svg" },
            { label: "Last synced", value: "Oura, 06:21" },
          ]}
        />

        <Card className="gap-[16px] px-[20px] pb-[36px] pt-[20px]">
          <Overline>Overnight heart rate</Overline>
          <div className="flex w-full flex-col items-start gap-[14px]">
            <div className="flex w-full flex-col items-start gap-[6px]">
              <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
                <ChartImage src="/figma/chart-hr-overnight.svg" width={W} height={H} />
                {[
                  ["70", -8],
                  ["60", 36.22],
                  ["50", 80.43],
                ].map(([v, top]) => (
                  <span
                    key={v}
                    className="absolute whitespace-nowrap text-[13px] leading-[18px] font-medium text-dim"
                    style={{ left: `${(308 / W) * 100}%`, top: `${((top as number) / H) * 100}%` }}
                  >
                    {v}
                  </span>
                ))}
                <span
                  className="absolute whitespace-nowrap text-[13px] leading-[18px] font-medium text-text"
                  style={{ left: `${(202.15 / W) * 100}%`, top: `${(98.01 / H) * 100}%` }}
                >
                  51
                </span>
              </div>
              <AxisLabels labels={["00:08", "02:00", "04:00", "06:20"]} />
            </div>
            <div className="flex w-full items-start justify-between whitespace-nowrap">
              {[
                ["Lowest", "51 bpm at 04:10", "items-start"],
                ["Average", "56 bpm", "items-start"],
                ["Highest", "64 bpm", "items-end"],
              ].map(([l, v, align]) => (
                <div key={l} className={`flex flex-col gap-[4px] ${align}`}>
                  <p className="text-[13px] leading-[18px] font-medium text-dim">{l}</p>
                  <p className="text-[13px] leading-[18px] font-semibold text-text">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>30-day baseline</Overline>
          </div>
          <div className="flex w-full flex-col items-start gap-[4px]">
            <ChartImage src="/figma/chart-hr-baseline.svg" width={321} height={113} />
            <AxisLabels labels={["30 days ago", "Today"]} />
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <Overline>Last 7 days</Overline>
          <SevenDayBars heights={[45, 40, 50, 45, 55, 65, 70]} accent="#ff7a66" value="54" valueLeft={298.86} valueTop={4} />
        </Card>
      </div>

      <TabBar active="today" />
    </div>
  );
}
