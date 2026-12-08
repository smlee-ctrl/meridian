import { Card, DetailsCard, Overline } from "@/components/card";
import { LineChart, WeekBars } from "@/components/charts";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */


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

        <Card className="gap-[16px] p-[20px]">
          <Overline>Overnight heart rate</Overline>
          <LineChart
            values={[64, 63, 62, 61, 60, 60, 59, 58, 57, 57, 56, 55, 55, 54, 53, 53, 52, 52, 51, 51, 52, 52, 53, 54, 55, 56, 57, 58, 59, 60]}
            min={48}
            max={66}
            color="#ff7a66"
            mark={18}
            markLabel="51 bpm at 04:10"
            labelBelow
            labels={["00:08", "06:20"]}
          />
          <div className="flex w-full gap-[24px] text-[13px] leading-[18px]">
            <p className="text-dim">
              Average <span className="font-semibold text-text">56 bpm</span>
            </p>
            <p className="text-dim">
              Highest <span className="font-semibold text-text">64 bpm</span>
            </p>
          </div>
        </Card>


        <Card className="gap-[16px] p-[20px]">
          <Overline>Last 7 days</Overline>
          <WeekBars values={[49, 48, 50, 49, 51, 53, 54]} max={60} color="#ff7a66" todayLabel="54" />
        </Card>
      </div>

      <TabBar active="today" />
    </div>
  );
}
