import { AxisLabels, Card, ChartImage, Overline } from "@/components/card";
import { SevenDayBars } from "@/components/bars7";
import { DriverRow } from "@/components/driver";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const drivers = [
  { label: "Sleep", sub: "6h 12m, 1h 08m short", points: "−6", color: "#f2917f", left: 12.5, width: 147 },
  { label: "Body clock", sub: "7 hours behind after the flight", points: "−4", color: "#f2917f", left: 61.5, width: 98 },
  { label: "Resting HR", sub: "54 bpm, 5 above usual", points: "−2", color: "#e8c37a", left: 110.5, width: 49 },
  { label: "HRV", sub: "48 ms, steady", points: "+1", color: "#7ce3c4", left: 159.5, width: 24 },
  { label: "Training load", sub: "Light yesterday", points: "+3", color: "#7ce3c4", left: 159.5, width: 73 },
];

/** Figma 2:1584 — Metric detail · Readiness. */
export default function ReadinessDetail() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[32px] pb-[133px]">
      <div className="flex w-full flex-col items-center gap-[20px]">
        <div className="flex w-full flex-col items-center">
          <TopInset />
          <NavHeader title="Readiness" backHref="/today" />
        </div>

        <Card className="items-center gap-[16px] p-[20px]">
          <div className="flex w-full flex-col items-center gap-[8px]">
            <div className="flex w-full items-center justify-between">
              <Overline className="text-dim">Readiness score</Overline>
              <img src="/figma/icon-info-18.svg" alt="" width={18} height={18} />
            </div>
            <div className="relative size-[224px] shrink-0">
              <img src="/figma/ring-readiness-detail.svg" alt="" width={231.278} height={232.96} className="absolute left-[-2.8px] top-[-4.48px] max-w-none" />
              <div className="absolute left-[59px] top-[81px] flex w-[107px] flex-col items-center gap-[6px]">
                <p className="whitespace-nowrap font-display text-[34px] leading-[40px] text-text">72</p>
                <p className="w-[107px] text-center text-[13px] leading-[18px] font-semibold text-[#e8c37a]">
                  −8 vs usual
                </p>
              </div>
            </div>
          </div>
          <p className="w-full text-[13px] leading-[18px] text-muted">
            Short sleep and a 7-hour body-clock shift are pulling you down. HRV is holding, so easy aerobic work is fine, but skip intervals today.
          </p>
        </Card>
      </div>

      <div className="flex w-full flex-col items-center gap-[16px]">
        <Card className="gap-[6px] px-[20px] pb-[8px] pt-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>What&apos;s driving it</Overline>
            <p className="text-[13px] leading-[18px]">Points vs your usual 80</p>
          </div>
          <div className="flex w-full flex-col items-start">
            {drivers.map((d, i) => (
              <DriverRow key={d.label} {...d} last={i === drivers.length - 1} />
            ))}
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>30-day baseline</Overline>
          </div>
          <div className="flex w-full flex-col items-start gap-[4px]">
            <ChartImage src="/figma/chart-readiness-baseline.svg" width={321} height={113} />
            <AxisLabels labels={["30 days ago", "Today"]} />
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <Overline>Last 7 days</Overline>
          <SevenDayBars
            heights={[60.9, 69.3, 63, 71.4, 63, 54.6, 46.2]}
            accent="#c5f25b"
            value="72"
            valueLeft={299.36}
            valueTop={27.8}
          />
        </Card>
      </div>

      <TabBar active="today" />
    </div>
  );
}
